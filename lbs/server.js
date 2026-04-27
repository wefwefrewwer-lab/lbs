const http      = require('http');
const fs        = require('fs');
const path      = require('path');
const WebSocket = require('ws');

const SERVERS = [
    { name: 'Sao-Paulo',     region: 'South America', flag: '🇧🇷' },
    { name: 'Santiago',      region: 'South America', flag: '🇨🇱' },
    { name: 'Miami',         region: 'North America', flag: '🇺🇸' },
    { name: 'New-York',      region: 'North America', flag: '🇺🇸' },
    { name: 'Toronto',       region: 'North America', flag: '🇨🇦' },
    { name: 'Dallas',        region: 'North America', flag: '🇺🇸' },
    { name: 'Chicago',       region: 'North America', flag: '🇺🇸' },
    { name: 'San-Francisco', region: 'North America', flag: '🇺🇸' },
    { name: 'Seattle',       region: 'North America', flag: '🇺🇸' },
    { name: 'Johannesburg',  region: 'Africa',        flag: '🇿🇦' },
    { name: 'Madrid',        region: 'Europe',        flag: '🇪🇸' },
    { name: 'London',        region: 'Europe',        flag: '🇬🇧' },
    { name: 'Paris',         region: 'Europe',        flag: '🇫🇷' },
    { name: 'Amsterdam',     region: 'Europe',        flag: '🇳🇱' },
    { name: 'Frankfurt',     region: 'Europe',        flag: '🇩🇪' },
    { name: 'Stockholm',     region: 'Europe',        flag: '🇸🇪' },
    { name: 'Moscow',        region: 'Europe',        flag: '🇷🇺' },
    { name: 'TelAviv',       region: 'Middle East',   flag: '🇮🇱' },
    { name: 'Bahrain',       region: 'Middle East',   flag: '🇧🇭' },
    { name: 'Mumbai',        region: 'Asia',          flag: '🇮🇳' },
    { name: 'Bangalore',     region: 'Asia',          flag: '🇮🇳' },
    { name: 'Delhi',         region: 'Asia',          flag: '🇮🇳' },
    { name: 'Singapore',     region: 'Asia',          flag: '🇸🇬' },
    { name: 'Seoul',         region: 'Asia',          flag: '🇰🇷' },
    { name: 'Hong-Kong',     region: 'Asia',          flag: '🇭🇰' },
    { name: 'Tokyo',         region: 'Asia',          flag: '🇯🇵' },
    { name: 'Los-Angeles',   region: 'North America', flag: '🇺🇸' },
    { name: 'Sydney',        region: 'Oceania',       flag: '🇦🇺' }
];

const KILL_FEED_LIMIT = 50;
const KILL_FEED_MIN_MASS = 50_000;
const killFeed = [];

const PLATFORMS = [
    { name: 'PC',     port: 9001 },
    { name: 'Mobile', port: 9002 }
];

const PORT              = process.env.PORT || 9000;
const STALE_MS          = 60_000;
const ARENA_SNAPSHOT_MS = 500;

const state = {};
const META  = {};
for (const s of SERVERS) {
    state[s.name] = {};
    META[s.name]  = { region: s.region, flag: s.flag };
    for (const p of PLATFORMS) {
        state[s.name][p.name] = {
            status:        'connecting',
            players:       [],
            snakes:        new Map(),
            lastUpdate:    0,
            connectedAt:   0,
            packetCount:   0,
            activeSnakes:  0,
            rtt:           null
        };
    }
}

const subscriptions = new Map();

function arenaKey(server, platform) { return `${server}|${platform}`; }

class ArenaConnection {
    constructor(serverName, platform) {
        this.serverName = serverName;
        this.platform   = platform.name;
        this.url        = `wss://${serverName}.littlebigsnake.com:${platform.port}`;
        this.reconnectAttempts    = 0;
        this.maxReconnectAttempts = 999;
        this.reconnectDelay       = 1000;
        this.connect();
    }

    setStatus(status) { state[this.serverName][this.platform].status = status; }

    connect() {
        this.setStatus('connecting');
        this.connectStart = Date.now();
        this.firstPacketSeen = false;
        try {
            this.socket = new WebSocket(this.url, {
                headers: {
                    'Origin':     'https://littlebigsnake.com',
                    'User-Agent': 'Mozilla/5.0 (LBS-Monitor)'
                },
                handshakeTimeout: 10000
            });
        } catch (e) {
            this.scheduleReconnect();
            return;
        }

        this.socket.binaryType = 'arraybuffer';

        this.socket.on('open', () => {
            this.setStatus('connected');
            const slot = state[this.serverName][this.platform];
            slot.connectedAt = Date.now();
            slot.snakes.clear();
            slot.rtt = Date.now() - this.connectStart;
            this.reconnectAttempts = 0;
            this.reconnectDelay    = 1000;

            this.send([0, 3, 9]);

            clearInterval(this.watchdog);
            this.watchdog = setInterval(() => {
                if (Date.now() - slot.lastUpdate > STALE_MS && slot.lastUpdate > 0) {
                    try { this.socket.close(); } catch (_) {}
                }
            }, 15000);
        });

        this.socket.on('message', (data) => this.parse(data));

        this.socket.on('close', () => {
            clearInterval(this.watchdog);
            const slot = state[this.serverName][this.platform];
            this.setStatus('disconnected');
            slot.activeSnakes = 0;
            slot.snakes.clear();
            this.scheduleReconnect();
        });

        this.socket.on('error', () => {});
    }

    scheduleReconnect() {
        if (this.reconnectAttempts >= this.maxReconnectAttempts) return;
        this.reconnectAttempts++;
        const delay = this.reconnectDelay;
        this.reconnectDelay = Math.min(this.reconnectDelay * 2, 60000);
        setTimeout(() => this.connect(), delay);
    }

    send(arr) {
        if (this.socket && this.socket.readyState === WebSocket.OPEN) {
            this.socket.send(Buffer.from(arr));
        }
    }

    parse(data) {
        const slot = state[this.serverName][this.platform];
        try {
            const buf = Buffer.from(data);
            let cursor = 0;
            const end  = buf.length;
            let leaderboardChanged = false;
            let activeChanged      = false;

            while (cursor < end) {
                const size = ((buf[cursor] & 0xff) << 8) | (buf[cursor + 1] & 0xff);
                if (size <= 0 || cursor + size > end) break;

                const packet = buf.slice(cursor, cursor + size);
                let offset   = 3;
                const tipo   = packet[2];
                slot.packetCount++;
                slot.lastUpdate = Date.now();

                const i8  = () => packet[offset++] & 0xff;
                const i16 = () => {
                    const v = ((packet[offset] & 0xff) << 8) | (packet[offset + 1] & 0xff);
                    offset += 2; return v;
                };
                const i32 = () => {
                    const v = ((packet[offset] & 0xff) << 24) |
                              ((packet[offset + 1] & 0xff) << 16) |
                              ((packet[offset + 2] & 0xff) << 8)  |
                               (packet[offset + 3] & 0xff);
                    offset += 4; return v >>> 0;
                };
                const str = () => {
                    const len = i16();
                    const v = packet.slice(offset, offset + len).toString('utf8');
                    offset += len; return v;
                };

                try {
                    switch (tipo) {
                        case 22: {
                            const count = i8();
                            const players = [];
                            for (let i = 0; i < count; i++) {
                                players.push({
                                    place:     i16(),
                                    name:      str(),
                                    mass:      i32(),
                                    crowns:    i8(),
                                    skin:      i8(),
                                    flags:     i8(),
                                    accountId: i32(),
                                    id:        i16()
                                });
                            }
                            slot.players = players;
                            leaderboardChanged = true;
                            break;
                        }
                        case 10: {
                            const id     = i16();
                            const skin   = i8();
                            const flagId = i8();
                            const rank   = i8();
                            const name   = str();
                            const mass   = i32();
                            const crowns = i8();
                            const posx   = i16();
                            const posy   = i16();
                            const rot    = i8();   void rot;
                            const heading= i8();
                            offset += 2 + 1 + 1 + 1 + 1;
                            const pointCount = i16();
                            offset += pointCount * 2;
                            const flags = offset < packet.length ? i8() : 0;
                            const isPlayer = flags === 1;
                            slot.snakes.set(id, {
                                name, mass, crowns,
                                x: posx, y: posy,
                                heading,
                                rank, isPlayer, flagId, skin
                            });
                            slot.activeSnakes = slot.snakes.size;
                            activeChanged = true;
                            break;
                        }
                        case 12:
                        case 13:
                        case 14: {
                            const id = i16();
                            const x  = i16();
                            const y  = i16();
                            const sn = slot.snakes.get(id);
                            if (sn) { sn.x = x; sn.y = y; }
                            break;
                        }
                        case 16: {
                            const id = i16();
                            const dead = slot.snakes.get(id);
                            if (dead && dead.mass >= KILL_FEED_MIN_MASS) {
                                const evt = {
                                    name: dead.name, mass: dead.mass, crowns: dead.crowns,
                                    server: this.serverName, platform: this.platform,
                                    ts: Date.now()
                                };
                                killFeed.unshift(evt);
                                if (killFeed.length > KILL_FEED_LIMIT) killFeed.length = KILL_FEED_LIMIT;
                                broadcast({ type: 'kill', event: evt });
                            }
                            slot.snakes.delete(id);
                            slot.activeSnakes = slot.snakes.size;
                            activeChanged = true;
                            break;
                        }
                        case 79:
                            try { this.socket.close(); } catch (_) {}
                            break;
                    }
                } catch (_) {}

                cursor += size;
            }

            if (leaderboardChanged || activeChanged) {
                broadcast({
                    type:         'update',
                    server:       this.serverName,
                    platform:     this.platform,
                    status:       'connected',
                    players:      slot.players,
                    activeSnakes: slot.activeSnakes,
                    rtt:          slot.rtt,
                    lastUpdate:   slot.lastUpdate
                });
            }
        } catch (_) {}
    }
}

const STATIC_FILES = {
    '/':            { file: 'index.html', mime: 'text/html; charset=utf-8' },
    '/index.html':  { file: 'index.html', mime: 'text/html; charset=utf-8' },
    '/salt.png':    { file: 'salt.png',   mime: 'image/png' },
};

const server = http.createServer((req, res) => {
    const url = req.url.split('?')[0];

    if (STATIC_FILES[url]) {
        const { file, mime } = STATIC_FILES[url];
        fs.readFile(path.join(__dirname, file), (err, data) => {
            if (err) { res.writeHead(404); res.end('not found'); return; }
            res.writeHead(200, {
                'Content-Type': mime,
                'Cache-Control': file === 'salt.png' ? 'public, max-age=86400' : 'no-cache'
            });
            res.end(data);
        });
        return;
    }

    if (req.url === '/api/state') {
        const out = {};
        for (const sv of Object.keys(state)) {
            out[sv] = {};
            for (const pl of Object.keys(state[sv])) {
                const s = state[sv][pl];
                out[sv][pl] = {
                    status: s.status, players: s.players,
                    lastUpdate: s.lastUpdate, activeSnakes: s.activeSnakes,
                    packetCount: s.packetCount, rtt: s.rtt
                };
            }
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(out));
        return;
    }

    res.writeHead(404); res.end('not found');
});

const wss = new WebSocket.Server({ server, path: '/ws' });
const clients = new Set();

wss.on('connection', (ws) => {
    clients.add(ws);
    subscriptions.set(ws, new Set());

    const snap = {};
    for (const sv of Object.keys(state)) {
        snap[sv] = {};
        for (const pl of Object.keys(state[sv])) {
            const s = state[sv][pl];
            snap[sv][pl] = {
                status: s.status, players: s.players,
                lastUpdate: s.lastUpdate, activeSnakes: s.activeSnakes,
                rtt: s.rtt
            };
        }
    }
    ws.send(JSON.stringify({ type: 'snapshot', state: snap, meta: META, killFeed }));

    ws.on('message', (raw) => {
        let msg;
        try { msg = JSON.parse(raw.toString()); } catch (_) { return; }
        if (!msg || typeof msg !== 'object') return;

        if (msg.type === 'subscribe' && msg.server && msg.platform) {
            const subs = subscriptions.get(ws);
            if (!subs) return;
            subs.add(arenaKey(msg.server, msg.platform));
            sendArenaSnapshot(ws, msg.server, msg.platform);
        } else if (msg.type === 'unsubscribe' && msg.server && msg.platform) {
            const subs = subscriptions.get(ws);
            if (!subs) return;
            subs.delete(arenaKey(msg.server, msg.platform));
        }
    });

    ws.on('close', () => { clients.delete(ws); subscriptions.delete(ws); });
    ws.on('error', () => { clients.delete(ws); subscriptions.delete(ws); });
});

function broadcast(msg) {
    const json = JSON.stringify(msg);
    for (const c of clients) {
        if (c.readyState === WebSocket.OPEN) {
            try { c.send(json); } catch (_) {}
        }
    }
}

function sendArenaSnapshot(ws, server, platform) {
    const slot = state[server]?.[platform];
    if (!slot || ws.readyState !== WebSocket.OPEN) return;
    const snakes = [];
    for (const [id, s] of slot.snakes) {
        snakes.push([id, s.x, s.y, s.mass, s.crowns, s.rank, s.isPlayer ? 1 : 0, s.name, s.heading || 0]);
    }
    try {
        ws.send(JSON.stringify({
            type: 'arena',
            server, platform,
            snakes, ts: Date.now()
        }));
    } catch (_) {}
}

setInterval(() => {
    for (const [ws, subs] of subscriptions) {
        if (ws.readyState !== WebSocket.OPEN || subs.size === 0) continue;
        for (const key of subs) {
            const [sv, pl] = key.split('|');
            sendArenaSnapshot(ws, sv, pl);
        }
    }
}, ARENA_SNAPSHOT_MS);

SERVERS.forEach((s, sIdx) => {
    PLATFORMS.forEach((p, pIdx) => {
        const delay = (sIdx * PLATFORMS.length + pIdx) * 120;
        setTimeout(() => new ArenaConnection(s.name, p), delay);
    });
});

server.listen(PORT, () => {
    console.log(`Dashboard:    http://localhost:${PORT}`);
    console.log(`WebSocket:    ws://localhost:${PORT}/ws`);
    console.log(`Servers:      ${SERVERS.length} x ${PLATFORMS.length} = ${SERVERS.length * PLATFORMS.length} connections`);
});
