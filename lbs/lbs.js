
(function () {
    'use strict';

    // ============================================================
    //  CONFIG
    // ============================================================
    const WORKER_URL = 'https://bsk-validator.tiktokfantasma23.workers.dev';

    // ============================================================
    //  I18N — SISTEMA DE TRADUÇÃO
    // ============================================================
    const LANGUAGES = {
        'pt': {
            flag: '🇧🇷', name: 'Português',
            t: {
                // Key System
                ks_title: 'Dragon Mod', ks_subtitle: 'Insira sua chave de acesso',
                ks_placeholder: 'BSK-XXXX-XXXX-XXXX', ks_paste: 'COLAR',
                ks_activate: 'Ativar Mod', ks_checking: 'Verificando...',
                ks_hint: 'Não tem uma chave? Solicite no servidor do Discord.',
                ks_fp: 'Gerando fingerprint...', ks_connecting: 'Conectando ao servidor...',
                ks_access_granted: 'Acesso Liberado!', ks_mod_activated: 'MOD ATIVADO',
                ks_err_invalid: 'Chave inválida ou não encontrada.',
                ks_err_expired: 'Chave expirada. Contate o administrador.',
                ks_err_device: '🔒 Esta key já está vinculada a outro dispositivo.',
                ks_err_server: 'Servidor offline. Tente novamente.',
                ks_err_unknown: 'Erro desconhecido.',
                // Tabs
                tab_home: 'Home', tab_zoom: 'Zoom', tab_server: 'Server',
                tab_servers: 'Servidores', tab_aim: 'Aim', tab_speed: 'Speed',
                tab_predicts: 'Predicts', tab_giro: 'Auto Giro', tab_misc: 'Misc', tab_leaderboard: 'Top',
                // Home
                home_waiting: 'Aguardando entrada...', home_online: 'Online',
                home_session: 'Sessão',
                // Zoom
                zoom_v1_desc: 'Só afasta a câmera. Cobras do mesmo tamanho.',
                zoom_v2_desc: 'Afasta câmera e reduz tamanho das cobras.',
                zoom_v1_label: 'Zoom v1', zoom_v2_label: 'Zoom v2',
                zoom_speed: 'Velocidade do zoom', zoom_minscale: 'Tamanho mínimo das cobras',
                zoom_smooth: 'Animação suave',
                // Server
                server_hint: 'Pressione S para trocar server rapidamente',
                server_normal: 'Normal (PC)', server_mobile: 'Mobile',
                server_how: 'Como funciona:', server_pc_desc: 'Servidor padrão do jogo',
                server_mob_desc: 'Servidor otimizado para mobile',
                server_key: 'Use S para alternar rapidamente',
                // Server List
                sl_servers: 'servidores', sl_scanning: 'Escaneando...',
                sl_waiting: 'Aguardando scan do jogo...', sl_best: 'Melhor:',
                sl_forced: 'Forçado', sl_search: 'Buscar servidor...',
                sl_all: 'Todos', sl_region: 'Região', sl_type: 'Tipo', sl_ping: 'Ping',
                sl_none_forced: 'Nenhum servidor forçado', sl_reconnect: '↺ Reconectar',
                sl_cancel: '✕ Cancelar', sl_rescan: 'Re-scan iniciado',
                sl_pinging: 'Pingando servidores...', sl_no_servers: 'Aguardando o jogo escanear...',
                sl_force_notif: 'Servidor forçado', sl_free_notif: 'Servidor liberado',
                sl_free_msg: 'O jogo escolherá automaticamente',
                sl_reconnecting: 'Reconectando...',
                // Aim
                aim_how: 'Como funciona:',
                aim_desc: 'Detecta cobras próximas e mira automaticamente no alvo mais próximo.',
                aim_label: 'Aim Assist', aim_smooth: 'Smooth',
                aim_dist: 'Distância Máxima', aim_speed: 'Velocidade (ms)',
                aim_force: 'Força à Frente',
                // Speeder
                spd_speed: 'Velocidade', spd_reset: 'Resetar para 1.0x',
                spd_normal: 'Normal', spd_boost: 'Boost', spd_turbo: 'Turbo',
                spd_ultra: 'Ultra', spd_max: 'MAX',
                // Predicts
                pred_title: 'Linha Guia',
                pred_hint: 'Toggle: P · Fixar: Alt+Clique',
                pred_label: 'Linha Guia Ativa', pred_width: 'Espessura',
                pred_alpha: 'Opacidade', pred_length: 'Comprimento',
                pred_color: 'Cor da Linha', pred_gradient: 'Gradiente',
                pred_dashed: 'Linha Tracejada', pred_reset: 'Resetar Origem',
                pred_origin_reset: 'Origem resetada',
                // Autogiro
                ag_status: 'Status', ag_active: 'Ativo', ag_inactive: 'Desativado',
                ag_cw: 'HORÁRIO', ag_ccw: 'ANTI-HORÁRIO',
                ag_toggle: 'Ativar Auto Giro', ag_fov: 'Mostrar Visualização (FOV)',
                ag_radius: 'Raio', ag_speed: 'Velocidade', ag_keybind: 'Tecla de Atalho',
                ag_cw_hint: 'Horário = Verde', ag_ccw_hint: 'Anti-horário = Azul',
                ag_mouse_hint: 'Mouse físico fica bloqueado enquanto ativo',
                // Misc
                misc_minimap: 'Minimap', misc_minimap_toggle: 'Ativar Minimap',
                misc_size: 'Tamanho', misc_opacity: 'Opacidade', misc_zoom: 'Zoom',
                misc_names: 'Mostrar Nomes',
                misc_visual: 'Visual', misc_night: 'Night Mode',
                misc_fps: 'Unlock FPS', misc_ground: 'Custom Ground Color',
                misc_ground_color: 'Cor do Fundo',
                misc_cursor: 'Custom Cursor', misc_cursor_style: 'Estilo do Cursor',
                misc_bodycolor: 'Body Color', misc_bodycolor_off: 'OFF',
                cursor_arrow: 'Seta', cursor_zt1: 'Zero Two 1', cursor_zt2: 'Zero Two 2',
                // Notifications
                notif_server: 'Servidor', notif_zoom_v1: 'Zoom v1', notif_zoom_v2: 'Zoom v2',
                notif_aim: 'Aim Assist', notif_predicts: 'Predicts',
                notif_giro: 'Auto Giro', notif_minimap: 'Minimap',
                notif_night: 'Night Mode', notif_fps: 'Unlock FPS',
                notif_ground: 'Custom Ground', notif_cursor: 'Custom Cursor',
                notif_speeder: 'Speeder', notif_activated: 'Ativado',
                notif_deactivated: 'Desativado', notif_reset: 'Resetado para 1.0x',
                notif_keybind: 'Keybind',
                notif_v1_activated: 'Ativado — v2 desativado',
                notif_v2_activated: 'Ativado — v1 desativado',
                notif_mobile: 'Modo Mobile', notif_pc: 'Modo PC',
                // Uptime
                uptime_label: 'Uptime',
                lang_label: 'Idioma',
            }
        },
        'en': {
            flag: '🇺🇸', name: 'English',
            t: {
                ks_title: 'Dragon Mod', ks_subtitle: 'Enter your access key',
                ks_placeholder: 'BSK-XXXX-XXXX-XXXX', ks_paste: 'PASTE',
                ks_activate: 'Activate Mod', ks_checking: 'Checking...',
                ks_hint: "Don't have a key? Request it on our Discord server.",
                ks_fp: 'Generating fingerprint...', ks_connecting: 'Connecting to server...',
                ks_access_granted: 'Access Granted!', ks_mod_activated: 'MOD ACTIVATED',
                ks_err_invalid: 'Invalid or not found key.',
                ks_err_expired: 'Key expired. Contact the administrator.',
                ks_err_device: '🔒 This key is already linked to another device.',
                ks_err_server: 'Server offline. Try again.',
                ks_err_unknown: 'Unknown error.',
                tab_home: 'Home', tab_zoom: 'Zoom', tab_server: 'Server',
                tab_servers: 'Servers', tab_aim: 'Aim', tab_speed: 'Speed',
                tab_predicts: 'Predicts', tab_giro: 'Auto Spin', tab_misc: 'Misc', tab_leaderboard: 'Top',
                home_waiting: 'Waiting for login...', home_online: 'Online',
                home_session: 'Session',
                zoom_v1_desc: 'Only zooms camera out. Snakes stay the same size.',
                zoom_v2_desc: 'Zooms camera out and shrinks snakes.',
                zoom_v1_label: 'Zoom v1', zoom_v2_label: 'Zoom v2',
                zoom_speed: 'Zoom speed', zoom_minscale: 'Minimum snake size',
                zoom_smooth: 'Smooth animation',
                server_hint: 'Press S to switch server quickly',
                server_normal: 'Normal (PC)', server_mobile: 'Mobile',
                server_how: 'How it works:', server_pc_desc: 'Default game server',
                server_mob_desc: 'Optimized mobile server',
                server_key: 'Use S to switch quickly',
                sl_servers: 'servers', sl_scanning: 'Scanning...',
                sl_waiting: 'Waiting for game scan...', sl_best: 'Best:',
                sl_forced: 'Forced', sl_search: 'Search server...',
                sl_all: 'All', sl_region: 'Region', sl_type: 'Type', sl_ping: 'Ping',
                sl_none_forced: 'No forced server', sl_reconnect: '↺ Reconnect',
                sl_cancel: '✕ Cancel', sl_rescan: 'Re-scan started',
                sl_pinging: 'Pinging servers...', sl_no_servers: 'Waiting for game to scan...',
                sl_force_notif: 'Forced server', sl_free_notif: 'Server released',
                sl_free_msg: 'Game will choose automatically',
                sl_reconnecting: 'Reconnecting...',
                aim_how: 'How it works:',
                aim_desc: 'Detects nearby snakes and automatically aims at the closest target.',
                aim_label: 'Aim Assist', aim_smooth: 'Smooth',
                aim_dist: 'Max Distance', aim_speed: 'Speed (ms)',
                aim_force: 'Forward Force',
                spd_speed: 'Speed', spd_reset: 'Reset to 1.0x',
                spd_normal: 'Normal', spd_boost: 'Boost', spd_turbo: 'Turbo',
                spd_ultra: 'Ultra', spd_max: 'MAX',
                pred_title: 'Guide Line',
                pred_hint: 'Toggle: P · Lock: Alt+Click',
                pred_label: 'Guide Line Active', pred_width: 'Width',
                pred_alpha: 'Opacity', pred_length: 'Length',
                pred_color: 'Line Color', pred_gradient: 'Gradient',
                pred_dashed: 'Dashed Line', pred_reset: 'Reset Origin',
                pred_origin_reset: 'Origin reset',
                ag_status: 'Status', ag_active: 'Active', ag_inactive: 'Inactive',
                ag_cw: 'CLOCKWISE', ag_ccw: 'COUNTER-CW',
                ag_toggle: 'Enable Auto Spin', ag_fov: 'Show FOV Overlay',
                ag_radius: 'Radius', ag_speed: 'Speed', ag_keybind: 'Shortcut Key',
                ag_cw_hint: 'Clockwise = Green', ag_ccw_hint: 'Counter-CW = Blue',
                ag_mouse_hint: 'Physical mouse locked while active',
                misc_minimap: 'Minimap', misc_minimap_toggle: 'Enable Minimap',
                misc_size: 'Size', misc_opacity: 'Opacity', misc_zoom: 'Zoom',
                misc_names: 'Show Names',
                misc_visual: 'Visual', misc_night: 'Night Mode',
                misc_fps: 'Unlock FPS', misc_ground: 'Custom Ground Color',
                misc_ground_color: 'Ground Color',
                misc_cursor: 'Custom Cursor', misc_cursor_style: 'Cursor Style',
                misc_bodycolor: 'Body Color', misc_bodycolor_off: 'OFF',
                cursor_arrow: 'Arrow', cursor_zt1: 'Zero Two 1', cursor_zt2: 'Zero Two 2',
                notif_server: 'Server', notif_zoom_v1: 'Zoom v1', notif_zoom_v2: 'Zoom v2',
                notif_aim: 'Aim Assist', notif_predicts: 'Predicts',
                notif_giro: 'Auto Spin', notif_minimap: 'Minimap',
                notif_night: 'Night Mode', notif_fps: 'Unlock FPS',
                notif_ground: 'Custom Ground', notif_cursor: 'Custom Cursor',
                notif_speeder: 'Speeder', notif_activated: 'Activated',
                notif_deactivated: 'Deactivated', notif_reset: 'Reset to 1.0x',
                notif_keybind: 'Keybind',
                notif_v1_activated: 'Activated — v2 disabled',
                notif_v2_activated: 'Activated — v1 disabled',
                notif_mobile: 'Mobile Mode', notif_pc: 'PC Mode',
                uptime_label: 'Uptime',
                lang_label: 'Language',
            }
        },
        'es': {
            flag: '🇪🇸', name: 'Español',
            t: {
                ks_title: 'Dragon Mod', ks_subtitle: 'Ingresa tu clave de acceso',
                ks_placeholder: 'BSK-XXXX-XXXX-XXXX', ks_paste: 'PEGAR',
                ks_activate: 'Activar Mod', ks_checking: 'Verificando...',
                ks_hint: '¿No tienes clave? Solicítala en nuestro servidor de Discord.',
                ks_fp: 'Generando huella digital...', ks_connecting: 'Conectando al servidor...',
                ks_access_granted: '¡Acceso Concedido!', ks_mod_activated: 'MOD ACTIVADO',
                ks_err_invalid: 'Clave inválida o no encontrada.',
                ks_err_expired: 'Clave expirada. Contacta al administrador.',
                ks_err_device: '🔒 Esta clave ya está vinculada a otro dispositivo.',
                ks_err_server: 'Servidor offline. Inténtalo de nuevo.',
                ks_err_unknown: 'Error desconocido.',
                tab_home: 'Inicio', tab_zoom: 'Zoom', tab_server: 'Servidor',
                tab_servers: 'Servidores', tab_aim: 'Mira', tab_speed: 'Velocidad',
                tab_predicts: 'Guía', tab_giro: 'Auto Giro', tab_misc: 'Más', tab_leaderboard: 'Top',
                home_waiting: 'Esperando inicio de sesión...', home_online: 'En línea',
                home_session: 'Sesión',
                zoom_v1_desc: 'Solo aleja la cámara. Las serpientes mantienen su tamaño.',
                zoom_v2_desc: 'Aleja la cámara y reduce el tamaño de las serpientes.',
                zoom_v1_label: 'Zoom v1', zoom_v2_label: 'Zoom v2',
                zoom_speed: 'Velocidad del zoom', zoom_minscale: 'Tamaño mínimo de serpientes',
                zoom_smooth: 'Animación suave',
                server_hint: 'Presiona S para cambiar servidor rápidamente',
                server_normal: 'Normal (PC)', server_mobile: 'Móvil',
                server_how: '¿Cómo funciona?', server_pc_desc: 'Servidor por defecto del juego',
                server_mob_desc: 'Servidor optimizado para móvil',
                server_key: 'Usa S para cambiar rápidamente',
                sl_servers: 'servidores', sl_scanning: 'Escaneando...',
                sl_waiting: 'Esperando escaneo del juego...', sl_best: 'Mejor:',
                sl_forced: 'Forzado', sl_search: 'Buscar servidor...',
                sl_all: 'Todos', sl_region: 'Región', sl_type: 'Tipo', sl_ping: 'Ping',
                sl_none_forced: 'Ningún servidor forzado', sl_reconnect: '↺ Reconectar',
                sl_cancel: '✕ Cancelar', sl_rescan: 'Re-escaneo iniciado',
                sl_pinging: 'Haciendo ping a servidores...', sl_no_servers: 'Esperando que el juego escanee...',
                sl_force_notif: 'Servidor forzado', sl_free_notif: 'Servidor liberado',
                sl_free_msg: 'El juego elegirá automáticamente',
                sl_reconnecting: 'Reconectando...',
                aim_how: '¿Cómo funciona?',
                aim_desc: 'Detecta serpientes cercanas y apunta automáticamente al objetivo más cercano.',
                aim_label: 'Asistencia de Mira', aim_smooth: 'Suavidad',
                aim_dist: 'Distancia Máxima', aim_speed: 'Velocidad (ms)',
                aim_force: 'Fuerza Frontal',
                spd_speed: 'Velocidad', spd_reset: 'Restablecer a 1.0x',
                spd_normal: 'Normal', spd_boost: 'Turbo', spd_turbo: 'Turbo+',
                spd_ultra: 'Ultra', spd_max: 'MAX',
                pred_title: 'Línea Guía',
                pred_hint: 'Toggle: P · Fijar: Alt+Clic',
                pred_label: 'Línea Guía Activa', pred_width: 'Grosor',
                pred_alpha: 'Opacidad', pred_length: 'Longitud',
                pred_color: 'Color de Línea', pred_gradient: 'Degradado',
                pred_dashed: 'Línea Punteada', pred_reset: 'Restablecer Origen',
                pred_origin_reset: 'Origen restablecido',
                ag_status: 'Estado', ag_active: 'Activo', ag_inactive: 'Inactivo',
                ag_cw: 'HORARIO', ag_ccw: 'ANTIHORARIO',
                ag_toggle: 'Activar Auto Giro', ag_fov: 'Mostrar FOV',
                ag_radius: 'Radio', ag_speed: 'Velocidad', ag_keybind: 'Tecla de Acceso',
                ag_cw_hint: 'Horario = Verde', ag_ccw_hint: 'Antihorario = Azul',
                ag_mouse_hint: 'Ratón físico bloqueado mientras activo',
                misc_minimap: 'Minimapa', misc_minimap_toggle: 'Activar Minimapa',
                misc_size: 'Tamaño', misc_opacity: 'Opacidad', misc_zoom: 'Zoom',
                misc_names: 'Mostrar Nombres',
                misc_visual: 'Visual', misc_night: 'Modo Nocturno',
                misc_fps: 'Desbloquear FPS', misc_ground: 'Color del Suelo Personalizado',
                misc_ground_color: 'Color del Suelo',
                misc_cursor: 'Cursor Personalizado', misc_cursor_style: 'Estilo del Cursor',
                misc_bodycolor: 'Color del Cuerpo', misc_bodycolor_off: 'OFF',
                cursor_arrow: 'Flecha', cursor_zt1: 'Zero Two 1', cursor_zt2: 'Zero Two 2',
                notif_server: 'Servidor', notif_zoom_v1: 'Zoom v1', notif_zoom_v2: 'Zoom v2',
                notif_aim: 'Mira', notif_predicts: 'Guía',
                notif_giro: 'Auto Giro', notif_minimap: 'Minimapa',
                notif_night: 'Modo Nocturno', notif_fps: 'Desbloquear FPS',
                notif_ground: 'Suelo Personalizado', notif_cursor: 'Cursor Personalizado',
                notif_speeder: 'Velocidad', notif_activated: 'Activado',
                notif_deactivated: 'Desactivado', notif_reset: 'Restablecido a 1.0x',
                notif_keybind: 'Tecla',
                notif_v1_activated: 'Activado — v2 desactivado',
                notif_v2_activated: 'Activado — v1 desactivado',
                notif_mobile: 'Modo Móvil', notif_pc: 'Modo PC',
                uptime_label: 'Tiempo activo',
                lang_label: 'Idioma',
            }
        },
        'id': {
            flag: '🇮🇩', name: 'Indonesia',
            t: {
                ks_title: 'Dragon Mod', ks_subtitle: 'Masukkan kunci akses Anda',
                ks_placeholder: 'BSK-XXXX-XXXX-XXXX', ks_paste: 'TEMPEL',
                ks_activate: 'Aktifkan Mod', ks_checking: 'Memeriksa...',
                ks_hint: 'Belum punya kunci? Minta di server Discord kami.',
                ks_fp: 'Membuat sidik jari...', ks_connecting: 'Menghubungkan ke server...',
                ks_access_granted: 'Akses Diberikan!', ks_mod_activated: 'MOD DIAKTIFKAN',
                ks_err_invalid: 'Kunci tidak valid atau tidak ditemukan.',
                ks_err_expired: 'Kunci kedaluwarsa. Hubungi administrator.',
                ks_err_device: '🔒 Kunci ini sudah terhubung ke perangkat lain.',
                ks_err_server: 'Server offline. Coba lagi.',
                ks_err_unknown: 'Kesalahan tidak diketahui.',
                tab_home: 'Beranda', tab_zoom: 'Zoom', tab_server: 'Server',
                tab_servers: 'Server List', tab_aim: 'Bidik', tab_speed: 'Kecepatan',
                tab_predicts: 'Panduan', tab_giro: 'Auto Putar', tab_misc: 'Lainnya', tab_leaderboard: 'Top',
                home_waiting: 'Menunggu login...', home_online: 'Online',
                home_session: 'Sesi',
                zoom_v1_desc: 'Hanya menjauhkan kamera. Ular tetap ukuran sama.',
                zoom_v2_desc: 'Menjauhkan kamera dan mengecilkan ular.',
                zoom_v1_label: 'Zoom v1', zoom_v2_label: 'Zoom v2',
                zoom_speed: 'Kecepatan zoom', zoom_minscale: 'Ukuran minimum ular',
                zoom_smooth: 'Animasi halus',
                server_hint: 'Tekan S untuk mengganti server dengan cepat',
                server_normal: 'Normal (PC)', server_mobile: 'Mobile',
                server_how: 'Cara kerja:', server_pc_desc: 'Server default game',
                server_mob_desc: 'Server yang dioptimalkan untuk mobile',
                server_key: 'Gunakan S untuk berganti cepat',
                sl_servers: 'server', sl_scanning: 'Memindai...',
                sl_waiting: 'Menunggu pemindaian game...', sl_best: 'Terbaik:',
                sl_forced: 'Dipaksa', sl_search: 'Cari server...',
                sl_all: 'Semua', sl_region: 'Wilayah', sl_type: 'Tipe', sl_ping: 'Ping',
                sl_none_forced: 'Tidak ada server yang dipaksa', sl_reconnect: '↺ Sambung Ulang',
                sl_cancel: '✕ Batal', sl_rescan: 'Scan ulang dimulai',
                sl_pinging: 'Melakukan ping server...', sl_no_servers: 'Menunggu game memindai...',
                sl_force_notif: 'Server dipaksa', sl_free_notif: 'Server dibebaskan',
                sl_free_msg: 'Game akan memilih secara otomatis',
                sl_reconnecting: 'Menyambungkan ulang...',
                aim_how: 'Cara kerja:',
                aim_desc: 'Mendeteksi ular terdekat dan secara otomatis membidik target terdekat.',
                aim_label: 'Bantuan Bidik', aim_smooth: 'Kehalusan',
                aim_dist: 'Jarak Maksimum', aim_speed: 'Kecepatan (ms)',
                aim_force: 'Gaya Ke Depan',
                spd_speed: 'Kecepatan', spd_reset: 'Reset ke 1.0x',
                spd_normal: 'Normal', spd_boost: 'Turbo', spd_turbo: 'Turbo+',
                spd_ultra: 'Ultra', spd_max: 'MAX',
                pred_title: 'Garis Panduan',
                pred_hint: 'Toggle: P · Kunci: Alt+Klik',
                pred_label: 'Garis Panduan Aktif', pred_width: 'Ketebalan',
                pred_alpha: 'Opasitas', pred_length: 'Panjang',
                pred_color: 'Warna Garis', pred_gradient: 'Gradien',
                pred_dashed: 'Garis Putus-Putus', pred_reset: 'Reset Asal',
                pred_origin_reset: 'Asal direset',
                ag_status: 'Status', ag_active: 'Aktif', ag_inactive: 'Tidak Aktif',
                ag_cw: 'SEARAH JARUM', ag_ccw: 'BERLAWANAN',
                ag_toggle: 'Aktifkan Auto Putar', ag_fov: 'Tampilkan FOV',
                ag_radius: 'Radius', ag_speed: 'Kecepatan', ag_keybind: 'Tombol Pintasan',
                ag_cw_hint: 'Searah Jarum = Hijau', ag_ccw_hint: 'Berlawanan = Biru',
                ag_mouse_hint: 'Mouse fisik terkunci saat aktif',
                misc_minimap: 'Minimapa', misc_minimap_toggle: 'Aktifkan Minimapa',
                misc_size: 'Ukuran', misc_opacity: 'Opasitas', misc_zoom: 'Zoom',
                misc_names: 'Tampilkan Nama',
                misc_visual: 'Visual', misc_night: 'Mode Malam',
                misc_fps: 'Buka Kunci FPS', misc_ground: 'Warna Tanah Kustom',
                misc_ground_color: 'Warna Tanah',
                misc_cursor: 'Kursor Kustom', misc_cursor_style: 'Gaya Kursor',
                misc_bodycolor: 'Warna Tubuh', misc_bodycolor_off: 'OFF',
                cursor_arrow: 'Panah', cursor_zt1: 'Zero Two 1', cursor_zt2: 'Zero Two 2',
                notif_server: 'Server', notif_zoom_v1: 'Zoom v1', notif_zoom_v2: 'Zoom v2',
                notif_aim: 'Bantuan Bidik', notif_predicts: 'Panduan',
                notif_giro: 'Auto Putar', notif_minimap: 'Minimapa',
                notif_night: 'Mode Malam', notif_fps: 'Buka Kunci FPS',
                notif_ground: 'Tanah Kustom', notif_cursor: 'Kursor Kustom',
                notif_speeder: 'Kecepatan', notif_activated: 'Diaktifkan',
                notif_deactivated: 'Dinonaktifkan', notif_reset: 'Direset ke 1.0x',
                notif_keybind: 'Tombol',
                notif_v1_activated: 'Diaktifkan — v2 dinonaktifkan',
                notif_v2_activated: 'Diaktifkan — v1 dinonaktifkan',
                notif_mobile: 'Mode Mobile', notif_pc: 'Mode PC',
                uptime_label: 'Waktu Aktif',
                lang_label: 'Bahasa',
            }
        }
    };

    let currentLang = localStorage.getItem('bsk_lang') || 'pt';
    function t(key) {
        const lang = LANGUAGES[currentLang] || LANGUAGES['pt'];
        return lang.t[key] || LANGUAGES['pt'].t[key] || key;
    }
    function setLang(code) {
        currentLang = code;
        localStorage.setItem('bsk_lang', code);
    }

    // ============================================================
    //  SESSION / FINGERPRINT (sem mudanças)
    // ============================================================
    const _SK = { session: '_bsk_s' };
    let userAccountId = null, userNickname = null, loginStartTime = null,
        currentUserData = null, usageInterval = null;

    async function generateFingerprint() {
        const c = [];
        c.push(navigator.userAgent);
        c.push(`${screen.width}x${screen.height}x${screen.colorDepth}`);
        c.push(Intl.DateTimeFormat().resolvedOptions().timeZone);
        c.push(navigator.language || '');
        c.push(String(navigator.hardwareConcurrency || 0));
        c.push(String(navigator.deviceMemory || 0));
        c.push(navigator.platform || '');
        try {
            const cv = document.createElement('canvas'), cx = cv.getContext('2d');
            cv.width = 200; cv.height = 50;
            cx.fillStyle = '#f60'; cx.fillRect(125, 1, 62, 20);
            cx.fillStyle = '#069'; cx.font = '14px Arial';
            cx.fillText('BerserkMod', 2, 15);
            c.push(cv.toDataURL());
        } catch { c.push('no-canvas'); }
        try {
            const gl = document.createElement('canvas').getContext('webgl');
            const d = gl.getExtension('WEBGL_debug_renderer_info');
            if (d) { c.push(gl.getParameter(d.UNMASKED_RENDERER_WEBGL)); c.push(gl.getParameter(d.UNMASKED_VENDOR_WEBGL)); }
        } catch { c.push('no-webgl'); }
        const raw = c.join('|||');
        try {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw));
            return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 32);
        } catch {
            let h = 0;
            for (let i = 0; i < raw.length; i++) { h = ((h << 5) - h) + raw.charCodeAt(i); h |= 0; }
            return Math.abs(h).toString(16).padStart(16, '0');
        }
    }

    function loadSession() {
        try {
            const raw = localStorage.getItem(_SK.session);
            if (!raw) return null;
            const s = JSON.parse(raw);
            if (!s || !s.token || !s.expiresAt) return null;
            if (Date.now() > s.expiresAt) { localStorage.removeItem(_SK.session); return null; }
            return s;
        } catch { return null; }
    }
    function saveSession(token, expiresAt) {
        localStorage.setItem(_SK.session, JSON.stringify({ token, expiresAt, savedAt: Date.now() }));
    }
    function clearSession() { localStorage.removeItem(_SK.session); }

    async function verifySessionWithServer(session, fingerprint, retries = 3) {
        for (let attempt = 0; attempt < retries; attempt++) {
            try {
                const res = await fetch(`${WORKER_URL}/verify`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token: session.token, fingerprint })
                });
                if (res.ok) { const data = await res.json(); return data.valid === true; }
                if (res.status === 401 || res.status === 403) return false;
            } catch { }
            if (attempt < retries - 1) await new Promise(r => setTimeout(r, 200 * (attempt + 1)));
        }
        return null;
    }

    async function validateKey(key, fingerprint) {
        try {
            const res = await fetch(`${WORKER_URL}/validate`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ key, fingerprint })
            });
            const data = await res.json();
            if (!res.ok) return { success: false, reason: data.error || 'unknown', detail: data.detail };
            return { success: true, token: data.token, expiresAt: data.expiresAt };
        } catch { return { success: false, reason: 'server_unavailable' }; }
    }

    async function sendUsageEvent(event, extraInfo) {
        const session = loadSession(); if (!session) return;
        const fp = await generateFingerprint();
        try {
            await fetch(`${WORKER_URL}/log-usage`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: session.token, fingerprint: fp, event, accountId: userAccountId, nickname: userNickname, extraInfo: extraInfo || null })
            });
        } catch { }
    }

    function formatElapsed(ms) {
        const s = Math.floor(ms / 1000), m = Math.floor(s / 60);
        if (m === 0) return `${s}s`;
        return `${m}m`;
    }

    function logModUsageStart() {
        if (!userAccountId || !userNickname || currentUserData) return;
        loginStartTime = Date.now();
        currentUserData = { accountId: userAccountId, name: userNickname };
        sendUsageEvent('mod_start');
        if (usageInterval) { clearInterval(usageInterval); usageInterval = null; }
        usageInterval = setInterval(() => {
            if (!loginStartTime) return;
            sendUsageEvent('usage_update', formatElapsed(Date.now() - loginStartTime));
        }, 5 * 60 * 1000);
    }

    // ID Capture
    (function () {
        const _orig = console.log;
        console.log = function () {
            const msg = Array.from(arguments).map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
            if (msg.includes('Login success, data=[')) {
                try {
                    const m1 = msg.match(/LoginData:(\d+)/);
                    if (m1?.[1]) { userAccountId = parseInt(m1[1]); if (window.updateHomeTab) window.updateHomeTab(); }
                    const m2 = msg.match(/name=([^,\]]+)/);
                    if (m2?.[1]) { const n = m2[1].trim(); if (n && n !== 'null') userNickname = n; }
                } catch { }
            }
            _orig.apply(console, arguments);
        };
    })();

    // ============================================================
    //  KEY SYSTEM UI  (redesenhado, idioma dinâmico)
    // ============================================================
    function showLogin() {
        const style = document.createElement('style');
        style.textContent = `
        @keyframes ks-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
        @keyframes ks-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
        @keyframes ks-spin{to{transform:rotate(360deg)}}
        @keyframes ks-check{from{stroke-dashoffset:60}to{stroke-dashoffset:0}}
        .ks-ov{position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,0.7);backdrop-filter:blur(16px);display:flex;align-items:center;justify-content:center;font-family:'Syne',ui-sans-serif,system-ui,sans-serif;}
        .ks-box{width:320px;background:rgba(10,12,15,0.95);border:1px solid rgba(255,255,255,0.09);border-radius:12px;overflow:hidden;box-shadow:0 24px 48px rgba(0,0,0,0.7);animation:ks-in .25s ease;}

        /* Titlebar — igual à UI */
        .ks-titlebar{height:36px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;background:rgba(0,0,0,0.25);border-bottom:1px solid rgba(255,255,255,0.07);}
        .ks-titlebar-left{display:flex;align-items:center;gap:7px;}
        .ks-appname{font-size:13px;font-weight:700;color:#f0f6ff;letter-spacing:-.2px;}
        .ks-ver{font-size:9px;font-family:'JetBrains Mono',ui-monospace,monospace;color:rgba(140,155,175,0.35);background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:20px;padding:1px 7px;}
        .ks-lang-sel{background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:6px;padding:3px 6px;color:rgba(170,185,200,0.6);font-size:10px;font-family:'Syne',sans-serif;outline:none;cursor:pointer;}
        .ks-lang-sel:focus{border-color:rgba(37,99,235,0.4);}
        .ks-lang-sel option{background:#0c0e11;}

        /* Body */
        .ks-body{padding:16px 14px 18px;}

        /* Messages */
        .ks-msg{display:none;align-items:center;gap:7px;padding:8px 10px;border-radius:7px;margin-bottom:10px;font-size:11.5px;}
        .ks-msg.show{display:flex;animation:ks-shake .25s ease;}
        .ks-msg.error{background:rgba(220,38,38,0.07);color:#fca5a5;border:1px solid rgba(220,38,38,0.13);}
        .ks-msg.warn{background:rgba(245,158,11,0.07);color:#fbbf24;border:1px solid rgba(245,158,11,0.13);}
        .ks-msg.info{background:rgba(37,99,235,0.08);color:#93c5fd;border:1px solid rgba(37,99,235,0.16);}
        .ks-checking{display:none;align-items:center;gap:8px;padding:8px 10px;border-radius:7px;margin-bottom:10px;background:rgba(37,99,235,0.07);border:1px solid rgba(37,99,235,0.14);font-size:11.5px;color:#93c5fd;}
        .ks-checking.show{display:flex;}
        .ks-spin{width:12px;height:12px;border:2px solid rgba(56,189,248,0.15);border-top-color:#38bdf8;border-radius:50%;animation:ks-spin .65s linear infinite;flex-shrink:0;}

        /* Input — igual ao da UI */
        .ks-field{display:flex;align-items:center;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.07);border-radius:8px;overflow:hidden;transition:.2s;margin-bottom:8px;}
        .ks-field:focus-within{border-color:rgba(37,99,235,0.4);background:rgba(37,99,235,0.04);}
        .ks-field-icon{padding:0 10px;color:rgba(255,255,255,0.18);display:flex;flex-shrink:0;}
        .ks-field input{flex:1;background:transparent;border:none;outline:none;color:#dce4ed;font-size:12px;font-family:'JetBrains Mono',ui-monospace,monospace;padding:9px 0;letter-spacing:.5px;}
        .ks-field input::placeholder{color:rgba(255,255,255,0.18);font-family:'Syne',sans-serif;font-size:11.5px;letter-spacing:0;}
        .ks-paste{padding:0 11px;align-self:stretch;font-size:9px;font-weight:700;font-family:'Syne',sans-serif;letter-spacing:.4px;color:rgba(140,155,175,0.35);background:rgba(255,255,255,0.03);border:none;border-left:1px solid rgba(255,255,255,0.06);cursor:pointer;transition:.15s;display:flex;align-items:center;}
        .ks-paste:hover{color:#93c5fd;background:rgba(37,99,235,0.08);}

        .ks-hint{display:flex;align-items:flex-start;gap:5px;margin-bottom:12px;color:rgba(140,155,175,0.35);font-size:10.5px;line-height:1.5;}

        /* Button — igual ao full-btn da UI mas com accent */
        .ks-btn{width:100%;padding:9px;border-radius:7px;border:1px solid rgba(37,99,235,0.3);background:rgba(37,99,235,0.15);color:#93c5fd;font-size:12.5px;font-weight:600;font-family:'Syne',ui-sans-serif,system-ui,sans-serif;cursor:pointer;transition:.15s;display:flex;align-items:center;justify-content:center;gap:6px;}
        .ks-btn:hover:not(:disabled){background:rgba(37,99,235,0.22);border-color:rgba(37,99,235,0.45);}
        .ks-btn:disabled{opacity:.4;cursor:not-allowed;}

        /* Footer */
        .ks-foot{display:flex;align-items:center;justify-content:space-between;padding:9px 14px 12px;border-top:1px solid rgba(255,255,255,0.05);}
        .ks-foot-left{font-size:10px;color:rgba(140,155,175,0.35);font-family:'JetBrains Mono',ui-monospace,monospace;}
        .ks-discord{display:flex;align-items:center;gap:4px;font-size:10px;color:rgba(147,197,253,0.35);text-decoration:none;transition:.15s;}
        .ks-discord:hover{color:#93c5fd;}

        /* Success */
        .ks-success{display:none;flex-direction:column;align-items:center;justify-content:center;padding:36px 14px;gap:10px;}
        .ks-success.show{display:flex;animation:ks-in .3s ease;}
        .ks-check-ring{width:48px;height:48px;border-radius:50%;background:rgba(34,197,94,0.07);border:1px solid rgba(34,197,94,0.18);display:flex;align-items:center;justify-content:center;}
        .ks-check-path{fill:none;stroke:#22c55e;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:60;stroke-dashoffset:60;animation:ks-check .4s ease .15s forwards;}
        .ks-ok-title{font-size:14px;font-weight:700;color:#f0f6ff;margin:0;}
        .ks-ok-badge{font-size:9px;font-family:'JetBrains Mono',ui-monospace,monospace;background:rgba(34,197,94,0.07);border:1px solid rgba(34,197,94,0.15);border-radius:20px;padding:2px 10px;color:#4ade80;letter-spacing:1px;}
        `;
        document.head.appendChild(style);

        const overlay = document.createElement('div');
        overlay.className = 'ks-ov';
        overlay.innerHTML = `
        <div class="ks-box">
            <div class="ks-titlebar">
                <div class="ks-titlebar-left">
                    <span class="ks-appname">Dragon Mod</span>
                    <span class="ks-ver">v0.154</span>
                </div>
                <select class="ks-lang-sel" id="ks-lang-sel">
                    ${Object.entries(LANGUAGES).map(([code, l]) =>
            `<option value="${code}"${code === currentLang ? ' selected' : ''}>${l.flag} ${l.name}</option>`
        ).join('')}
                </select>
            </div>
            <div class="ks-body" id="ks-main-pad">
                <div id="ks-msg" class="ks-msg"></div>
                <div id="ks-chk" class="ks-checking">
                    <div class="ks-spin"></div>
                    <div>
                        <div style="font-size:11.5px;color:#93c5fd;font-weight:600" id="ks-chk-title"></div>
                        <div style="font-size:10px;color:rgba(147,197,253,0.4)" id="ks-chk-sub"></div>
                    </div>
                </div>
                <div class="ks-field">
                    <span class="ks-field-icon">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                    </span>
                    <input id="ks-input" type="text" placeholder="${t('ks_placeholder')}" spellcheck="false" autocomplete="off">
                    <button class="ks-paste" id="ks-paste">${t('ks_paste')}</button>
                </div>
                <div class="ks-hint">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:1px"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    <span id="ks-hint-text">${t('ks_hint')}</span>
                </div>
                <button class="ks-btn" id="ks-btn">
                    <span id="ks-btn-text">${t('ks_activate')}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
            </div>
            <div id="ks-success" class="ks-success">
                <div class="ks-check-ring">
                    <svg width="24" height="24" viewBox="0 0 50 50"><polyline class="ks-check-path" points="10,25 22,37 40,15"/></svg>
                </div>
                <p class="ks-ok-title">${t('ks_access_granted')}</p>
                <span class="ks-ok-badge">${t('ks_mod_activated')}</span>
            </div>
            <div class="ks-foot">
                <span class="ks-foot-left">Dragon Mods</span>
                <a href="https://discord.gg/SEU_LINK" target="_blank" class="ks-discord">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
                    Discord
                </a>
            </div>
        </div>`;
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';

        const input = overlay.querySelector('#ks-input');
        const msgEl = overlay.querySelector('#ks-msg');
        const btn = overlay.querySelector('#ks-btn');
        const btnText = overlay.querySelector('#ks-btn-text');
        const chk = overlay.querySelector('#ks-chk');
        const chkTitle = overlay.querySelector('#ks-chk-title');
        const chkSub = overlay.querySelector('#ks-chk-sub');
        const mainPad = overlay.querySelector('#ks-main-pad');
        const successPad = overlay.querySelector('#ks-success');

        // Lang switcher
        overlay.querySelector('#ks-lang-sel').addEventListener('change', e => {
            setLang(e.target.value);
            overlay.querySelector('#ks-hint-text').textContent = t('ks_hint');
            input.placeholder = t('ks_placeholder');
            overlay.querySelector('#ks-paste').textContent = t('ks_paste');
            btnText.textContent = t('ks_activate');
        });

        overlay.querySelector('#ks-paste').onclick = async () => {
            try { input.value = (await navigator.clipboard.readText()).trim(); input.focus(); } catch { input.focus(); }
        };

        function setChecking(title, sub) {
            msgEl.classList.remove('show');
            chkTitle.textContent = title; chkSub.textContent = sub || '';
            chk.classList.add('show');
        }
        function showError(msg, type = 'error') {
            chk.classList.remove('show');
            btn.disabled = false; btnText.textContent = t('ks_activate');
            msgEl.innerHTML = `<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>${msg}</span>`;
            msgEl.className = `ks-msg ${type}`;
            void msgEl.offsetWidth; msgEl.classList.add('show');
        }

        async function activate() {
            const key = input.value.trim().toUpperCase();
            if (!key) { showError(t('ks_err_invalid')); return; }
            btn.disabled = true; btnText.textContent = t('ks_checking');
            setChecking(t('ks_fp'), '');
            const fp = await generateFingerprint();
            setChecking(t('ks_connecting'), '');
            const result = await validateKey(key, fp);
            if (!result.success) {
                const msgs = {
                    'invalid_key': [t('ks_err_invalid'), 'error'],
                    'expired_key': [t('ks_err_expired'), 'error'],
                    'device_mismatch': [t('ks_err_device'), 'warn'],
                    'server_unavailable': [t('ks_err_server'), 'info'],
                };
                const [msg, type] = msgs[result.reason] || [t('ks_err_unknown'), 'error'];
                showError(msg, type);
                if (result.reason !== 'server_unavailable') { input.value = ''; input.focus(); }
                return;
            }
            chk.classList.remove('show');
            saveSession(result.token, result.expiresAt);
            // Show success then load mod
            mainPad.style.transition = 'opacity .25s';
            mainPad.style.opacity = '0';
            setTimeout(() => { mainPad.style.display = 'none'; successPad.classList.add('show'); }, 250);            setTimeout(() => {
                overlay.style.transition = 'opacity .5s';
                overlay.style.opacity = '0';
                setTimeout(() => { overlay.remove(); document.body.style.overflow = ''; startBerserkMod(); }, 500);
            }, 1800);
        }

        btn.onclick = activate;
        input.addEventListener('keydown', e => e.key === 'Enter' && !btn.disabled && activate());
        input.focus();
    }

    // ============================================================
    //  INIT
    // ============================================================
    async function init() {
        const session = loadSession();
        if (session) {
            const fp = await generateFingerprint();
            const result = await verifySessionWithServer(session, fp);

            if (result === true) {
                // Servidor confirmou: sessão válida
                startBerserkMod();
                return;
            } else if (result === false) {
                // Servidor confirmou: token inválido → mostra login
                clearSession();
            }
            // result === null → servidor inacessível, token local ainda válido
            // → continua sem limpar sessão, inicia o mod normalmente
            startBerserkMod();
            return;
        }
        showLogin();
    }

    // ============================================================
    //  AUTO GIRO
    // ============================================================
    const AutoGiroSystem = (function () {
        const config = { enabled: false, radius: 160, speed: 0.008, clockwise: true, keybind: 'g', showFOV: true };
        let angle = 0, centerX = window.innerWidth / 2, centerY = window.innerHeight / 2;
        let worker = null, fovCanvas = null, active = false;
        try { const s = localStorage.getItem('autogiro_config'); if (s) { const p = JSON.parse(s); config.enabled = p.enabled || false; config.radius = p.radius || 160; config.speed = p.speed || 0.008; config.clockwise = p.clockwise !== undefined ? p.clockwise : true; config.keybind = p.keybind || 'g'; config.showFOV = p.showFOV !== undefined ? p.showFOV : true; } } catch (e) { }
        const wc = `let id=null;self.onmessage=function(e){if(e.data.cmd==='start'){id=setInterval(()=>self.postMessage('tick'),e.data.ms);}else if(e.data.cmd==='stop'){clearInterval(id);}};`;
        worker = new Worker(URL.createObjectURL(new Blob([wc], { type: 'application/javascript' })));
        worker.onmessage = () => { if (active) tick(); };
        function createFOV() { if (fovCanvas) return; fovCanvas = document.createElement('canvas'); fovCanvas.id = 'autogiro-fov'; fovCanvas.style.cssText = `position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:99995;display:${config.showFOV && active ? 'block' : 'none'};`; fovCanvas.width = window.innerWidth; fovCanvas.height = window.innerHeight; document.body.appendChild(fovCanvas); window.addEventListener('resize', () => { centerX = window.innerWidth / 2; centerY = window.innerHeight / 2; if (fovCanvas) { fovCanvas.width = window.innerWidth; fovCanvas.height = window.innerHeight; drawFOV(); } }); }
        function drawFOV() { if (!fovCanvas || !active || !config.showFOV) return; const ctx = fovCanvas.getContext('2d'); ctx.clearRect(0, 0, fovCanvas.width, fovCanvas.height); const mx = centerX + Math.cos(angle) * config.radius, my = centerY + Math.sin(angle) * config.radius; ctx.beginPath(); ctx.arc(centerX, centerY, config.radius, 0, Math.PI * 2); ctx.setLineDash([5, 5]); ctx.strokeStyle = 'rgba(56,189,248,0.5)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(centerX - 7, centerY); ctx.lineTo(centerX + 7, centerY); ctx.stroke(); ctx.beginPath(); ctx.moveTo(centerX, centerY - 7); ctx.lineTo(centerX, centerY + 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(centerX, centerY); ctx.lineTo(mx, my); ctx.strokeStyle = 'rgba(56,189,248,0.25)'; ctx.lineWidth = 1; ctx.stroke(); ctx.beginPath(); ctx.arc(mx, my, 5, 0, Math.PI * 2); ctx.fillStyle = config.clockwise ? 'rgba(34,197,94,0.9)' : 'rgba(56,189,248,0.9)'; ctx.fill(); }
        function blockMouse(e) { e.stopImmediatePropagation(); e.preventDefault(); }
        const BEV = ['mousemove', 'pointermove', 'mousedown', 'mouseup'];
        function lockMouse() { BEV.forEach(t => { window.addEventListener(t, blockMouse, { capture: true, passive: false }); document.addEventListener(t, blockMouse, { capture: true, passive: false }); }); }
        function unlockMouse() { BEV.forEach(t => { window.removeEventListener(t, blockMouse, { capture: true }); document.removeEventListener(t, blockMouse, { capture: true }); }); }
        function getCanvas() { return [...document.querySelectorAll('canvas')].sort((a, b) => (b.width * b.height) - (a.width * a.height))[0] || document.body; }
        function moveMouse(x, y) { const c = getCanvas(); const props = { bubbles: true, cancelable: true, clientX: x, clientY: y, screenX: x + window.screenX, screenY: y + window.screenY, movementX: 1, movementY: 0, view: window }; [c, document, window].forEach(t => { try { t.dispatchEvent(new MouseEvent('mousemove', props)); t.dispatchEvent(new PointerEvent('pointermove', { ...props, pointerId: 1, pointerType: 'mouse', isPrimary: true })); } catch (e) { } }); }
        function tick() { angle += config.speed * (config.clockwise ? 1 : -1); if (angle > Math.PI * 2) angle -= Math.PI * 2; if (angle < -Math.PI * 2) angle += Math.PI * 2; moveMouse(centerX + Math.cos(angle) * config.radius, centerY + Math.sin(angle) * config.radius); drawFOV(); }
        function saveConfig() { try { localStorage.setItem('autogiro_config', JSON.stringify(config)); } catch (e) { } }
        return {
            config, toggle() { active = !active; config.enabled = active; if (active) { centerX = window.innerWidth / 2; centerY = window.innerHeight / 2; lockMouse(); worker.postMessage({ cmd: 'start', ms: 16 }); } else { worker.postMessage({ cmd: 'stop' }); unlockMouse(); } if (fovCanvas) fovCanvas.style.display = (active && config.showFOV) ? 'block' : 'none'; if (!active) { const c = fovCanvas?.getContext('2d'); if (c) c.clearRect(0, 0, fovCanvas.width, fovCanvas.height); } saveConfig(); return active; },
            setEnabled(e) { if (e === active) return; this.toggle(); },
            setRadius(v) { config.radius = v; drawFOV(); saveConfig(); },
            setSpeed(v) { config.speed = v / 1000; saveConfig(); },
            setDirection(cw) { config.clockwise = cw; drawFOV(); saveConfig(); },
            setKeybind(k) { config.keybind = k.toLowerCase(); saveConfig(); },
            setShowFOV(s) { config.showFOV = s; if (fovCanvas) fovCanvas.style.display = (active && s) ? 'block' : 'none'; if (!s && fovCanvas) fovCanvas.getContext('2d').clearRect(0, 0, fovCanvas.width, fovCanvas.height); else drawFOV(); saveConfig(); },
            isActive() { return active; },
            init() { createFOV(); if (config.enabled) setTimeout(() => { active = false; this.toggle(); }, 1000); }
        };
    })();

    // ============================================================
    //  startBerserkMod
    // ============================================================
    function startBerserkMod() {
        if (typeof APP === 'undefined') { setTimeout(startBerserkMod, 200); return; }
        const UNITY = () => window.UnityBridge?.unityInstance?.Module;
        window.index = 0;
        let ctx, serverinfo = '';
        let topplayers = [];
        window.ctx = ctx;

        // Session stats
        const STATS_KEY = 'berserk_session_stats';
        function loadSessionStats() { try { const r = localStorage.getItem(STATS_KEY); return r ? JSON.parse(r) : { kills: 0, games: 0, maxMass: 0, lifeTimes: [] }; } catch { return { kills: 0, games: 0, maxMass: 0, lifeTimes: [] }; } }
        function saveSessionStats() { try { localStorage.setItem(STATS_KEY, JSON.stringify({ kills: sessionKills, games: sessionGames, maxMass: sessionMaxMass, lifeTimes: sessionLifeTimes })); } catch { } }
        const _s = loadSessionStats();
        let sessionKills = _s.kills, sessionGames = _s.games, sessionMaxMass = _s.maxMass, sessionLifeTimes = _s.lifeTimes;
        let currentGameStart = null;
        const nearbySnakeTimestamps = new Map();

        function updateSessionStats() { saveSessionStats(); }

        APP.onClientReady = new Proxy(APP.onClientReady, { apply(t, th, a) { setCanvas(); return t.apply(th, a); } });
        const _oAA = APP.arenaAttached;
        APP.arenaAttached = function (a) { try { patchAds(); } catch { } if (_oAA) return _oAA.call(this, a); };
        const _oMA = APP.metagameAttached;
        APP.metagameAttached = function (a) { try { patchAds(); } catch { } if (_oMA) return _oMA.call(this, a); };
        const _oSD = APP.setAdsData;
        APP.setAdsData = function (id, vip) { if (id && id > 0 && !userAccountId) { userAccountId = id; if (window.updateHomeTab) window.updateHomeTab(); } if (_oSD) return _oSD.call(this, id, vip); };

        function patchAds() {
            APP.isAdsBannersEnabled = () => false; APP.isAdsBattleEnabled = () => false;
            APP.isAdsChestEnabled = () => false; APP.isAdsForceEnabled = () => false;
            APP.adsShowVideo = () => { try { UnityBridge.call('adsVideoCallback', 'complete'); } catch { } };
        }
        patchAds();
        window.ADS = { initAggregator: () => { } };
        window.ADS.showVideo = () => { try { UnityBridge.call('adsVideoCallback', 'complete'); } catch { } };
        window.ADS_BANNER = { init() { }, getStaticBannerTypes() { return []; }, getBannerSize() { return { width: 0, height: 0 }; }, setBounds() { }, show() { }, remove() { } };
        window.TRACKER = { track() { }, setParams() { }, trackTiming() { }, setAccountId() { }, init() { } };
        window.GA_TRACKER = { gaSendEvent() { }, gaSendTiming() { }, setAccountId() { } };

        const _mO = new MutationObserver(() => { document.querySelectorAll('[id*="ad-"],[class*="ad-banner"],[id*="banner"]').forEach(el => { if (el.tagName !== 'CANVAS' && el.id !== 'canvas') el.style.display = 'none'; }); });
        _mO.observe(document.body, { childList: true, subtree: false });

        (function injectFPSBase() {
            const s = document.createElement('script');
            s.setAttribute('data-berserk-fps-base', 'true');
            s.textContent = `(function(){if(window.__berskFpsBaseInjected)return;window.__berskFpsBaseInjected=true;let _r=60;try{const times=[];let last=performance.now();let _raf;const detect=()=>{const now=performance.now();times.push(now-last);last=now;if(times.length<90){_raf=requestAnimationFrame(detect);return;}const sorted=times.slice(15,75).sort((a,b)=>a-b);const median=sorted[Math.floor(sorted.length/2)];const raw=Math.round(1000/median);const candidates=[30,60,75,90,100,120,144,165,240,360];_r=candidates.reduce((best,c)=>Math.abs(c-raw)<Math.abs(best-raw)?c:best,60);window.__berskDetectedRate=_r;};_raf=requestAnimationFrame(detect);}catch(e){}Object.defineProperty(window,'screenAnimationFrameRate',{get:()=>_r,set:(v)=>{if(v>_r)_r=v;},configurable:true});})();`;
            document.documentElement.appendChild(s);
        })();

        function getTextColor(flags) { switch (flags) { case 1: return '#7FFF00'; case 2: return '#FFD700'; case 4: case 5: return '#FF00FF'; default: return 'white'; } }
        window.longestPrefix = function (str) { var table = new Array(str.length), maxPrefix = 0; table[0] = 0; for (var i = 1; i < str.length; i++) { while (maxPrefix > 0 && str[i] !== str[maxPrefix]) maxPrefix = table[maxPrefix - 1]; if (str[maxPrefix] === str[i]) maxPrefix++; table[i] = maxPrefix; } return table; };
        window.kmpMatching = function (str, pattern) { var prefixes = longestPrefix(pattern), matches = [], j = 0, i = 0; while (i < str.length) { if (str[i] === pattern[j]) { i++; j++; } if (j === pattern.length) { matches.push(i - j); j = prefixes[j - 1]; } else if (str[i] !== pattern[j]) { if (j !== 0) j = prefixes[j - 1]; else i++; } } return matches; };

        function drawCanvas2() { ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.font = "18pt Arial"; const ti = ctx.measureText(serverinfo); const h = ctx.font.match(/\d+/).pop() || 10; ctx.fillStyle = "rgba(0,0,0,0.5)"; ctx.fillRect(20, 200, ti.width, h); ctx.fillStyle = 'white'; ctx.textBaseline = "top"; ctx.textAlign = "start"; ctx.fillText(serverinfo, 20, 200); ctx.font = "14pt Arial"; var x = 20, y = 250, lh = 25; for (var i = 0; i < topplayers.length; i++) { ctx.textAlign = "left"; ctx.fillStyle = getTextColor(topplayers[i].flags); ctx.fillText(topplayers[i].place, x, y + (i * lh)); ctx.textAlign = "start"; ctx.fillText(topplayers[i].name, x + 40, y + (i * lh)); ctx.fillText(topplayers[i].accountId.toLocaleString(), x + 200, y + (i * lh)); ctx.fillText(topplayers[i].id, x + 350, y + (i * lh)); } requestAnimationFrame(drawCanvas2); }
        const setCanvas = () => { var c = document.createElement('canvas'); c.id = 'canvas2'; c.style = 'width:100%;height:100%;position:relative;display:none;top:0;left:0;position:absolute;z-index:0;pointer-events:none;'; var gc = document.getElementById('canvas'); gc.style.zIndex = 1000; ctx = c.getContext('2d'); ctx.canvas.width = window.innerWidth; ctx.canvas.height = window.innerHeight; gc.parentElement.appendChild(c); window.addEventListener('resize', () => { c.width = window.innerWidth; c.height = window.innerHeight; }); requestAnimationFrame(drawCanvas2); };

        const wsinstances = { master: {}, chat: {}, game: {} };
        const onbinary = 5670;
        let mypos = { x: 0, y: 0 };

        function patchSnakeSizeInPacket(buf) { const mult = window.snakeSizeMultiplier; if (!mult || mult === 1.0) return buf; const arr = new Uint8Array(buf.slice(0)); let off = 0; while (off < arr.length) { if (off + 3 > arr.length) break; const pktLen = ((arr[off] & 0xFF) << 8) | (arr[off + 1] & 0xFF); if (pktLen < 3 || off + pktLen > arr.length) break; const tipo = arr[off + 2]; if (tipo === 10) { let c = off + 3; c += 5; if (c + 2 > off + pktLen) { off += pktLen; continue; } const nl = ((arr[c] & 0xFF) << 8) | (arr[c + 1] & 0xFF); c += 2 + nl; if (c + 4 <= off + pktLen) { const mass = ((arr[c] & 0xFF) << 24) | ((arr[c + 1] & 0xFF) << 16) | ((arr[c + 2] & 0xFF) << 8) | (arr[c + 3] & 0xFF); const nm = Math.max(1, Math.round(mass * mult)) >>> 0; arr[c] = (nm >>> 24) & 0xFF; arr[c + 1] = (nm >>> 16) & 0xFF; arr[c + 2] = (nm >>> 8) & 0xFF; arr[c + 3] = nm & 0xFF; } } off += pktLen; } return arr.buffer; }

        // ===== BODY COLOR =====
        window._bskBodyColorIndex = -1; // -1 = OFF
        function patchBodyColorInPacket(buf) {
            const colorIdx = window._bskBodyColorIndex;
            if (colorIdx < 0) return buf;
            const arr = new Uint8Array(buf.slice(0));
            let off = 0;
            while (off < arr.length) {
                if (off + 3 > arr.length) break;
                const pktLen = ((arr[off] & 0xFF) << 8) | (arr[off + 1] & 0xFF);
                if (pktLen < 3 || off + pktLen > arr.length) break;
                const tipo = arr[off + 2];
                if (tipo === 10) {
                    // estrutura: id(2) skin_index(1) flagId(1) rank(1) name(str)...
                    // skin_index está no byte off+3 (logo após tipo)
                    // id são os 2 bytes off+3 e off+4, skin_index é off+5
                    if (off + 6 <= arr.length) {
                        arr[off + 5] = colorIdx & 0xFF;
                    }
                }
                off += pktLen;
            }
            return arr.buffer;
        }


        // ===== FOOD CHANGER =====
        window._bskFoodStyle = localStorage.getItem('food_style') || 'default';
        window._bskFoodSize = parseFloat(localStorage.getItem('food_size') || '1.0');
        window._bskFoodGlow = localStorage.getItem('food_glow') !== '0';

        (function() {
            const FOOD_COLORS = {
                default: null, // use original
                rainbow: ['#ff0000','#ff7700','#ffff00','#00ff00','#0099ff','#cc00ff','#ff0099'],
                fire:    ['#ff4400','#ff8800','#ffcc00','#ff2200','#ff6600'],
                ice:     ['#aaddff','#88ccff','#66bbff','#44aaff','#99eeff'],
                gold:    ['#ffd700','#ffcc00','#ffaa00','#ffdd44','#fff0a0'],
                neon:    ['#00ff88','#00ffcc','#00ff44','#44ff88','#88ffcc'],
                purple:  ['#cc00ff','#aa00cc','#dd44ff','#bb22ee','#ff88ff'],
                red:     ['#ff0000','#cc0000','#ee2222','#ff4444','#dd0000'],
                white:   ['#ffffff','#eeeeee','#f0f0f0','#e8e8e8','#ffffff'],
                dark:    ['#222222','#333333','#111111','#2a2a2a','#1a1a1a'],
            };
            let _rainbowIdx = 0;

            function getFoodColor(style) {
                const palette = FOOD_COLORS[style];
                if (!palette) return null;
                if (style === 'rainbow') {
                    _rainbowIdx = (_rainbowIdx + 1) % palette.length;
                    return palette[_rainbowIdx];
                }
                return palette[Math.floor(Math.random() * palette.length)];
            }

            const _origGetContext = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function(type, opts) {
                const ctx = _origGetContext.call(this, type, opts);
                if (type !== '2d' || !ctx || ctx.__bskFoodPatched) return ctx;
                ctx.__bskFoodPatched = true;

                const _origFillCircle = ctx.arc.bind(ctx);
                const _origFill = ctx.fill.bind(ctx);
                const _origBeginPath = ctx.beginPath.bind(ctx);
                let _lastRadius = 0;
                let _inFoodDraw = false;

                // We intercept arc calls — food in LBS is drawn as small filled circles
                ctx.arc = function(x, y, radius, startAngle, endAngle, anticlockwise) {
                    _lastRadius = radius;
                    _origFillCircle(x, y, radius, startAngle, endAngle, anticlockwise);
                };

                const _origFillStyle = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'fillStyle');
                let _currentFill = '#000';
                Object.defineProperty(ctx, 'fillStyle', {
                    get: () => _currentFill,
                    set: (v) => {
                        _currentFill = v;
                        const style = window._bskFoodStyle;
                        // Detect food-like colors: small items, colorful dots
                        if (style && style !== 'default') {
                            const col = getFoodColor(style);
                            if (col && _lastRadius > 0 && _lastRadius < 20) {
                                _origFillStyle && _origFillStyle.set && _origFillStyle.set.call(ctx, col);
                                return;
                            }
                        }
                        _origFillStyle && _origFillStyle.set && _origFillStyle.set.call(ctx, v);
                    },
                    configurable: true
                });

                return ctx;
            };
        })();

        window._bsk_RawWebSocket = WebSocket;
        (function () { try { const s = localStorage.getItem('_bsk_serverMap'); window._bsk_serverMap = s ? new Map(Object.entries(JSON.parse(s))) : new Map(); } catch { window._bsk_serverMap = new Map(); } })();
        window._bsk_forcedServer = null; window._bsk_scanActive = false; window._bsk_pendingPings = 0;

        const SERVER_REGIONS = { 'amsterdam': { region: 'Europe', flag: '🇳🇱' }, 'frankfurt': { region: 'Europe', flag: '🇩🇪' }, 'london': { region: 'Europe', flag: '🇬🇧' }, 'paris': { region: 'Europe', flag: '🇫🇷' }, 'stockholm': { region: 'Europe', flag: '🇸🇪' }, 'madrid': { region: 'Europe', flag: '🇪🇸' }, 'moscow': { region: 'Europe', flag: '🇷🇺' }, 'warsaw': { region: 'Europe', flag: '🇵🇱' }, 'milan': { region: 'Europe', flag: '🇮🇹' }, 'tel-aviv': { region: 'Middle East', flag: '🇮🇱' }, 'telaviv': { region: 'Middle East', flag: '🇮🇱' }, 'bahrain': { region: 'Middle East', flag: '🇧🇭' }, 'dubai': { region: 'Middle East', flag: '🇦🇪' }, 'new-york': { region: 'North America', flag: '🇺🇸' }, 'newyork': { region: 'North America', flag: '🇺🇸' }, 'toronto': { region: 'North America', flag: '🇨🇦' }, 'chicago': { region: 'North America', flag: '🇺🇸' }, 'los-angeles': { region: 'North America', flag: '🇺🇸' }, 'losangeles': { region: 'North America', flag: '🇺🇸' }, 'dallas': { region: 'North America', flag: '🇺🇸' }, 'miami': { region: 'North America', flag: '🇺🇸' }, 'seattle': { region: 'North America', flag: '🇺🇸' }, 'sao-paulo': { region: 'South America', flag: '🇧🇷' }, 'saopau': { region: 'South America', flag: '🇧🇷' }, 'sao': { region: 'South America', flag: '🇧🇷' }, 'santiago': { region: 'South America', flag: '🇨🇱' }, 'buenos-aires': { region: 'South America', flag: '🇦🇷' }, 'delhi': { region: 'Asia', flag: '🇮🇳' }, 'mumbai': { region: 'Asia', flag: '🇮🇳' }, 'singapore': { region: 'Asia', flag: '🇸🇬' }, 'tokyo': { region: 'Asia', flag: '🇯🇵' }, 'hongkong': { region: 'Asia', flag: '🇭🇰' }, 'seoul': { region: 'Asia', flag: '🇰🇷' }, 'jakarta': { region: 'Asia', flag: '🇮🇩' }, 'bangkok': { region: 'Asia', flag: '🇹🇭' }, 'johannesburg': { region: 'Africa', flag: '🇿🇦' }, 'johannesbur': { region: 'Africa', flag: '🇿🇦' }, 'sydney': { region: 'Oceania', flag: '🇦🇺' }, 'melbourne': { region: 'Oceania', flag: '🇦🇺' }, 'auckland': { region: 'Oceania', flag: '🇳🇿' } };
        function _bskGetRegionInfo(hostname) { const name = hostname.split('.')[0].toLowerCase(); if (SERVER_REGIONS[name]) return { name, ...SERVER_REGIONS[name] }; for (const [key, val] of Object.entries(SERVER_REGIONS)) { if (name.includes(key) || key.includes(name)) return { name, ...val }; } return { name, region: 'Unknown', flag: '🌐' }; }
        function _bskUpdateServerUI() { if (window._bskRenderServerList) window._bskRenderServerList(); }

        WebSocket = new Proxy(WebSocket, {
            construct: (target, args) => {
                var _url = args[0].replace('8080', '8443');
                try { const pm = _url.match(/^wss?:\/\/([^\/]+):(\d+)\/?$/); if (pm) { const ph = pm[1]; const pp = parseInt(pm[2]); if (pp === 9001 || pp === 9002) { window._bsk_scanActive = true; window._bsk_pendingPings++; const t0 = performance.now(); const RW = window._bsk_RawWebSocket; const mw = new RW(_url); const fp = () => { window._bsk_pendingPings = Math.max(0, window._bsk_pendingPings - 1); clearTimeout(window._bsk_scanDoneTimer); window._bsk_scanDoneTimer = setTimeout(() => { if (window._bsk_pendingPings === 0) { window._bsk_scanActive = false; _bskUpdateServerUI(); } }, 2500); }; mw.onopen = () => { const rtt = Math.round(performance.now() - t0); const info = _bskGetRegionInfo(ph); const ex = window._bsk_serverMap.get(ph); if (!ex || rtt < ex.ping) { window._bsk_serverMap.set(ph, { name: info.name, host: ph, flag: info.flag, region: info.region, ping: rtt, type: pp === 9001 ? 'PC' : 'Mobile', port: pp, lastSeen: Date.now() }); try { const obj = {}; window._bsk_serverMap.forEach((v, k) => { obj[k] = v; }); localStorage.setItem('_bsk_serverMap', JSON.stringify(obj)); } catch { } } _bskUpdateServerUI(); try { mw.close(1000, 'bsk-measure'); } catch { } fp(); }; mw.onerror = () => { try { mw.close(); } catch { } fp(); }; } } } catch { }
                if (window._bsk_forcedServer) { try { const up = _url.match(/^wss?:\/\/([^\/]+):(\d+)\/?$/); if (up) { const uh = up[1]; const uport = parseInt(up[2]); const isMaster = uh === 'master.littlebigsnake.com' || uh === 'viper.neodinamika.com'; const isChat = uh === 'littlebigsnake.com'; const isPing = (uport === 9001 || uport === 9002) && window._bsk_scanActive; if (!isMaster && !isChat && !isPing) { const forced = window._bsk_forcedServer; const newUrl = `wss://${forced.host}:${uport}/`; if (newUrl !== _url) { _url = newUrl; args[0] = newUrl; } } } } catch { } }
                args[0] = _url;
                let instance = new target(...args);
                switch (_url) { case 'wss://master.littlebigsnake.com:8443/': case 'wss://viper.neodinamika.com:8443/': wsinstances.master = instance; break; case 'wss://littlebigsnake.com:8443/': case 'wss://littlebigsnake.com:8080/': wsinstances.chat = instance; break; default: wsinstances.game = instance; }
                instance = new Proxy(instance, {
                    set: (target, key, value) => {
                        if (key == 'onclose') { value = new Proxy(value, { apply: (t, th, al) => { if (th.url == wsinstances.game.url) { serverinfo = ''; topplayers = []; } return t.apply(th, al); } }); }
                        if (key == 'onmessage') { value = new Proxy(value, { apply: (t, th, al) => { if (al[0].data instanceof ArrayBuffer) { let data = al[0].data; if (window.snakeSizeMultiplier && window.snakeSizeMultiplier !== 1.0) data = patchSnakeSizeInPacket(data); if (data !== al[0].data) { t.apply(th, [new MessageEvent('message', { data })]); processCopy(al[0].data.slice(0)); } else { t.apply(th, al); processCopy(al[0].data.slice(0)); } } else { t.apply(th, al); } return true; } }); }
                        target[key] = value; return true;
                    },
                    get: (target, key) => { return typeof target[key] == "function" ? target[key].bind(target) : target[key]; }
                });
                let parts = instance.url.split("/")[2].split(':');
                if (parts[1] > 9000) { var type = parts[1] == 9001 ? ' : desktop' : ' : mobile'; serverinfo = parts[0].split('.')[0].replace('-', ' ') + type; }
                instance.send = new Proxy(instance.send, { apply: (t, th, al) => { if (th.binaryType === 'arraybuffer') al[0] = parseSend(al[0]); return t.apply(th, al); } });
                return instance;
            }
        });

        window.observe = 0; window.snakeSizeMultiplier = 1.0;
        var db, db2;
        var req1 = indexedDB.open("UnityCache"); req1.onsuccess = e => { db = req1.result; };
        var req2 = indexedDB.open("/idbfs"); req2.onsuccess = e => { db2 = req2.result; };

        class DataWriter { constructor(t) { this.data = [0, 0]; this.int8(t); } int32(v) { this.data.push((v & 0xFF000000) >> 24, (v & 0x00FF0000) >> 16, (v & 0x0000FF00) >> 8, (v & 0x000000FF)); } int16(v) { this.data.push((v & 0x0000FF00) >> 8, (v & 0x000000FF)); } int8(v) { this.data.push(v); } setString(s) { var e = new TextEncoder().encode(s); this.data.push((e.length & 0xFF00) >> 8, e.length & 0xFF); e.forEach(b => this.data.push(b)); } get arrayData() { var l = this.data.length; this.data[0] = (l & 0xFF00) >> 8; this.data[1] = l & 0xFF; return Uint8Array.from(this.data); } }
        window.DataWriter = DataWriter;
        window.sendMaster = (arr) => { wsinstances.master.send(Uint8Array.from(arr)); };
        window.inserePacote = (byteArray, id) => {
            const mod = UNITY(); if (!mod) return;
            // Body color patch — aplica direto antes de enviar pro WASM
            if (window._bskBodyColorIndex >= 0) {
                byteArray = new Uint8Array(patchBodyColorInPacket(byteArray.buffer));
            }
            const buf = mod._malloc(byteArray.length); mod.HEAPU8.set(byteArray, buf); mod["dynCall_viii"](onbinary, id, buf, byteArray.length); mod._free(buf);
        };
        function reconnect() { if (wsinstances.master.readyState !== undefined) wsinstances.master.close(); }
        window.moveto = function (x, y) { var m = new DataWriter(11); m.int16(4); m.int16(0); m.int16(x); m.int16(y); return m.arrayData; };
        window.moveto2 = function (x, y) { var m = new DataWriter(11); m.int16(4); m.int16(0); m.int16(x); m.int16(y); wsinstances.game.send(m.arrayData); };
        function distance(x1, y1, x2, y2) { return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2)); }
        const center = { x: 0, y: 0 };
        document.addEventListener("mousemove", e => { center.x = window.innerWidth / 2; center.y = window.innerHeight / 2; });
        const parseSend = function (buff) { if (buff[2] == 100 && window.ismobile) buff[5] = 3; return buff; };

        var BuildWorker = function (foo) { var str = foo.toString().match(/^\s*function\s*\(\s*\)\s*\{(([\s\S](?!\}$))*[\s\S])/)[1]; return new Worker(window.URL.createObjectURL(new Blob([str], { type: 'text/javascript' }))); };
        var worker = BuildWorker(function () {
            var refself = self; refself.mysnake = {}; refself.snakes = [];
            class Snake { constructor(r) { this.id = r.int16(); this.skin_index = r.int8(); this.flagId = r.int8(); this.rank = r.int8(); this.playerName = r.getString(); this.mass = r.int32(); this.crowns = r.int8(); this.posx = r.int16(); this.posy = r.int16(); this.rotation = r.int8(); this.heading = r.int8(); this.speedData = r.int16(); this.lair = r.int8(); this.stop = r.int8(); this.bonus_boost = r.int8(); this.water_boost = r.int8(); this.pointCount = r.int16(); this.pointsX = []; this.pointsY = []; for (let i = 0; i < this.pointCount; i++) { this.pointsX[i] = r.int8(); this.pointsY[i] = r.int8(); } this.flags = r.int8(); if (this.flags == 1) this.firstLife = r.int8(); this.isPlayer = this.flags == 1; } }
            class Reader { constructor(data, id) { this.id = id; this.data = data; this.offset = 0; } int16() { return (this.data[this.offset++] & 0xFF) << 8 | (this.data[this.offset++] & 0xFF) << 0; } int32() { return (this.data[this.offset++] & 255) << 24 | (this.data[this.offset++] & 255) << 16 | (this.data[this.offset++] & 255) << 8 | this.data[this.offset++] & 255; } int8() { return this.data[this.offset++]; } get end() { return this.offset == this.data.length; } getString() { var len = this.int16(); var str = new TextDecoder().decode(Uint8Array.from(this.data.slice(this.offset, this.offset + len))); this.offset += len; return str; } }
            const constants = { chests: ["NONE", "Bau Madeira", "Bau Ferro", "Bau Ouro", "Bau Rubi", "Bau ROYAL", "XP", "Ouro", "Rubi", "Comum", "Rara", "Epica"], skills: ['ENTOMOPHAGOUS', 'ENTOMOLOGIST_BOOK', 'METABOLISM', 'EATER_BOOK', 'MAGNETISM', 'ATTRACTION_BOOK', 'VIEW', 'VIEWER_BOOK', 'ENERGY', 'LIGHTNING_BOOK'] };
            class Account { constructor(r) { this.lastType = r.int8(); this.name = r.getString(); this.level = r.int16(); this.skin_id = r.int8(); this.flag_id = r.int8(); this.experience = r.int32(); this.gold = r.int32(); this.diamonds = r.int32(); this.chest_crowns = r.int8(); this.rating = r.int32(); this.rankIndex = r.int8(); this.priceRegion = r.int8(); this.subscription = r.int8(); this.had_trial = r.int8(); this.newbie = r.int8(); this.registered = r.int8(); this.tester = r.int8(); this.first_login = r.int8(); this.buffs = r.int8(); this.cards = r.int8(); this.everPlayedJuja = r.int8(); this.chestTrack = r.int8(); this.chestProgress = r.int8(); this.x = r.int16(); this.totkeys = r.int8(); this.chests = []; var cs = r.int8(); for (let i = 0; i < cs; i++) this.chests.push(constants.chests[r.int8()]); this.royal_chest_type = r.int8(); this.royal_chest_time = r.int32(); this.premium_time = r.int32(); this.subscription_time = r.int32(); this.subscriptionid = r.getString(); this.skills = []; for (let i = 0; i < 10; i++) this.skills.push({ type: constants.skills[i], level: r.int8() }); const psc = r.int8(); this.partial_skins = []; for (let i = 0; i < psc; i++) { const id = r.int8(); this.partial_skins.push({ id, parts: r.int16(), skin: '' }); } this.skincount = r.int8(); this.owned_skins = []; for (let i = 0; i < this.skincount; i++) this.owned_skins.push({ id: r.int8(), name: '' }); this.achievements = []; const ac = r.int8(); for (let i = 0; i < ac; i++) { r.int8(); this.achievements.push({ type: 0, counter: r.int16(), level: r.int8(), pickedLevel: r.int8() }); } this.achievementGold = r.int8(); this.achievementRating = r.int8(); this.crownsSold = r.int8(); this.offer_id = r.int8(); this.offer_id_offset = r.offset - 1; this.offerTitle = ''; this.offertime = r.int32(); this.newbietime = r.int32(); const bc = r.int8(); this.banners = []; for (var i = 0; i < bc; i++) this.banners.push({ type: r.int8(), state: r.int8() }); this.gifttime = r.int32(); this.optionsUpdate = r.int8(); const sc2 = r.int8(); this.smiles = []; for (var i = 0; i < sc2; i++) this.smiles.push(r.int8()); } }
            const parseMessage = (e, id) => { var r = new Reader(e, id); while (!r.end) { var inicio = r.offset, len = r.int16(), next = r.offset + (len - 2), tipo = r.int8(); switch (tipo) { case 116: var token = r.getString(); self.postMessage({ msg: 116, token }); break; case 101: self.postMessage({ msg: 101 }); break; case 15: var _id = r.int16(); var coord = { x: r.int16(), y: r.int16() }; if (refself.mysnake.id == _id) self.postMessage({ msg: 15, pos: coord }); break; case 13: { try { const mvId = r.int16(); const mvX = r.int16(); const mvY = r.int16(); self.postMessage({ msg: 3, id: mvId, x: mvX, y: mvY }); } catch { } break; } case 14: { try { const mvId = r.int16(); const mvX = r.int16(); const mvY = r.int16(); r.int8(); self.postMessage({ msg: 3, id: mvId, x: mvX, y: mvY }); } catch { } break; } case 12: { try { const mvId = r.int16(); const mvX = r.int16(); const mvY = r.int16(); const mvMass = r.int32(); self.postMessage({ msg: 4, id: mvId, x: mvX, y: mvY, mass: mvMass }); } catch { } break; } case 10: var snake = new Snake(r); self.postMessage({ msg: 2, action: 1, snake }); if (snake.isPlayer) refself.mysnake = snake; break; case 22: var topplayers = []; var count = r.int8(); for (let i = 0; i < count; i++) { var row = { place: r.int16(), name: r.getString(), mass: r.int32(), crowns: r.int8(), skin: r.int8(), flags: r.int8(), accountId: r.int32(), id: r.int16() }; topplayers.push(row); } self.postMessage({ msg: 1, topplayers }); break; case 6: self.postMessage({ msg: 6 }); break; case 7: self.postMessage({ msg: 7 }); break; case 16: var rid = r.int16(); self.postMessage({ msg: 2, action: 0, id: rid }); break; case 106: var accountdata = r.data.slice(inicio, next); var c = new Account(r); var offset = c.offer_id_offset; if (c.offer_id !== 26) self.postMessage({ msg: 106, accountdata, offset, nickname: c.name }); break; } r.offset = next; } };
            self.onmessage = function (e) { var byteArray = new Uint8Array(e.data.byteArray); parseMessage(byteArray, self); };
        });

        window.process = function (array, id) { worker.postMessage({ byteArray: array }, [array]); };
        var snakes = new Map();
        const processCopy = (array) => { worker.postMessage({ byteArray: array }, [array]); };

        worker.onmessage = function (e) {
            switch (e.data.msg) {
                case 6: sessionGames++; currentGameStart = Date.now(); updateSessionStats(); break;
                case 116: window.open('https://secure.xsolla.com/paystation2/?access_token=' + e.data.token, '_blank'); break;
                case 7:
                    nearbySnakeTimestamps.clear();
                    if (currentGameStart) { sessionLifeTimes.push(Math.floor((Date.now() - currentGameStart) / 1000)); currentGameStart = null; }
                    currentUserData = null; loginStartTime = null;
                    if (usageInterval) { clearInterval(usageInterval); usageInterval = null; }
                    updateSessionStats(); updateHomeTab();
                    if (window.MinimapSystem) window.MinimapSystem.setGameActive(false);
                    break;
                case 15: mypos = e.data.pos; if (window.MinimapSystem) window.MinimapSystem.updateMyPos(mypos); break;
                case 3: { const ex = snakes.get(e.data.id); if (ex) { ex.posx = e.data.x; ex.posy = e.data.y; } break; }
                case 4: { const ex = snakes.get(e.data.id); if (ex) { ex.posx = e.data.x; ex.posy = e.data.y; ex.mass = e.data.mass; if (ex.isPlayer && e.data.mass > sessionMaxMass) { sessionMaxMass = e.data.mass; updateSessionStats(); } } break; }
                case 106:
                    if (window.index === 0) { setTimeout(() => { const mod = UNITY(); if (!mod) return; const heap = new Uint8Array(mod.HEAPU8.buffer); const pattern = new Uint8Array([0xA3, 0x02, 0x00, 0x00, 0x8F, 0xC2, 0xF5, 0x3B]); let found = -1; for (let i = 0; i + pattern.length < heap.length; i++) { let ok = true; for (let j = 0; j < pattern.length; j++) { if (heap[i + j] !== pattern[j]) { ok = false; break; } } if (ok) { found = i; break; } } if (found > 0) { window.index = found; updateScale(DEFAULT_SCALE); } }, 2000); }
                    if (e.data.nickname && !userNickname) { const nn = e.data.nickname.replace(/[^\x20-\x7E\u00C0-\u00FF\u0400-\u04FF$*\-_•]/g, '').trim(); if (nn) userNickname = nn; }
                    if (!currentUserData && userAccountId && userNickname) { setTimeout(() => { logModUsageStart(); updateHomeTab(); }, 2000); }
                    else if (userNickname) { updateHomeTab(); }
                    break;
                case 1:
                    if (!window._lbLastUpdate || (Date.now() - window._lbLastUpdate) >= 25000) {
                        topplayers = e.data.topplayers;
                        window.topplayers = topplayers;
                        window._lbLastUpdate = Date.now();
                        if (window.updateLeaderboardTab) updateLeaderboardTab(topplayers);
                        if (window._lbCountdownInterval) clearInterval(window._lbCountdownInterval);
                        let _lbRemaining = 25;
                        const _lbBadge = document.getElementById('lb-timer-badge');
                        if (_lbBadge) { _lbBadge.classList.add('refreshing'); _lbBadge.textContent = '✓ agora'; setTimeout(() => _lbBadge.classList.remove('refreshing'), 1500); }
                        window._lbCountdownInterval = setInterval(() => {
                            _lbRemaining--;
                            const b = document.getElementById('lb-timer-badge');
                            if (b) b.textContent = _lbRemaining + 's';
                            if (_lbRemaining <= 0) clearInterval(window._lbCountdownInterval);
                        }, 1000);
                    }
                    break;
                case 2:
                    if (e.data.action == 1) { const s = e.data.snake; snakes.set(s.id, s); if (window.MinimapSystem) window.MinimapSystem.updateSnakes(snakes); if (s.isPlayer && s.mass > sessionMaxMass) { sessionMaxMass = s.mass; updateSessionStats(); } if (s.isPlayer) { if (window.MinimapSystem) window.MinimapSystem.setGameActive(true); } }
                    else { const dy = snakes.get(e.data.id); if (dy && !dy.isPlayer && mypos) { const dx = dy.posx - mypos.x, dy2 = dy.posy - mypos.y; const dist = Math.sqrt(dx * dx + dy2 * dy2); const tr = nearbySnakeTimestamps.get(dy.id); if ((tr && (Date.now() - tr.ts < 8000)) || dist < 600) { sessionKills++; updateSessionStats(); } } snakes.delete(e.data.id); nearbySnakeTimestamps.delete(e.data.id); if (window.MinimapSystem) window.MinimapSystem.updateSnakes(snakes); }
                    break;
            }
        };

        const DEFAULT_SCALE = 675;
        let aimEnabled = false, AIM_MAX_DISTANCE = 1200, AIM_SMOOTH = 8, AIM_INTERVAL = 40, AIM_FORCE = 120;

        function getBestTarget() { let best = null, bestD = Infinity; for (let [id, snake] of snakes) { if (!snake || snake.isPlayer || !snake.posx) continue; const d = Math.sqrt((mypos.x - snake.posx) ** 2 + (mypos.y - snake.posy) ** 2); if (d < bestD && d < AIM_MAX_DISTANCE) { bestD = d; best = snake; } } return best; }
        function applySmoothAim(tx, ty) { const dx = tx - mypos.x, dy = ty - mypos.y; const len = Math.sqrt(dx * dx + dy * dy); if (len === 0) return; if (wsinstances.game) wsinstances.game.send(moveto(mypos.x + (dx / len) * AIM_FORCE, mypos.y + (dy / len) * AIM_FORCE)); }
        setInterval(() => { if (!aimEnabled || !mypos || snakes.size === 0) return; const target = getBestTarget(); if (target) applySmoothAim(target.posx, target.posy); }, AIM_INTERVAL);
        setInterval(() => { if (!mypos) return; const now = Date.now(); for (const [id, snake] of snakes) { if (snake.isPlayer) continue; const dx = snake.posx - mypos.x, dy = snake.posy - mypos.y; const dist = Math.sqrt(dx * dx + dy * dy); if (dist < 800) { const prev = nearbySnakeTimestamps.get(id); nearbySnakeTimestamps.set(id, { ts: now, dist, minDist: prev ? Math.min(prev.minDist, dist) : dist }); } } for (const [id, entry] of nearbySnakeTimestamps) { if (now - entry.ts > 8000) nearbySnakeTimestamps.delete(id); } }, 300);

        // ===== PREDICTS =====
        (function () {
            const pc = { enabled: false, lineWidth: 3, maxLength: 1200, alpha: 0.9, dashed: false, color: '#38bdf8', useGradient: true, shadowBlur: 6, snapToCenter: true };
            let origin = null, mouse = { x: innerWidth / 2, y: innerHeight / 2 };
            const canvas = document.createElement('canvas'); const ctx = canvas.getContext('2d');
            canvas.id = 'predicts-canvas'; canvas.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:999997;display:none;';
            const resize = () => { const dpr = Math.max(1, devicePixelRatio || 1); canvas.width = Math.floor(innerWidth * dpr); canvas.height = Math.floor(innerHeight * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
            const handleMM = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
            const handleClick = e => { if (e.altKey) { origin = { x: e.clientX, y: e.clientY }; pc.snapToCenter = false; } };
            const clear = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
            const draw = () => { if (!pc.enabled) return; const ox = (pc.snapToCenter || !origin) ? innerWidth / 2 : origin.x; const oy = (pc.snapToCenter || !origin) ? innerHeight / 2 : origin.y; const dx = mouse.x - ox, dy = mouse.y - oy, dist = Math.hypot(dx, dy), len = Math.min(dist, pc.maxLength); const ux = dx / (dist || 1), uy = dy / (dist || 1), tx = ox + ux * len, ty = oy + uy * len; ctx.save(); ctx.globalAlpha = pc.alpha; ctx.lineWidth = pc.lineWidth; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; if (pc.dashed) ctx.setLineDash([10, 10]); else ctx.setLineDash([]); ctx.shadowBlur = pc.shadowBlur; if (pc.useGradient) { const g = ctx.createLinearGradient(ox, oy, tx, ty); g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.15, pc.color); g.addColorStop(1, 'rgba(0,0,0,0.2)'); ctx.strokeStyle = g; } else ctx.strokeStyle = pc.color; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke(); const hl = Math.max(10, pc.lineWidth * 3), angle = Math.atan2(uy, ux); ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - hl * Math.cos(angle - Math.PI / 6), ty - hl * Math.sin(angle - Math.PI / 6)); ctx.moveTo(tx, ty); ctx.lineTo(tx - hl * Math.cos(angle + Math.PI / 6), ty - hl * Math.sin(angle + Math.PI / 6)); ctx.stroke(); ctx.restore(); };
            let animId = null;
            const loop = () => { try { clear(); draw(); } catch { } if (pc.enabled) animId = requestAnimationFrame(loop); };
            const start = () => { if (!canvas.isConnected) { document.body.appendChild(canvas); resize(); addEventListener('resize', resize); addEventListener('mousemove', handleMM, { passive: true }); addEventListener('click', handleClick); } canvas.style.display = 'block'; loop(); };
            const stop = () => { canvas.style.display = 'none'; if (animId) { cancelAnimationFrame(animId); animId = null; } clear(); };
            const setup = () => { pc.enabled = localStorage.getItem('predicts_enabled') === '1'; if (pc.enabled) start(); else stop(); const w = localStorage.getItem('predicts_width'); if (w) pc.lineWidth = parseInt(w); const a = localStorage.getItem('predicts_alpha'); if (a) pc.alpha = parseFloat(a); const c = localStorage.getItem('predicts_color'); if (c) pc.color = c; const g = localStorage.getItem('predicts_gradient'); if (g !== null) pc.useGradient = g === '1'; const d = localStorage.getItem('predicts_dashed'); if (d !== null) pc.dashed = d === '1'; const ml = localStorage.getItem('predicts_maxLength'); if (ml) pc.maxLength = parseInt(ml); };
            window.PredictsSystem = { setEnabled(e) { pc.enabled = e; localStorage.setItem('predicts_enabled', e ? '1' : '0'); if (e) start(); else stop(); }, setLineWidth(w) { pc.lineWidth = w; localStorage.setItem('predicts_width', w); }, setAlpha(a) { pc.alpha = a; localStorage.setItem('predicts_alpha', a); }, setColor(c) { pc.color = c; localStorage.setItem('predicts_color', c); }, setUseGradient(g) { pc.useGradient = g; localStorage.setItem('predicts_gradient', g ? '1' : '0'); }, setDashed(d) { pc.dashed = d; localStorage.setItem('predicts_dashed', d ? '1' : '0'); }, setMaxLength(ml) { pc.maxLength = ml; localStorage.setItem('predicts_maxLength', ml); }, resetOrigin() { origin = null; pc.snapToCenter = true; }, config: pc };
            document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', setup, { once: true }) : setTimeout(setup, 1000);
            addEventListener('beforeunload', () => { if (canvas.isConnected) canvas.remove(); });
        })();

        // ===== MINIMAP =====
        (function () {
            const MAP_SIZE = 32768;
            const mc = { enabled: false, size: 200, opacity: 0.88, zoom: 1.0, showNames: true, colorSelf: '#22c55e', colorEnemies: '#ef4444', colorTop3: '#f59e0b', viewRadius: 5000 };
            let _myPos = { x: 0, y: 0 }, _snakes = new Map(), _gameActive = false, _animId = null;
            let _posX = null, _posY = null, _dragging = false, _dragOffX = 0, _dragOffY = 0;
            const wrap = document.createElement('div'); wrap.id = 'berserk-minimap-wrap';
            const canvas = document.createElement('canvas'); canvas.id = 'berserk-minimap';
            const ctx = canvas.getContext('2d'); wrap.appendChild(canvas);
            function loadPos() { try { const p = JSON.parse(localStorage.getItem('minimap_pos')); if (p && typeof p.x === 'number') { _posX = p.x; _posY = p.y; } } catch { } if (_posX === null) { _posX = window.innerWidth - mc.size - 24; _posY = window.innerHeight - mc.size - 24; } }
            function savePos() { try { localStorage.setItem('minimap_pos', JSON.stringify({ x: _posX, y: _posY })); } catch { } }
            function resize() { const s = mc.size; canvas.width = s; canvas.height = s; canvas.style.width = s + 'px'; canvas.style.height = s + 'px'; wrap.style.width = s + 'px'; wrap.style.height = s + 'px'; if (_posX === null) { _posX = window.innerWidth - s - 24; _posY = window.innerHeight - s - 24; } applyPos(); }
            function applyPos() { wrap.style.left = _posX + 'px'; wrap.style.top = _posY + 'px'; }
            function updateStyle() { wrap.style.cssText = `position:fixed;left:${_posX}px;top:${_posY}px;width:${mc.size}px;height:${mc.size}px;border-radius:50%;border:1px solid rgba(255,255,255,0.1);box-shadow:0 4px 24px rgba(0,0,0,0.6);z-index:99990;opacity:${mc.enabled ? mc.opacity : 0};pointer-events:${mc.enabled ? 'auto' : 'none'};cursor:grab;overflow:hidden;transition:opacity .25s;user-select:none;`; canvas.style.cssText = `display:block;width:${mc.size}px;height:${mc.size}px;border-radius:50%;pointer-events:none;`; }
            wrap.addEventListener('mousedown', function (e) { e.preventDefault(); e.stopPropagation(); _dragging = true; wrap.style.cursor = 'grabbing'; const r = wrap.getBoundingClientRect(); _dragOffX = e.clientX - r.left; _dragOffY = e.clientY - r.top; });
            document.addEventListener('mousemove', function (e) { if (!_dragging) return; const s = mc.size; _posX = Math.max(0, Math.min(window.innerWidth - s, e.clientX - _dragOffX)); _posY = Math.max(0, Math.min(window.innerHeight - s, e.clientY - _dragOffY)); wrap.style.left = _posX + 'px'; wrap.style.top = _posY + 'px'; });
            document.addEventListener('mouseup', function () { if (_dragging) { _dragging = false; wrap.style.cursor = 'grab'; savePos(); } });
            function w2m(wx, wy) { const range = mc.viewRadius / mc.zoom; const half = mc.size / 2; return { x: half + ((wx - _myPos.x) / range) * half, y: half + ((wy - _myPos.y) / range) * half }; }
            function draw() { if (!mc.enabled) { _animId = requestAnimationFrame(draw); return; } const s = mc.size, half = s / 2; ctx.clearRect(0, 0, s, s); ctx.save(); ctx.beginPath(); ctx.arc(half, half, half - 1, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = 'rgba(8,10,14,0.94)'; ctx.fillRect(0, 0, s, s); ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 0.5; const gs = s / 6; for (let i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(i * gs, 0); ctx.lineTo(i * gs, s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i * gs); ctx.lineTo(s, i * gs); ctx.stroke(); } let topIds = new Set(), top1Id = null; if (window.topplayers && window.topplayers.length > 0) { window.topplayers.slice(0, 3).forEach(p => topIds.add(p.id)); top1Id = window.topplayers[0].id; } let top1Snake = null; for (const [id, snake] of _snakes) { if (snake.isPlayer) continue; if (snake.id === top1Id) top1Snake = snake; const mp = w2m(snake.posx, snake.posy); if (mp.x < 4 || mp.x > s - 4 || mp.y < 4 || mp.y > s - 4) continue; const isTop = topIds.has(snake.id), isTop1 = snake.id === top1Id; const r = isTop1 ? 6 : isTop ? 5 : 3; const color = isTop1 ? '#f59e0b' : isTop ? mc.colorTop3 : mc.colorEnemies; ctx.beginPath(); ctx.arc(mp.x, mp.y, r, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill(); if (mc.showNames && snake.playerName) { ctx.font = isTop1 ? 'bold 9px Arial' : '9px Arial'; ctx.fillStyle = isTop1 ? '#f59e0b' : 'rgba(255,255,255,0.7)'; ctx.textAlign = 'center'; ctx.fillText(snake.playerName.slice(0, 10), mp.x, mp.y - (isTop1 ? 10 : 6)); } } ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(half, half, half - 1, 0, Math.PI * 2); ctx.clip(); ctx.beginPath(); ctx.arc(half, half, 6, 0, Math.PI * 2); ctx.fillStyle = mc.colorSelf; ctx.fill(); ctx.restore(); _animId = requestAnimationFrame(draw); }
            function start() { if (!wrap.isConnected) { document.body.appendChild(wrap); loadPos(); resize(); } if (!_animId) draw(); }
            window.MinimapSystem = { setEnabled(e) { mc.enabled = e; localStorage.setItem('minimap_enabled', e ? '1' : '0'); updateStyle(); if (e) start(); }, setSize(s) { mc.size = s; resize(); updateStyle(); localStorage.setItem('minimap_size', s); }, setOpacity(o) { mc.opacity = o; updateStyle(); localStorage.setItem('minimap_opacity', o); }, setZoom(z) { mc.zoom = z; localStorage.setItem('minimap_zoom', z); }, setShowNames(v) { mc.showNames = v; localStorage.setItem('minimap_names', v ? '1' : '0'); }, updateMyPos(pos) { _myPos = pos; }, updateSnakes(map) { _snakes = map; }, setGameActive(v) { _gameActive = v; if (!v) _snakes = new Map(); }, config: mc };
            mc.enabled = localStorage.getItem('minimap_enabled') === '1'; mc.size = parseInt(localStorage.getItem('minimap_size') || '200'); mc.opacity = parseFloat(localStorage.getItem('minimap_opacity') || '0.88'); mc.zoom = parseFloat(localStorage.getItem('minimap_zoom') || '1.0'); mc.showNames = localStorage.getItem('minimap_names') !== '0';
            loadPos(); if (!wrap.isConnected) document.body.appendChild(wrap); resize(); updateStyle(); draw();
        })();

        // ============================================================
        //  MAIN UI  —  NOVO DESIGN (estilo referência, com blur)
        // ============================================================
        (() => {
            const glProto = WebGL2RenderingContext.prototype;
            const oldClear = glProto.clear, oldDraw = glProto.drawElements;
            let glApplied = false, customGroundEnabled = false, customGroundIntensity = 0.45;
            let customGroundColorValue = { r: 0, g: 0, b: 0 };
            function hexToRgb(hex) { const v = parseInt(hex.replace("#", ""), 16); return { r: ((v >> 16) & 255) / 255, g: ((v >> 8) & 255) / 255, b: (v & 255) / 255 }; }
            glProto.clear = function (mask) { glApplied = false; return oldClear.call(this, mask); };
            glProto.drawElements = function (mode, count, type, offset) { const gl = this; if (customGroundEnabled && !glApplied && count > 800) { glApplied = true; gl.enable(gl.BLEND); gl.blendColor(customGroundColorValue.r, customGroundColorValue.g, customGroundColorValue.b, customGroundIntensity); gl.blendFunc(gl.CONSTANT_COLOR, gl.ONE_MINUS_SRC_ALPHA); oldDraw.call(this, mode, count, type, offset); gl.disable(gl.BLEND); return; } return oldDraw.call(this, mode, count, type, offset); };

            const X5Speeder = {
                state: { speed: 1.0 }, storageKey: 'berserk_speeder_settings',
                init() { this.loadSettings(); this.injectSpeedHack(); },
                loadSettings() { try { const s = localStorage.getItem(this.storageKey); if (s) { const c = JSON.parse(s); this.state.speed = c.speed || 1.0; } } catch { } },
                saveSettings() { try { localStorage.setItem(this.storageKey, JSON.stringify({ speed: this.state.speed })); } catch { } },
                createScript(speed) { return `(function(){if(window.__berserkSpeedHackInjected)return;window.__berserkSpeedHackInjected=true;const _PN=performance.now.bind(performance);const _DN=Date.now.bind(Date);let speed=${speed};let baseReal=_PN();let baseVirt=baseReal;let baseDateReal=_DN();let baseDateVirt=baseDateReal;performance.now=function(){const real=_PN();return baseVirt+(real-baseReal)*speed;};Date.now=function(){const real=_PN();return Math.floor(baseDateVirt+(real-baseReal)*speed);};let _rafId=0;const _pending=new Map();const _origRAF=window.requestAnimationFrame.bind(window);const _origCRAF=window.cancelAnimationFrame.bind(window);window.requestAnimationFrame=function(cb){const id=++_rafId;const h=_origRAF(function(){if(!_pending.has(id))return;_pending.delete(id);cb(performance.now());});_pending.set(id,h);return id;};window.cancelAnimationFrame=function(id){const h=_pending.get(id);if(h!==undefined){_origCRAF(h);_pending.delete(id);}};window.__updateBerserkSpeed=function(ns){const rn=_PN();baseVirt=baseVirt+(rn-baseReal)*speed;baseDateVirt=baseDateVirt+(rn-baseReal)*speed;baseReal=rn;speed=Math.max(0.1,Math.min(5.0,ns));};window.__getBerserkSpeed=function(){return speed;};window.__updateBerserkSpeed(speed);})();`; },
                injectSpeedHack() { try { const old = document.querySelector('script[data-berserk-speeder]'); if (old) old.remove(); const s = document.createElement('script'); s.textContent = this.createScript(this.state.speed); s.setAttribute('data-berserk-speeder', 'true'); document.documentElement.appendChild(s); } catch { } },
                updateSpeed(ns) { ns = Math.max(0.1, Math.min(5.0, ns)); this.state.speed = ns; this.saveSettings(); if (window.__updateBerserkSpeed) window.__updateBerserkSpeed(ns); else this.injectSpeedHack(); },
                resetSpeed() { this.updateSpeed(1.0); }
            };

            // Custom Cursor
            (function () {
                const cc = { enabled: false, style: 'setinha_cursor' };
                let cursorEl = null;
                const styles = { setinha_cursor: { name: () => t('cursor_arrow'), url: 'https://pngimg.com/d/cursor_PNG50.png' }, zero_two_1: { name: () => t('cursor_zt1'), url: 'https://www.cursor.cc/cursor3d/137194.png' }, zero_two_2: { name: () => t('cursor_zt2'), url: 'https://www.pngall.com/wp-content/uploads/15/Zero-Two-PNG-Picture.png' } };
                function create() { const c = document.createElement('div'); c.id = 'berserk-custom-cursor'; c.style.cssText = 'position:fixed;pointer-events:none;z-index:999999;width:32px;height:32px;left:0;top:0;transform:translate(-50%,-50%);background-size:contain;background-repeat:no-repeat;background-position:center;display:none;'; updateImg(c); return c; }
                function updateImg(c) { if (!c) return; const s = styles[cc.style]; if (s) c.style.backgroundImage = `url('${s.url}')`; }
                function setEnabled(en) { cc.enabled = en; if (en) { document.body.style.cursor = 'none'; let st = document.getElementById('cursor-hide-style'); if (!st) { st = document.createElement('style'); st.id = 'cursor-hide-style'; st.textContent = '*{cursor:none!important}'; document.head.appendChild(st); } if (!cursorEl) { cursorEl = create(); document.body.appendChild(cursorEl); } cursorEl.style.display = 'block'; } else { document.body.style.cursor = 'default'; const st = document.getElementById('cursor-hide-style'); if (st) st.remove(); if (cursorEl) cursorEl.style.display = 'none'; } }
                document.addEventListener('mousemove', e => { if (cc.enabled && cursorEl) { cursorEl.style.left = e.clientX + 'px'; cursorEl.style.top = e.clientY + 'px'; } });
                window.CustomCursor = { setEnabled, setStyle(s) { if (styles[s]) { cc.style = s; if (cursorEl) updateImg(cursorEl); localStorage.setItem('custom_cursor_style', s); } }, getConfig: () => ({ ...cc }), getStyles: () => Object.keys(styles).map(k => ({ id: k, name: styles[k].name() })) };
                function load() { cc.enabled = localStorage.getItem('custom_cursor_enabled') === '1'; cc.style = localStorage.getItem('custom_cursor_style') || 'setinha_cursor'; if (cc.enabled) setTimeout(() => setEnabled(true), 500); }
                document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', load) : setTimeout(load, 500);
            })();

            // ============================================================
            //  UI BUILD
            // ============================================================
            (function () {
                const DEFAULT_SCALE_UI = window.DEFAULT_SCALE || 675;
                const prev = document.getElementById("customUI"); if (prev) prev.remove();
                const ui = document.createElement("div");
                ui.id = "customUI";

                // ---- Inline SVG icons (sem dependência externa) ----
                const TAB_ICONS = {
                    'home':        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
                    'zoom-in':     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>`,
                    'wifi':        `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
                    'network':     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="4" rx="1"/><rect x="16" y="10" width="6" height="4" rx="1"/><rect x="2" y="10" width="6" height="4" rx="1"/><rect x="9" y="18" width="6" height="4" rx="1"/><path d="M12 6v4M5 12h4M15 12h4M12 18v-4"/></svg>`,
                    'crosshair':   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>`,
                    'zap':         `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
                    'trending-up': `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
                    'rotate-cw':   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
                    'grid-2x2':    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>`,
                    'trophy':      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>`,
                };

                // ---- Tab definitions ----
                const TABS = [
                    { id: 'home',        icon: 'home',        labelKey: 'tab_home' },
                    { id: 'zoom',        icon: 'zoom-in',     labelKey: 'tab_zoom' },
                    { id: 'server',      icon: 'wifi',        labelKey: 'tab_server' },
                    { id: 'server-list', icon: 'network',     labelKey: 'tab_servers' },
                    { id: 'aim',         icon: 'crosshair',   labelKey: 'tab_aim' },
                    { id: 'speeder',     icon: 'zap',         labelKey: 'tab_speed' },
                    { id: 'predicts',    icon: 'trending-up', labelKey: 'tab_predicts' },
                    { id: 'autogiro',    icon: 'rotate-cw',   labelKey: 'tab_giro' },
                    { id: 'misc',        icon: 'grid-2x2',    labelKey: 'tab_misc' },
                    { id: 'leaderboard', icon: 'trophy',      labelKey: 'tab_leaderboard' },
                ];

                function buildTabBar() {
                    return TABS.map((tab, i) => `<button class="ui-tab${i === 0 ? ' active' : ''}" data-tab="${tab.id}" title="${t(tab.labelKey)}">
                        ${TAB_ICONS[tab.icon] || ''}
                    </button>`).join('');
                }

                ui.innerHTML = `
                <div class="ui-titlebar">
                    <div class="ui-titlebar-left">
                        <span class="ui-app-name">Dragon Mod</span>
                        <span class="ui-ver">v0.154</span>
                    </div>
                    <div class="ui-titlebar-right">
                        <button class="ui-ctrl-btn" id="ui-min" title="Minimize"><svg width="10" height="1" viewBox="0 0 10 1"><line x1="0" y1="0.5" x2="10" y2="0.5" stroke="currentColor" stroke-width="1.5"/></svg></button>
                        <button class="ui-ctrl-btn" id="ui-close" title="Close"><svg width="10" height="10" viewBox="0 0 10 10"><line x1="1" y1="1" x2="9" y2="9" stroke="currentColor" stroke-width="1.5"/><line x1="9" y1="1" x2="1" y2="9" stroke="currentColor" stroke-width="1.5"/></svg></button>
                    </div>
                </div>
                <div class="ui-tabbar" id="ui-tabbar">${buildTabBar()}</div>
                <div class="ui-body">

                    <!-- HOME -->
                    <div class="ui-panel active" id="panel-home">
                        <div class="home-user-card">
                            <div class="home-avatar">
                                <img src="https://i.pinimg.com/736x/d5/a7/17/d5a717313d43556b229ccf723c960e2f.jpg" alt="avatar" onerror="this.style.display='none'">
                                <div class="home-status-ring"></div>
                            </div>
                            <div class="home-user-info">
                                <div class="home-username" id="home-nickname">${t('home_waiting')}</div>
                                <div class="home-user-meta">
                                    <span class="home-badge"><span class="home-dot"></span>${t('home_online')}</span>
                                    <span class="home-accountid" id="home-accountid">ID: —</span>
                                </div>
                                <div class="home-session-row" id="home-session-time">${t('home_session')}: —</div>
                            </div>
                        </div>
                        <div class="ui-divider"></div>
                        <div class="home-info-row">
                            <div class="home-info-chip">
                                <span class="home-info-label">v</span>
                                <span class="home-info-val">0.154</span>
                            </div>
                            <div class="home-info-chip">
                                <span class="home-info-label">${t('uptime_label')}</span>
                                <span class="home-info-val" id="home-uptime">00:00</span>
                            </div>
                            <div class="home-info-chip">
                                <span class="home-info-label">FPS</span>
                                <span class="home-info-val" id="home-fps">--</span>
                            </div>
                            <div class="home-info-chip">
                                <span class="home-info-label">Hz</span>
                                <span class="home-info-val" id="home-hz">--</span>
                            </div>
                        </div>
                        <div class="ui-divider"></div>
                        <div class="ctrl-row">
                            <span class="ctrl-label" data-i18n="lang_label">${t('lang_label')}</span>
                            <select id="lang-select" style="width:auto;min-width:130px;">
                                ${Object.entries(LANGUAGES).map(([code, l]) =>
                    `<option value="${code}"${code === currentLang ? ' selected' : ''}>${l.flag} ${l.name}</option>`
                ).join('')}
                            </select>
                        </div>
                        <div class="ui-divider"></div>
                        <div class="home-shortcuts">
                            <div class="shortcut-row"><kbd>TAB</kbd><span>Open / Close</span></div>
                            <div class="shortcut-row"><kbd>S</kbd><span>Switch server</span></div>
                            <div class="shortcut-row"><kbd>P</kbd><span>Predicts</span></div>
                        </div>
                    </div>

                    <!-- ZOOM -->
                    <div class="ui-panel" id="panel-zoom">
                        <div class="panel-info-box">
                            <div class="pib-row"><span class="pib-badge pib-v1">v1</span><span class="pib-text" data-i18n="zoom_v1_desc">${t('zoom_v1_desc')}</span></div>
                            <div class="pib-row"><span class="pib-badge pib-v2">v2</span><span class="pib-text" data-i18n="zoom_v2_desc">${t('zoom_v2_desc')}</span></div>
                        </div>
                        <div class="ctrl-row"><span class="ctrl-label"><span data-i18n="zoom_v1_label">${t('zoom_v1_label')}</span></span><label class="toggle"><input type="checkbox" id="zoomToggle"><span class="track"></span></label></div>
                        <div class="ctrl-row"><span class="ctrl-label"><span data-i18n="zoom_v2_label">${t('zoom_v2_label')}</span></span><label class="toggle"><input type="checkbox" id="zoomV2Toggle"><span class="track"></span></label></div>
                        <div class="ui-divider"></div>
                        <div class="slider-row"><span class="slider-label" data-i18n="zoom_speed">${t('zoom_speed')}</span><span class="slider-val" id="zoomV2SensValue">3</span></div>
                        <input type="range" class="rng" min="1" max="10" value="3" id="zoomV2Sens">
                        <div class="slider-row"><span class="slider-label" data-i18n="zoom_minscale">${t('zoom_minscale')}</span><span class="slider-val" id="zoomV2MinScaleValue">0.3x</span></div>
                        <input type="range" class="rng" min="1" max="9" value="3" id="zoomV2MinScale">
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="zoom_smooth">${t('zoom_smooth')}</span><label class="toggle"><input type="checkbox" id="zoomV2Smooth" checked><span class="track"></span></label></div>
                    </div>

                    <!-- SERVER -->
                    <div class="ui-panel" id="panel-server">
                        <div class="panel-info-box" data-i18n="server_hint">${t('server_hint')} (S)</div>
                        <div class="field-group">
                            <select id="serverType">
                                <option value="Normal" data-i18n="server_normal">${t('server_normal')}</option>
                                <option value="Mobile" data-i18n="server_mobile">${t('server_mobile')}</option>
                            </select>
                        </div>
                    </div>

                    <!-- SERVER LIST -->
                    <div class="ui-panel" id="panel-server-list">
                        <div class="sl-topbar">
                            <div class="sl-row1">
                                <span class="sl-count" id="sl2-server-count">0 ${t('sl_servers')}</span>
                                <div style="display:flex;align-items:center;gap:5px;">
                                    <span id="sl2-forced-badge" class="sl-forced-badge" style="display:none">🎯 ${t('sl_forced')}</span>
                                    <button class="sl-icon-btn" id="sl2-refresh-btn">
                                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                                    </button>
                                </div>
                            </div>
                            <div class="sl-status" id="sl2-scan-status">${t('sl_waiting')}</div>
                            <div class="sl-search-wrap">
                                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                                <input type="text" id="sl2-search" class="sl-search" placeholder="${t('sl_search')}">
                            </div>
                            <div class="sl-filters">
                                <button class="sl-filter active" data-filter="all">${t('sl_all')}</button>
                                <button class="sl-filter" data-filter="PC">PC</button>
                                <button class="sl-filter" data-filter="Mobile">Mobile</button>
                            </div>
                        </div>
                        <div class="sl-thead">
                            <span>${t('sl_servers').replace('servidores','').trim() || 'Server'}</span>
                            <span>${t('sl_region')}</span>
                            <span>${t('sl_type')}</span>
                            <span>${t('sl_ping')}</span>
                        </div>
                        <div id="sl2-rows" class="sl-tbody">
                            <div class="sl-empty"><span>📡</span><span>${t('sl_no_servers')}</span></div>
                        </div>
                        <div class="sl-foot">
                            <span id="sl2-forced-info">${t('sl_none_forced')}</span>
                            <div style="display:flex;gap:4px;">
                                <button id="sl2-reconnect-btn" class="sl-act-btn sl-reconnect" style="display:none">${t('sl_reconnect')}</button>
                                <button id="sl2-clear-btn" class="sl-act-btn sl-clear" style="display:none">${t('sl_cancel')}</button>
                            </div>
                        </div>
                    </div>

                    <!-- AIM -->
                    <div class="ui-panel" id="panel-aim">
                        <div class="panel-info-box"><b data-i18n="aim_how">${t('aim_how')}</b> <span data-i18n="aim_desc">${t('aim_desc')}</span></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="aim_label">${t('aim_label')}</span><label class="toggle"><input type="checkbox" id="aimToggle"><span class="track"></span></label></div>
                        <div class="ui-divider"></div>
                        <div class="slider-row"><span class="slider-label" data-i18n="aim_smooth">${t('aim_smooth')}</span><span class="slider-val" id="aimSmoothValue">8</span></div>
                        <input type="range" class="rng" min="2" max="20" value="8" id="aimSmooth">
                        <div class="slider-row"><span class="slider-label" data-i18n="aim_dist">${t('aim_dist')}</span><span class="slider-val" id="aimDistanceValue">1200</span></div>
                        <input type="range" class="rng" min="300" max="2500" value="1200" id="aimDistance">
                        <div class="slider-row"><span class="slider-label" data-i18n="aim_speed">${t('aim_speed')}</span><span class="slider-val" id="aimSpeedValue">40</span></div>
                        <input type="range" class="rng" min="20" max="100" value="40" id="aimSpeed">
                        <div class="slider-row"><span class="slider-label" data-i18n="aim_force">${t('aim_force')}</span><span class="slider-val" id="aimForceValue">120</span></div>
                        <input type="range" class="rng" min="60" max="200" value="120" id="aimForce">
                    </div>

                    <!-- SPEEDER -->
                    <div class="ui-panel" id="panel-speeder">
                        <div class="spd-display">
                            <span class="spd-num" id="speeder-display">1.0</span>
                            <span class="spd-unit">x</span>
                            <span class="spd-mode" id="spd-mode-badge">${t('spd_normal')}</span>
                        </div>
                        <div class="spd-badges-row">
                            <span class="spd-info-badge" id="fps-counter">-- fps</span>
                            <span class="spd-info-badge" id="monitor-rate">-- hz</span>
                        </div>
                        <div class="slider-row" style="margin-top:8px"><span class="slider-label" data-i18n="spd_speed">${t('spd_speed')}</span><span class="slider-val" id="speeder-slider-value">1.0x</span></div>
                        <input type="range" class="rng" id="speeder-slider" min="1" max="50" value="10" step="1">
                        <div class="ui-divider"></div>
                        <div class="spd-presets">
                            <button class="preset-btn" data-speed="1.0">1.0x</button>
                            <button class="preset-btn" data-speed="1.5">1.5x</button>
                            <button class="preset-btn" data-speed="2.0">2.0x</button>
                            <button class="preset-btn" data-speed="2.5">2.5x</button>
                            <button class="preset-btn" data-speed="3.0">3.0x</button>
                            <button class="preset-btn" data-speed="4.0">4.0x</button>
                            <button class="preset-btn" data-speed="5.0">5.0x</button>
                        </div>
                        <button class="full-btn" id="speeder-reset" data-i18n="spd_reset">${t('spd_reset')}</button>
                    </div>

                    <!-- PREDICTS -->
                    <div class="ui-panel" id="panel-predicts">
                        <div class="panel-info-box"><b data-i18n="pred_title">${t('pred_title')}</b> — <span data-i18n="pred_hint">${t('pred_hint')}</span></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="pred_label">${t('pred_label')}</span><label class="toggle"><input type="checkbox" id="predictsToggle"><span class="track"></span></label></div>
                        <div class="ui-divider"></div>
                        <div class="slider-row"><span class="slider-label" data-i18n="pred_width">${t('pred_width')}</span><span class="slider-val" id="predictsWidthValue">3</span></div>
                        <input type="range" class="rng" min="1" max="10" value="3" id="predictsWidth">
                        <div class="slider-row"><span class="slider-label" data-i18n="pred_alpha">${t('pred_alpha')}</span><span class="slider-val" id="predictsAlphaValue">90%</span></div>
                        <input type="range" class="rng" min="10" max="100" value="90" id="predictsAlpha">
                        <div class="slider-row"><span class="slider-label" data-i18n="pred_length">${t('pred_length')}</span><span class="slider-val" id="predictsMaxLengthValue">1200</span></div>
                        <input type="range" class="rng" min="300" max="2500" value="1200" id="predictsMaxLength">
                        <div class="field-group"><label class="field-label" data-i18n="pred_color">${t('pred_color')}</label><input type="color" id="predictsColorPicker" value="#38bdf8"></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="pred_gradient">${t('pred_gradient')}</span><label class="toggle"><input type="checkbox" id="predictsGradientToggle" checked><span class="track"></span></label></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="pred_dashed">${t('pred_dashed')}</span><label class="toggle"><input type="checkbox" id="predictsDashedToggle"><span class="track"></span></label></div>
                        <button class="full-btn" id="predictsResetOrigin" data-i18n="pred_reset">${t('pred_reset')}</button>
                    </div>

                    <!-- AUTO GIRO -->
                    <div class="ui-panel" id="panel-autogiro">
                        <div class="ag-status-card">
                            <span class="ag-dot" id="ag-dot"></span>
                            <span data-i18n="ag_status">${t('ag_status')}:</span>
                            <span id="autogiroStatus" class="ag-status-text">${t('ag_inactive')}</span>
                        </div>
                        <div class="ctrl-row" style="margin-top:8px"><span class="ctrl-label" data-i18n="ag_toggle">${t('ag_toggle')}</span><label class="toggle"><input type="checkbox" id="autogiroToggle"><span class="track"></span></label></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="ag_fov">${t('ag_fov')}</span><label class="toggle"><input type="checkbox" id="autogiroFovToggle" checked><span class="track"></span></label></div>
                        <div class="ui-divider"></div>
                        <div class="slider-row"><span class="slider-label" data-i18n="ag_radius">${t('ag_radius')}</span><span class="slider-val" id="autogiroRadiusValue">160px</span></div>
                        <input type="range" class="rng" min="50" max="400" value="160" id="autogiroRadius">
                        <div class="slider-row"><span class="slider-label" data-i18n="ag_speed">${t('ag_speed')}</span><span class="slider-val" id="autogiroSpeedValue">8</span></div>
                        <input type="range" class="rng" min="1" max="30" value="8" id="autogiroSpeed">
                        <div class="ui-divider"></div>
                        <div class="ag-dir-btns">
                            <button id="autogiroCw" class="ag-dir-btn ag-cw" data-i18n="ag_cw">↻ ${t('ag_cw')}</button>
                            <button id="autogiroCcw" class="ag-dir-btn ag-ccw" data-i18n="ag_ccw">↺ ${t('ag_ccw')}</button>
                        </div>
                        <div class="field-group" style="margin-top:8px"><label class="field-label" data-i18n="ag_keybind">${t('ag_keybind')}</label><input type="text" id="autogiroKeybind" maxlength="1" value="G"></div>
                    </div>

                    <!-- MISC -->
                    <div class="ui-panel" id="panel-misc">
                        <div class="misc-section-title" data-i18n="misc_minimap">${t('misc_minimap')}</div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_minimap_toggle">${t('misc_minimap_toggle')}</span><label class="toggle"><input type="checkbox" id="minimapToggle"><span class="track"></span></label></div>
                        <div class="slider-row"><span class="slider-label" data-i18n="misc_size">${t('misc_size')}</span><span class="slider-val" id="minimapSizeValue">200px</span></div>
                        <input type="range" class="rng" min="120" max="300" value="200" id="minimapSize">
                        <div class="slider-row"><span class="slider-label" data-i18n="misc_opacity">${t('misc_opacity')}</span><span class="slider-val" id="minimapOpacityValue">88%</span></div>
                        <input type="range" class="rng" min="20" max="100" value="88" id="minimapOpacity">
                        <div class="slider-row"><span class="slider-label" data-i18n="misc_zoom">${t('misc_zoom')}</span><span class="slider-val" id="minimapZoomValue">1.0x</span></div>
                        <input type="range" class="rng" min="5" max="30" value="10" id="minimapZoom">
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_names">${t('misc_names')}</span><label class="toggle"><input type="checkbox" id="minimapNames" checked><span class="track"></span></label></div>
                        <div class="ui-divider"></div>
                        <div class="misc-section-title" data-i18n="misc_visual">${t('misc_visual')}</div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_night">${t('misc_night')}</span><label class="toggle"><input type="checkbox" id="nightModeToggle"><span class="track"></span></label></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_fps">${t('misc_fps')}</span><label class="toggle"><input type="checkbox" id="unlockFpsToggle"><span class="track"></span></label></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_ground">${t('misc_ground')}</span><label class="toggle"><input type="checkbox" id="customGroundToggle"><span class="track"></span></label></div>
                        <div class="field-group"><label class="field-label" data-i18n="misc_ground_color">${t('misc_ground_color')}</label><input type="color" id="customGroundColorPicker" value="#000000"></div>
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_cursor">${t('misc_cursor')}</span><label class="toggle"><input type="checkbox" id="customCursorToggle"><span class="track"></span></label></div>
                        <div id="cursor-controls" style="display:none">
                            <div class="field-group"><label class="field-label" data-i18n="misc_cursor_style">${t('misc_cursor_style')}</label>
                            <select id="cursorStyle">
                                <option value="setinha_cursor" data-i18n="cursor_arrow">${t('cursor_arrow')}</option>
                                <option value="zero_two_1" data-i18n="cursor_zt1">${t('cursor_zt1')}</option>
                                <option value="zero_two_2" data-i18n="cursor_zt2">${t('cursor_zt2')}</option>
                            </select></div>
                        </div>
                        <div class="ui-divider"></div>
                        <div class="misc-section-title" data-i18n="misc_food">${t('misc_food')}</div>
                        <div class="field-group">
                            <label class="field-label" data-i18n="misc_food_style">${t('misc_food_style')}</label>
                            <select id="foodStyleSelect">
                                <option value="default">🔵 Default</option>
                                <option value="rainbow">🌈 Rainbow</option>
                                <option value="fire">🔥 Fire</option>
                                <option value="ice">❄️ Ice</option>
                                <option value="gold">🟡 Gold</option>
                                <option value="neon">💚 Neon</option>
                                <option value="purple">🟣 Purple</option>
                                <option value="red">🔴 Red</option>
                                <option value="white">⬜ White</option>
                                <option value="dark">⬛ Dark</option>
                            </select>
                        </div>
                        <div class="slider-row"><span class="slider-label" data-i18n="misc_food_size">${t('misc_food_size')}</span><span class="slider-val" id="foodSizeValue">1.0x</span></div>
                        <input type="range" class="rng" min="5" max="30" value="10" id="foodSizeSlider">
                        <div class="ctrl-row"><span class="ctrl-label" data-i18n="misc_food_glow">${t('misc_food_glow')}</span><label class="toggle"><input type="checkbox" id="foodGlowToggle" checked><span class="track"></span></label></div>
                    </div>

                    <!-- LEADERBOARD -->
                    <div class="ui-panel" id="panel-leaderboard">
                        <div class="lb-header-row">
                            <span style="font-size:10px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.7px;">🏆 Top Players</span>
                            <div style="display:flex;align-items:center;gap:5px;">
                                <span class="lb-count-badge" id="lb-count">0</span>
                                <span class="lb-timer-badge" id="lb-timer-badge">25s</span>
                                <button id="lb-copy-btn" title="Copiar ranking" style="padding:2px 7px;font-size:9px;font-weight:600;font-family:var(--font-ui);border-radius:5px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text2);cursor:pointer;display:inline-flex;align-items:center;gap:3px;">
                                    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                                    Copiar
                                </button>
                                <button id="lb-reload-btn" title="Atualizar agora" style="padding:2px 7px;font-size:9px;font-weight:600;font-family:var(--font-ui);border-radius:5px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text2);cursor:pointer;display:inline-flex;align-items:center;gap:3px;">
                                    <svg id="lb-reload-icon" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
                                    Reload
                                </button>
                            </div>
                        </div>
                        <div class="lb-table">
                            <div class="lb-thead"><span>#</span><span>Nome</span><span>Massa</span><span>ID</span></div>
                            <div id="lb-rows" class="lb-tbody"><div class="lb-empty">Aguardando servidor...</div></div>
                        </div>
                        <div class="lb-foot"><span id="lb-last-update">—</span><span class="lb-server-tag" id="lb-server-tag">—</span></div>
                    </div>

                </div>`;

                document.body.appendChild(ui);

                // ---- CSS ----
                const style = document.createElement('style');
                style.innerHTML = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
*{box-sizing:border-box;margin:0;padding:0}
:root{
    --font-ui: 'Syne', ui-sans-serif, system-ui, -apple-system, sans-serif;
    --font-mono: 'JetBrains Mono', ui-monospace, 'Cascadia Code', Consolas, monospace;
    --bg:#0c0e11;--bg2:#13151a;--bg3:#1a1d24;
    --border:rgba(255,255,255,0.07);--border2:rgba(255,255,255,0.12);
    --text:#dce4ed;--text2:rgba(170,185,200,0.6);--text3:rgba(140,155,175,0.35);
    --accent:#2563eb;--accent2:#38bdf8;
    --green:#22c55e;--red:#ef4444;--amber:#f59e0b;
    --radius:10px;
}
#customUI{
    position:fixed;right:18px;top:10%;
    width:340px;
    height:460px;
    background:rgba(10,12,15,0.82);
    backdrop-filter:blur(28px) saturate(1.6);
    -webkit-backdrop-filter:blur(28px) saturate(1.6);
    border-radius:var(--radius);
    border:1px solid var(--border2);
    box-shadow:0 0 0 0.5px rgba(255,255,255,0.04) inset, 0 24px 48px rgba(0,0,0,0.7);
    color:var(--text);
    font-family:var(--font-ui);
    font-size:12.5px;
    z-index:99999;
    display:flex;
    flex-direction:column;
    overflow:hidden;
    user-select:none;
}
/* ─── TITLEBAR ─── */
.ui-titlebar{
    height:36px;display:flex;align-items:center;justify-content:space-between;
    padding:0 12px;background:rgba(0,0,0,0.25);
    border-bottom:1px solid var(--border);
    cursor:move;flex-shrink:0;
}
.ui-titlebar-left{display:flex;align-items:center;gap:7px;}
.ui-logo-dot{width:7px;height:7px;border-radius:50%;background:var(--accent2);box-shadow:0 0 6px var(--accent2);}
.ui-app-name{font-size:13px;font-weight:700;color:#f0f6ff;letter-spacing:-.2px;}
.ui-ver{font-size:9px;font-family:var(--font-mono);color:var(--text3);background:rgba(255,255,255,0.04);border:1px solid var(--border);border-radius:20px;padding:1px 7px;}
.ui-titlebar-right{display:flex;align-items:center;gap:3px;}
.ui-ctrl-btn{width:22px;height:22px;border-radius:5px;display:flex;align-items:center;justify-content:center;background:transparent;border:none;color:var(--text3);cursor:pointer;transition:.15s;}
.ui-ctrl-btn:hover{background:rgba(255,255,255,0.08);color:var(--text);}
#ui-close:hover{background:rgba(239,68,68,0.18)!important;color:#f87171!important;}

/* ─── TABBAR ─── */
.ui-tabbar{
    display:flex;align-items:center;gap:1px;
    padding:6px 8px;
    border-bottom:1px solid var(--border);
    background:rgba(0,0,0,0.15);
    flex-shrink:0;
    overflow-x:auto;
    scrollbar-width:none;
}
.ui-tabbar::-webkit-scrollbar{display:none;}
.ui-tab{
    flex-shrink:0;
    width:28px;height:28px;
    display:flex;align-items:center;justify-content:center;
    border-radius:7px;
    border:1px solid transparent;
    background:transparent;
    color:var(--text3);
    cursor:pointer;
    transition:.15s;
    position:relative;
}
.ui-tab svg{width:14px;height:14px;}
.ui-tab:hover{background:rgba(255,255,255,0.06);color:var(--text2);}
.ui-tab.active{background:rgba(37,99,235,0.15);border-color:rgba(37,99,235,0.3);color:#93c5fd;}
.ui-tab::after{
    content:attr(title);
    position:absolute;bottom:-26px;left:50%;transform:translateX(-50%);
    background:rgba(0,0,0,0.85);color:#fff;font-size:9px;
    padding:2px 6px;border-radius:4px;white-space:nowrap;
    opacity:0;pointer-events:none;transition:.15s;z-index:9;
}
.ui-tab:hover::after{opacity:1;}

/* ─── BODY / PANELS ─── */
.ui-body{flex:1;overflow:hidden;position:relative;min-height:0;}
.ui-panel{
    position:absolute;inset:0;
    display:none;flex-direction:column;gap:0;
    overflow-y:auto;overflow-x:hidden;
    padding:10px 12px 14px;
    scrollbar-width:thin;
    scrollbar-color:rgba(255,255,255,0.08) transparent;
}
.ui-panel::-webkit-scrollbar{width:3px;}
.ui-panel::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.08);border-radius:2px;}
.ui-panel.active{display:flex;}

/* ─── COMMON ELEMENTS ─── */
.ui-divider{height:1px;background:var(--border);margin:8px 0;flex-shrink:0;}

.ctrl-row{display:flex;align-items:center;justify-content:space-between;padding:5px 0;}
.ctrl-label{font-size:12.5px;color:var(--text);}

.toggle{position:relative;width:34px;height:18px;flex-shrink:0;cursor:pointer;}
.toggle input{display:none;}
.track{position:absolute;inset:0;border-radius:999px;background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.1);transition:.2s;}
.track::before{content:'';position:absolute;width:12px;height:12px;top:2px;left:2px;background:rgba(255,255,255,0.45);border-radius:50%;transition:.2s;}
.toggle input:checked+.track{background:var(--accent);border-color:#3b82f6;}
.toggle input:checked+.track::before{transform:translateX(16px);background:#fff;}

.slider-row{display:flex;justify-content:space-between;align-items:center;margin-top:10px;margin-bottom:3px;}
.slider-label{font-size:11.5px;color:var(--text2);}
.slider-val{font-size:10px;font-weight:600;color:#93c5fd;font-family:var(--font-mono);background:rgba(37,99,235,0.12);padding:2px 7px;border-radius:4px;border:1px solid rgba(37,99,235,0.25);}

.rng{
    -webkit-appearance:none;appearance:none;
    width:100%;height:3px;
    background:rgba(255,255,255,0.1);border-radius:4px;outline:none;margin:4px 0 10px;
}
.rng::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:14px;height:14px;background:#fff;border-radius:50%;cursor:pointer;border:2px solid var(--accent);box-shadow:0 0 0 3px rgba(37,99,235,0.2);transition:.1s;}
.rng::-webkit-slider-thumb:hover{transform:scale(1.15);}
.rng::-moz-range-thumb{width:14px;height:14px;background:#fff;border-radius:50%;cursor:pointer;border:2px solid var(--accent);}

.field-group{margin:7px 0;}
.field-label{display:block;font-size:11px;color:var(--text2);margin-bottom:4px;}
input[type="text"],select{width:100%;padding:6px 9px;background:rgba(255,255,255,0.04);border:1px solid var(--border);border-radius:7px;color:var(--text);font-size:12px;font-family:var(--font-ui);outline:none;transition:.2s;}
input[type="text"]:focus,select:focus{border-color:rgba(37,99,235,0.4);background:rgba(37,99,235,0.05);}
input[type="color"]{width:100%;height:32px;padding:2px 6px;border:1px solid var(--border);border-radius:7px;background:rgba(255,255,255,0.04);cursor:pointer;}
select{appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.3)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 9px center;padding-right:26px;}
select option{background:#13151a;}

.full-btn{width:100%;margin-top:8px;padding:7px 10px;border-radius:7px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text);font-size:12px;font-weight:500;font-family:var(--font-ui);cursor:pointer;transition:.15s;}
.full-btn:hover{background:rgba(255,255,255,0.08);border-color:var(--border2);transform:translateY(-1px);}

.panel-info-box{background:rgba(37,99,235,0.07);border:1px solid rgba(37,99,235,0.18);border-radius:8px;padding:8px 10px;font-size:11.5px;color:#93c5fd;line-height:1.5;margin-bottom:10px;flex-shrink:0;}

/* ─── HOME ─── */
.home-user-card{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:9px;padding:9px 10px;margin-bottom:8px;}
.home-avatar{width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,0.12);overflow:hidden;flex-shrink:0;background:rgba(255,255,255,0.06);position:relative;}
.home-avatar img{width:100%;height:100%;object-fit:cover;}
.home-status-ring{position:absolute;bottom:1px;right:1px;width:9px;height:9px;border-radius:50%;background:var(--green);border:1.5px solid var(--bg);}
.home-user-info{flex:1;min-width:0;}
.home-username{font-size:14px;font-weight:700;color:#f0f6ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.home-user-meta{display:flex;align-items:center;gap:7px;margin-top:3px;}
.home-badge{display:inline-flex;align-items:center;gap:3px;background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.25);border-radius:20px;padding:1px 6px;font-size:9.5px;color:#4ade80;}
.home-dot{width:4px;height:4px;border-radius:50%;background:var(--green);box-shadow:0 0 5px var(--green);}
.home-accountid{font-size:9px;color:var(--text3);font-family:'JetBrains Mono',monospace;}
.home-session-row{font-size:9.5px;color:var(--text3);margin-top:2px;}
.home-info-row{display:flex;gap:5px;flex-wrap:wrap;}
.home-info-chip{flex:1;min-width:55px;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:7px;padding:5px 7px;text-align:center;}
.home-info-label{display:block;font-size:8px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:2px;}
.home-info-val{display:block;font-size:11.5px;font-weight:600;color:var(--text);font-family:'JetBrains Mono',monospace;}
.home-lang-row{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;}
.lang-btns{display:flex;gap:4px;flex-wrap:wrap;}
.lang-btn{display:flex;align-items:center;gap:4px;padding:4px 8px;border-radius:6px;border:1px solid var(--border);background:rgba(255,255,255,0.03);color:var(--text2);font-size:11.5px;font-family:'Syne',sans-serif;cursor:pointer;transition:.15s;}
.lang-btn:hover,.lang-btn.active{background:rgba(37,99,235,0.12);border-color:rgba(37,99,235,0.3);color:#93c5fd;}
.home-shortcuts{display:flex;flex-direction:column;gap:4px;}
.shortcut-row{display:flex;align-items:center;gap:8px;padding:5px 8px;background:rgba(255,255,255,0.02);border:1px solid var(--border);border-radius:6px;}
.shortcut-row kbd{font-family:'JetBrains Mono',monospace;font-size:9px;color:#f0f6ff;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);border-bottom-width:2px;border-radius:4px;padding:1px 6px;}
.shortcut-row span{font-size:11px;color:var(--text2);}

/* ─── ZOOM ─── */
.pib-row{display:flex;align-items:flex-start;gap:7px;margin-bottom:6px;}
.pib-row:last-child{margin-bottom:0;}
.pib-badge{font-size:8px;font-weight:700;padding:1px 6px;border-radius:3px;font-family:'JetBrains Mono',monospace;flex-shrink:0;margin-top:1px;}
.pib-v1{background:rgba(37,99,235,0.15);border:1px solid rgba(37,99,235,0.3);color:#93c5fd;}
.pib-v2{background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);color:#4ade80;}
.pib-text{font-size:11px;color:var(--text2);line-height:1.5;}

/* ─── SPEEDER ─── */
.spd-display{display:flex;align-items:baseline;justify-content:center;gap:4px;padding:16px 0 8px;}
.spd-num{font-size:52px;font-weight:800;color:#f0f6ff;letter-spacing:-2px;line-height:1;font-family:'Syne',sans-serif;}
.spd-unit{font-size:20px;font-weight:400;color:rgba(255,255,255,0.3);}
.spd-mode{font-size:11px;font-weight:600;color:var(--accent2);background:rgba(56,189,248,0.08);border:1px solid rgba(56,189,248,0.2);border-radius:20px;padding:2px 9px;font-family:'JetBrains Mono',monospace;margin-left:4px;}
.spd-badges-row{display:flex;justify-content:center;gap:6px;margin-bottom:4px;}
.spd-info-badge{font-size:10px;color:var(--text2);background:rgba(255,255,255,0.05);border:1px solid var(--border);border-radius:20px;padding:2px 9px;font-family:'JetBrains Mono',monospace;}
.spd-presets{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-bottom:6px;}
.preset-btn{padding:5px 0;border-radius:6px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text2);font-size:10.5px;font-family:'JetBrains Mono',monospace;cursor:pointer;transition:.15s;}
.preset-btn:hover{background:rgba(255,255,255,0.08);}
.preset-btn.active{background:rgba(37,99,235,0.15);border-color:rgba(37,99,235,0.35);color:#93c5fd;}

/* ─── AUTO GIRO ─── */
.ag-status-card{display:flex;align-items:center;gap:7px;padding:8px 10px;background:rgba(255,255,255,0.03);border:1px solid var(--border);border-radius:8px;font-size:12px;}
.ag-dot{width:7px;height:7px;border-radius:50%;background:var(--text3);transition:.3s;flex-shrink:0;}
.ag-dot.active{background:var(--green);box-shadow:0 0 6px var(--green);}
.ag-status-text{font-weight:600;color:var(--text3);}
.ag-status-text.active{color:#4ade80;}
.ag-dir-btns{display:flex;gap:6px;margin-top:4px;}
.ag-dir-btn{flex:1;padding:7px;border-radius:7px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text2);font-size:11.5px;font-weight:700;font-family:'Syne',sans-serif;cursor:pointer;transition:.15s;}
.ag-dir-btn:hover{transform:scale(1.02);}
.ag-cw.selected{background:rgba(34,197,94,0.18);border-color:rgba(34,197,94,0.4);color:#4ade80;}
.ag-ccw.selected{background:rgba(56,189,248,0.15);border-color:rgba(56,189,248,0.35);color:var(--accent2);}

/* ─── SERVER LIST ─── */
.sl-topbar{flex-shrink:0;margin-bottom:6px;}
.sl-row1{display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;}
.sl-count{font-size:10.5px;font-weight:600;color:var(--text2);font-family:'JetBrains Mono',monospace;}
.sl-forced-badge{font-size:9px;padding:2px 7px;border-radius:20px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.3);color:#fbbf24;font-family:'JetBrains Mono',monospace;}
.sl-icon-btn{width:24px;height:24px;border-radius:6px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text2);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:.15s;}
.sl-icon-btn:hover{background:rgba(255,255,255,0.08);}
.sl-icon-btn.spinning svg{animation:sl-spin .6s linear infinite;}
@keyframes sl-spin{to{transform:rotate(360deg)}}
.sl-status{font-size:9.5px;color:var(--text3);margin-bottom:5px;}
.sl-search-wrap{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,0.04);border:1px solid var(--border);border-radius:6px;padding:0 8px;height:26px;margin-bottom:5px;}
.sl-search{flex:1;background:none!important;border:none!important;outline:none!important;color:var(--text);font-size:10.5px;font-family:'Syne',sans-serif;padding:0!important;width:auto!important;}
.sl-search::placeholder{color:var(--text3);}
.sl-filters{display:flex;gap:3px;}
.sl-filter{padding:2px 8px;border-radius:5px;border:1px solid var(--border);background:rgba(255,255,255,0.03);color:var(--text3);font-size:9px;font-weight:600;font-family:'Syne',sans-serif;cursor:pointer;transition:.15s;}
.sl-filter.active{background:rgba(37,99,235,0.12);border-color:rgba(37,99,235,0.3);color:#93c5fd;}
.sl-thead{display:grid;grid-template-columns:1fr 65px 42px 46px;gap:2px;padding:4px 7px;background:rgba(255,255,255,0.04);border:1px solid var(--border);border-radius:5px 5px 0 0;font-size:8px;font-weight:700;color:var(--text3);text-transform:uppercase;}
.sl-tbody{border:1px solid var(--border);border-top:none;border-radius:0 0 5px 5px;max-height:180px;overflow-y:auto;background:rgba(0,0,0,0.12);}
.sl-tbody::-webkit-scrollbar{width:3px;}
.sl-tbody::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.08);border-radius:2px;}
.sl-row{display:grid;grid-template-columns:1fr 65px 42px 46px;gap:2px;padding:5px 7px;border-bottom:1px solid rgba(255,255,255,0.04);cursor:pointer;transition:background .1s;align-items:center;}
.sl-row:last-child{border-bottom:none;}
.sl-row:hover{background:rgba(255,255,255,0.05);}
.sl-row.sl-active{background:rgba(37,99,235,0.1)!important;border-left:2px solid var(--accent);}
.sl-row.sl-forced{background:rgba(245,158,11,0.08)!important;border-left:2px solid var(--amber);}
.sl-name-cell{display:flex;align-items:center;gap:4px;min-width:0;}
.sl-flag{font-size:11px;flex-shrink:0;}
.sl-name{font-size:10.5px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.sl-host{font-size:8px;color:var(--text3);font-family:'JetBrains Mono',monospace;}
.sl-region{font-size:9px;color:var(--text2);}
.sl-type-chip{font-size:8px;font-weight:600;padding:1px 4px;border-radius:3px;text-align:center;}
.sl-type-pc{background:rgba(37,99,235,0.12);color:#93c5fd;border:1px solid rgba(37,99,235,0.2);}
.sl-type-mb{background:rgba(34,197,94,0.08);color:#4ade80;border:1px solid rgba(34,197,94,0.2);}
.sl-ping-cell{display:flex;flex-direction:column;align-items:flex-end;gap:1px;}
.sl-ping-val{font-size:9px;font-weight:700;font-family:'JetBrains Mono',monospace;}
.sl-ping-good{color:var(--green);}.sl-ping-ok{color:var(--amber);}.sl-ping-bad{color:var(--red);}
.sl-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;gap:6px;text-align:center;font-size:10px;color:var(--text3);}
.sl-foot{display:flex;align-items:center;justify-content:space-between;margin-top:5px;font-size:9px;color:var(--text3);}
.sl-act-btn{padding:2px 8px;border-radius:5px;font-size:9px;font-weight:600;font-family:'Syne',sans-serif;cursor:pointer;border:1px solid;transition:.15s;}
.sl-reconnect{background:rgba(37,99,235,0.12);border-color:rgba(37,99,235,0.3);color:#93c5fd;}
.sl-clear{background:rgba(239,68,68,0.08);border-color:rgba(239,68,68,0.22);color:#f87171;}

/* ─── MISC ─── */
.misc-section-title{font-size:10px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.7px;margin:10px 0 5px;}


/* ─── LEADERBOARD ─── */
#panel-leaderboard{overflow:hidden!important;}
.lb-header-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;flex-shrink:0;}
.lb-count-badge,.lb-timer-badge{font-size:8px;font-weight:500;padding:2px 6px;border-radius:20px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);color:var(--text3);font-family:var(--font-mono);}
.lb-timer-badge{color:var(--accent2);border-color:rgba(56,189,248,0.2);background:rgba(56,189,248,0.08);}
.lb-timer-badge.refreshing{color:var(--green);border-color:rgba(34,197,94,0.3);background:rgba(34,197,94,0.1);}
.lb-table{background:rgba(0,0,0,0.2);border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,0.06);flex:1;display:flex;flex-direction:column;min-height:0;}
.lb-thead{display:grid;grid-template-columns:24px 1fr 50px 60px;gap:2px;padding:4px 8px;background:rgba(255,255,255,0.03);font-size:8px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;flex-shrink:0;}
.lb-tbody{flex:1;min-height:0;overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,0.08) transparent;}
.lb-tbody::-webkit-scrollbar{width:3px;}
.lb-tbody::-webkit-scrollbar-thumb{background:rgba(255,255,255,0.08);border-radius:2px;}
.lb-row{display:grid;grid-template-columns:24px 1fr 50px 60px;gap:2px;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,0.04);font-size:11px;transition:background .12s;align-items:center;}
.lb-row:last-child{border-bottom:none;}
.lb-row:hover{background:rgba(255,255,255,0.05);}
.lb-row.lb-me{background:rgba(34,197,94,0.08)!important;border-left:2px solid var(--green);}
.lb-empty{padding:20px;text-align:center;color:var(--text3);font-size:11px;}
.lb-foot{display:flex;justify-content:space-between;align-items:center;padding:5px 2px 0;font-size:9px;color:var(--text3);flex-shrink:0;}
.lb-server-tag{background:rgba(255,255,255,0.04);padding:2px 6px;border-radius:6px;border:1px solid var(--border);}
.lb-r1{color:var(--amber);font-weight:700;}.lb-r2{color:rgba(200,200,210,0.8);font-weight:700;}.lb-r3{color:#cd7c32;font-weight:700;}.lb-rn{color:var(--text3);}
.lb-fn{color:var(--text2);}.lb-fp{color:var(--green);}.lb-fm{color:var(--amber);}.lb-fd{color:#a855f7;}
.lb-mass{font-size:10px;color:var(--text2);text-align:right;font-family:var(--font-mono);}
.lb-id{font-size:9px;color:var(--text3);text-align:right;font-family:var(--font-mono);}
@keyframes lb-spin{to{transform:rotate(360deg)}}

/* ─── NOTIFICATION ─── */
.bsk-notif{position:fixed;right:14px;bottom:14px;background:rgba(10,12,15,0.92);backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,0.09);color:var(--text);padding:10px 14px;border-radius:9px;font-size:12.5px;font-family:var(--font-ui);box-shadow:0 8px 24px rgba(0,0,0,0.6);transform:translateY(6px);opacity:0;transition:all .2s;z-index:100000;min-width:160px;}
.bsk-notif.show{transform:none;opacity:1;}
.bsk-notif-title{font-weight:600;font-size:12.5px;color:#f0f6ff;margin-bottom:2px;}
.bsk-notif-body{font-size:11px;color:var(--text2);}

/* ─── NIGHT DIMMER ─── */
#nightDimmer{position:fixed;inset:0;background:rgba(0,0,0,0.45);pointer-events:none;z-index:99998;display:none;}
                `;
                document.head.appendChild(style);

                const dimmer = document.createElement('div'); dimmer.id = 'nightDimmer'; document.body.appendChild(dimmer);
                if (window.lucide) lucide.createIcons();

                // ---- DRAGGING ----
                let dragging = false, ox = 0, oy = 0;
                ui.querySelector('.ui-titlebar').addEventListener('mousedown', function (e) {
                    if (e.target.closest('.ui-ctrl-btn')) return;
                    dragging = true; ox = e.clientX - ui.offsetLeft; oy = e.clientY - ui.offsetTop; ui.style.transition = 'none';
                });
                document.addEventListener('mousemove', e => {
                    if (!dragging) return; e.preventDefault();
                    let nx = e.clientX - ox, ny = e.clientY - oy;
                    nx = Math.max(-ui.offsetWidth + 100, Math.min(window.innerWidth - 100, nx));
                    ny = Math.max(20, Math.min(window.innerHeight - 80, ny));
                    ui.style.left = nx + 'px'; ui.style.top = ny + 'px'; ui.style.right = 'auto';
                });
                document.addEventListener('mouseup', () => { if (dragging) { dragging = false; ui.style.transition = ''; } });

                document.getElementById('ui-close').onclick = () => showUI(false);
                document.getElementById('ui-min').onclick = () => showUI(false);

                // ---- TAB SWITCHING ----
                function switchTab(tabId) {
                    ui.querySelectorAll('.ui-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
                    ui.querySelectorAll('.ui-panel').forEach(p => p.classList.toggle('active', p.id === 'panel-' + tabId));
                    if (tabId === 'speeder') {
                        if (!window.X5SpeederInitialized) { X5Speeder.init(); window.X5SpeederInitialized = true; setupFPSMonitor(); }
                        updateSpdDisplay(X5Speeder.state.speed); updatePresetButtons(X5Speeder.state.speed);
                    }
                }
                ui.querySelectorAll('.ui-tab').forEach(btn => { btn.onclick = () => switchTab(btn.dataset.tab); });

                // ---- HELPERS ----
                function showUI(show) { ui.style.display = show ? 'flex' : 'none'; }
                function notify(title, msg) {
                    const el = document.createElement('div'); el.className = 'bsk-notif';
                    el.innerHTML = `<div class="bsk-notif-title">${title}</div><div class="bsk-notif-body">${msg}</div>`;
                    document.body.appendChild(el); setTimeout(() => el.classList.add('show'), 20);
                    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 250); }, 2500);
                }
                window._bsk_notify = notify;

                function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
                function updateScaleSafe(value) {
                    const v = clamp(Number(value) | 0, 300, 5000);
                    const mod = (typeof UNITY === 'function') ? UNITY() : null;
                    if (!mod || !window.index || window.index === 0) return false;
                    try { mod.HEAP32[window.index >> 2] = v; localStorage.setItem('maxZoom', String(v)); return true; } catch { return false; }
                }

                function updateSpdDisplay(speed) {
                    const disp = document.getElementById('speeder-display');
                    const mode = document.getElementById('spd-mode-badge');
                    const sv = document.getElementById('speeder-slider-value');
                    const sl = document.getElementById('speeder-slider');
                    if (disp) disp.textContent = speed.toFixed(1);
                    if (sv) sv.textContent = speed.toFixed(1) + 'x';
                    if (sl) sl.value = Math.round(speed * 10);
                    if (mode) {
                        let m, c;
                        if (speed < 1.05) { m = t('spd_normal'); c = 'rgba(56,189,248,0.15)'; }
                        else if (speed < 1.6) { m = t('spd_boost'); c = 'rgba(56,189,248,0.15)'; }
                        else if (speed < 2.5) { m = t('spd_turbo'); c = 'rgba(34,197,94,0.12)'; }
                        else if (speed < 3.5) { m = t('spd_ultra'); c = 'rgba(245,158,11,0.12)'; }
                        else { m = t('spd_max'); c = 'rgba(239,68,68,0.12)'; }
                        mode.textContent = m; mode.style.background = c;
                    }
                }
                window.updateGaugeVisual = updateSpdDisplay;

                function updatePresetButtons(spd) { document.querySelectorAll('.preset-btn').forEach(b => b.classList.toggle('active', Math.abs(parseFloat(b.dataset.speed) - spd) < 0.05)); }

                function setupFPSMonitor() {
                    let fc = 0, last = performance.now();
                    const el = document.getElementById('fps-counter'), hel = document.getElementById('home-fps');
                    if (!el && !hel) return;
                    function upd() { fc++; const now = performance.now(), elapsed = now - last; if (elapsed >= 500) { const fps = Math.round((fc * 1000) / elapsed); fc = 0; last = now; if (el) { el.textContent = fps + ' fps'; el.style.color = fps >= 100 ? '#22c55e' : fps >= 60 ? '#f59e0b' : '#ef4444'; } if (hel) hel.textContent = fps; } requestAnimationFrame(upd); }
                    requestAnimationFrame(upd);
                }

                function switchServer() {
                    const sel = document.getElementById('serverType');
                    const nv = sel.value === 'Normal' ? 'Mobile' : 'Normal'; sel.value = nv;
                    localStorage.setItem('server_type', nv); window.ismobile = nv === 'Mobile';
                    notify(t('notif_server'), nv === 'Normal' ? t('notif_pc') : t('notif_mobile'));
                    try { reconnect(); setTimeout(() => { if (wsinstances.master && wsinstances.master.readyState === WebSocket.CLOSED) location.reload(); }, 1000); } catch { }
                }

                // ---- ZOOM V2 ----
                const ZoomV2 = (() => {
                    let enabled = localStorage.getItem('zoomv2_enabled') === '1';
                    let current = 1.0, target = 1.0, smooth = localStorage.getItem('zoomv2_smooth') !== '0';
                    let sens = parseInt(localStorage.getItem('zoomv2_sens') || '3');
                    let minScale = parseFloat(localStorage.getItem('zoomv2_minscale') || '0.3');
                    let rafId = null;
                    const ZMIN = 1.0, ZMAX = 8.0;
                    function apply(z) { current = clamp(z, ZMIN, ZMAX); updateScaleSafe(Math.round(DEFAULT_SCALE_UI + (current - 1) / (ZMAX - 1) * (4500 - DEFAULT_SCALE_UI))); window.snakeSizeMultiplier = 1 - ((current - ZMIN) / (ZMAX - ZMIN)) * (1 - minScale); }
                    function loop() { if (!enabled) { rafId = null; return; } const d = target - current; if (Math.abs(d) > 0.005) { apply(current + d * 0.12); rafId = requestAnimationFrame(loop); } else { apply(target); rafId = null; } }
                    function setTarget(z) { target = clamp(z, ZMIN, ZMAX); if (!smooth) apply(target); else if (!rafId) loop(); }
                    return {
                        handleScroll(dy) { if (!enabled) return false; setTarget(target + 0.15 * sens * (dy > 0 ? 1 : -1)); return true; },
                        setEnabled(v) { enabled = v; localStorage.setItem('zoomv2_enabled', v ? '1' : '0'); if (!v) { window.snakeSizeMultiplier = 1.0; updateScaleSafe(DEFAULT_SCALE_UI); current = 1; target = 1; } },
                        setSensitivity(v) { sens = v; localStorage.setItem('zoomv2_sens', v); },
                        setMinScale(v) { minScale = v; localStorage.setItem('zoomv2_minscale', v); },
                        setSmooth(v) { smooth = v; localStorage.setItem('zoomv2_smooth', v ? '1' : '0'); },
                        isEnabled() { return enabled; }
                    };
                })();
                window.ZoomV2 = ZoomV2;

                // ---- SERVER LIST ----
                (function setupServerList() {
                    const DNAMES = { 'amsterdam': 'Amsterdam', 'frankfurt': 'Frankfurt', 'london': 'London', 'paris': 'Paris', 'stockholm': 'Stockholm', 'madrid': 'Madrid', 'moscow': 'Moscow', 'tel-aviv': 'Tel Aviv', 'bahrain': 'Bahrain', 'new-york': 'New York', 'toronto': 'Toronto', 'chicago': 'Chicago', 'los-angeles': 'Los Angeles', 'miami': 'Miami', 'sao-paulo': 'São Paulo', 'santiago': 'Santiago', 'delhi': 'Delhi', 'singapore': 'Singapore', 'tokyo': 'Tokyo', 'sydney': 'Sydney' };
                    let q = '', filter = 'all';
                    function pingClass(ms) { return ms < 80 ? 'sl-ping-good' : ms < 180 ? 'sl-ping-ok' : 'sl-ping-bad'; }
                    function render() {
                        const rowsEl = document.getElementById('sl2-rows'), countEl = document.getElementById('sl2-server-count'), statusEl = document.getElementById('sl2-scan-status'), fb = document.getElementById('sl2-forced-badge'), fi = document.getElementById('sl2-forced-info'), clrBtn = document.getElementById('sl2-clear-btn'), rcnBtn = document.getElementById('sl2-reconnect-btn');
                        if (!rowsEl) return;
                        let servers = Array.from(window._bsk_serverMap.values());
                        if (filter !== 'all') servers = servers.filter(s => s.type === filter);
                        if (q) { const ql = q.toLowerCase(); servers = servers.filter(s => s.name.includes(ql) || s.host.includes(ql) || s.region.toLowerCase().includes(ql) || (DNAMES[s.name] || '').toLowerCase().includes(ql)); }
                        servers.sort((a, b) => (a.ping || 9999) - (b.ping || 9999));
                        if (countEl) countEl.textContent = `${servers.length} ${t('sl_servers')}`;
                        if (statusEl) { if (!servers.length) statusEl.textContent = t('sl_waiting'); else if (window._bsk_scanActive) statusEl.textContent = `${t('sl_scanning')} (${servers.length})`; else { const b = servers[0]; statusEl.textContent = `${t('sl_best')} ${DNAMES[b.name] || b.name} ${b.flag} — ${b.ping}ms`; } }
                        const forced = window._bsk_forcedServer;
                        if (fb) fb.style.display = forced ? '' : 'none';
                        if (clrBtn) clrBtn.style.display = forced ? '' : 'none';
                        if (rcnBtn) rcnBtn.style.display = forced ? '' : 'none';
                        if (fi) { if (forced) { const fd = window._bsk_serverMap.get(forced.host); fi.innerHTML = `🎯 <b style="color:#fbbf24">${fd ? (DNAMES[fd.name] || fd.name) : forced.host}</b>`; } else fi.textContent = t('sl_none_forced'); }
                        if (!servers.length) { rowsEl.innerHTML = `<div class="sl-empty"><span>📡</span><span>${t('sl_no_servers')}</span></div>`; return; }
                        let activeHost = null; try { if (wsinstances.game) activeHost = wsinstances.game.url.split('/')[2].split(':')[0]; } catch { }
                        rowsEl.innerHTML = servers.map(s => {
                            const isActive = activeHost && s.host.includes(activeHost.split('.')[0]);
                            const isForced = forced && forced.host === s.host;
                            const dn = DNAMES[s.name] || s.name;
                            const tc = s.type === 'PC' ? 'sl-type-chip sl-type-pc' : 'sl-type-chip sl-type-mb';
                            const cls = isForced ? 'sl-row sl-forced' : isActive ? 'sl-row sl-active' : 'sl-row';
                            return `<div class="${cls}" data-host="${s.host}"><div class="sl-name-cell"><span class="sl-flag">${s.flag}</span><div style="min-width:0"><div class="sl-name">${dn}${isForced ? ' 🎯' : ''}</div><div class="sl-host">${s.host.split('.')[0]}</div></div></div><div class="sl-region">${s.region}</div><div class="${tc}">${s.type}</div><div class="sl-ping-cell"><span class="sl-ping-val ${pingClass(s.ping)}">${s.ping}ms</span></div></div>`;
                        }).join('');
                        rowsEl.querySelectorAll('.sl-row').forEach(row => {
                            row.onclick = () => {
                                const host = row.dataset.host; const sd = window._bsk_serverMap.get(host);
                                if (!sd) return;
                                if (forced && forced.host === host) { window._bsk_forcedServer = null; notify(t('sl_free_notif'), t('sl_free_msg')); }
                                else { window._bsk_forcedServer = { host, type: sd.type }; notify(t('sl_force_notif'), `${sd.flag} ${DNAMES[sd.name] || sd.name} (${sd.ping}ms)`); }
                                render();
                            };
                        });
                    }
                    window._bskRenderServerList = render;
                    document.addEventListener('input', e => { if (e.target?.id === 'sl2-search') { q = e.target.value.trim(); render(); } }, true);
                    document.addEventListener('click', e => { const b = e.target.closest('.sl-filter'); if (b) { filter = b.dataset.filter; document.querySelectorAll('.sl-filter').forEach(x => x.classList.toggle('active', x === b)); render(); } });
                    document.addEventListener('click', e => {
                        if (e.target?.id === 'sl2-reconnect-btn') { const f = window._bsk_forcedServer; if (!f) return; notify(t('sl_reconnecting'), ''); setTimeout(() => { try { reconnect(); } catch { } setTimeout(() => { try { location.reload(); } catch { } }, 800); }, 600); }
                        if (e.target?.id === 'sl2-clear-btn') { window._bsk_forcedServer = null; notify(t('sl_free_notif'), t('sl_free_msg')); render(); }
                        if (e.target?.id === 'sl2-refresh-btn' || e.target?.closest('#sl2-refresh-btn')) {
                            const btn = document.getElementById('sl2-refresh-btn'); if (!btn) return;
                            const known = Array.from(window._bsk_serverMap.values()); if (!known.length) { notify('', t('sl_waiting')); return; }
                            btn.classList.add('spinning'); window._bsk_scanActive = true; let pending = known.length;
                            known.forEach(s => { try { const t0 = performance.now(); const ws2 = new (window._bsk_RawWebSocket)(`wss://${s.host}:${s.port}/`); ws2.onopen = () => { const rtt = Math.round(performance.now() - t0); window._bsk_serverMap.set(s.host, { ...s, ping: rtt, lastSeen: Date.now() }); render(); ws2.close(); pending--; if (!pending) { window._bsk_scanActive = false; btn.classList.remove('spinning'); render(); } }; ws2.onerror = () => { pending--; if (!pending) { window._bsk_scanActive = false; btn.classList.remove('spinning'); render(); } }; } catch { pending--; } });
                            notify(t('sl_rescan'), `${t('sl_pinging').replace('%n', known.length)}`);
                        }
                    });
                    document.addEventListener('focusin', e => { if (e.target?.id === 'sl2-search') { const c = document.querySelector('canvas'); if (c) c.style.pointerEvents = 'none'; } }, true);
                    document.addEventListener('focusout', e => { if (e.target?.id === 'sl2-search') { const c = document.querySelector('canvas'); if (c) c.style.pointerEvents = ''; } }, true);
                    render(); setInterval(() => { const tab = document.getElementById('panel-server-list'); if (tab?.classList.contains('active')) render(); }, 5000);
                })();

                // ---- HOME UPDATE ----
                window.updateHomeTab = function () {
                    const ne = document.getElementById('home-nickname'), ie = document.getElementById('home-accountid');
                    if (ne) ne.textContent = userNickname || t('home_waiting');
                    if (ie) ie.textContent = userAccountId ? `ID: #${userAccountId}` : 'ID: —';
                };
                setTimeout(() => window.updateHomeTab(), 100);

                let uptimeStart = Date.now();
                setInterval(() => {
                    const uel = document.getElementById('home-uptime');
                    if (uel) { const e = Math.floor((Date.now() - uptimeStart) / 1000), h = Math.floor(e / 3600), m = Math.floor((e % 3600) / 60), s = e % 60; uel.textContent = h > 0 ? `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; }
                    const sel = document.getElementById('home-session-time');
                    if (sel && loginStartTime) { const sess = Math.floor((Date.now() - loginStartTime) / 60000); sel.textContent = `${t('home_session')}: ${sess} min`; }
                    const hz = document.getElementById('home-hz'); if (hz && window.__berskDetectedRate) hz.textContent = window.__berskDetectedRate;
                    const mr = document.getElementById('monitor-rate'); if (mr && window.__berskDetectedRate) mr.textContent = window.__berskDetectedRate + ' hz';
                }, 1000);

                // ---- LOAD SETTINGS ----
                let zoomEnabled = false, maxZoom = Number(localStorage.getItem('maxZoom')) || 600, fpsUnlockActive = false;
                try {
                    document.getElementById('serverType').value = localStorage.getItem('server_type') || 'Normal';
                    window.ismobile = document.getElementById('serverType').value === 'Mobile';
                    zoomEnabled = localStorage.getItem('zoom_enabled') === '1';
                    document.getElementById('zoomToggle').checked = zoomEnabled;
                    document.getElementById('zoomV2Toggle').checked = ZoomV2.isEnabled();
                    const sv = parseInt(localStorage.getItem('zoomv2_sens') || '3'); document.getElementById('zoomV2Sens').value = sv; document.getElementById('zoomV2SensValue').textContent = sv;
                    const sms = parseFloat(localStorage.getItem('zoomv2_minscale') || '0.3'); document.getElementById('zoomV2MinScale').value = Math.round(sms * 10); document.getElementById('zoomV2MinScaleValue').textContent = sms.toFixed(1) + 'x';
                    document.getElementById('zoomV2Smooth').checked = localStorage.getItem('zoomv2_smooth') !== '0';
                    document.getElementById('nightModeToggle').checked = localStorage.getItem('night_mode') === '1'; dimmer.style.display = document.getElementById('nightModeToggle').checked ? 'block' : 'none';
                    document.getElementById('unlockFpsToggle').checked = localStorage.getItem('unlock_fps') === '1';
                    customGroundEnabled = localStorage.getItem('customground_enabled') === '1'; document.getElementById('customGroundToggle').checked = customGroundEnabled;
                    const sc = localStorage.getItem('customground_color') || '#000000'; document.getElementById('customGroundColorPicker').value = sc; customGroundColorValue = hexToRgb(sc);
                    aimEnabled = localStorage.getItem('aim_enabled') === '1'; document.getElementById('aimToggle').checked = aimEnabled;
                    AIM_SMOOTH = parseInt(localStorage.getItem('aim_smooth') || '8'); document.getElementById('aimSmooth').value = AIM_SMOOTH; document.getElementById('aimSmoothValue').textContent = AIM_SMOOTH;
                    AIM_MAX_DISTANCE = parseInt(localStorage.getItem('aim_distance') || '1200'); document.getElementById('aimDistance').value = AIM_MAX_DISTANCE; document.getElementById('aimDistanceValue').textContent = AIM_MAX_DISTANCE;
                    AIM_INTERVAL = parseInt(localStorage.getItem('aim_speed') || '40'); document.getElementById('aimSpeed').value = AIM_INTERVAL; document.getElementById('aimSpeedValue').textContent = AIM_INTERVAL;
                    AIM_FORCE = parseInt(localStorage.getItem('aim_force') || '120'); document.getElementById('aimForce').value = AIM_FORCE; document.getElementById('aimForceValue').textContent = AIM_FORCE;
                    const pe = localStorage.getItem('predicts_enabled') === '1'; document.getElementById('predictsToggle').checked = pe;
                    const pw = parseInt(localStorage.getItem('predicts_width') || '3'); document.getElementById('predictsWidth').value = pw; document.getElementById('predictsWidthValue').textContent = pw;
                    const pa = parseFloat(localStorage.getItem('predicts_alpha') || '0.9'); document.getElementById('predictsAlpha').value = Math.round(pa * 100); document.getElementById('predictsAlphaValue').textContent = Math.round(pa * 100) + '%';
                    const pml = parseInt(localStorage.getItem('predicts_maxLength') || '1200'); document.getElementById('predictsMaxLength').value = pml; document.getElementById('predictsMaxLengthValue').textContent = pml;
                    const pc2 = localStorage.getItem('predicts_color') || '#38bdf8'; document.getElementById('predictsColorPicker').value = pc2;
                    document.getElementById('predictsGradientToggle').checked = localStorage.getItem('predicts_gradient') !== '0';
                    document.getElementById('predictsDashedToggle').checked = localStorage.getItem('predicts_dashed') === '1';
                    if (window.CustomCursor) { const cfg = window.CustomCursor.getConfig(); document.getElementById('customCursorToggle').checked = cfg.enabled; document.getElementById('cursor-controls').style.display = cfg.enabled ? 'block' : 'none'; document.getElementById('cursorStyle').value = cfg.style; }
                    if (window.MinimapSystem) { const mc = window.MinimapSystem.config; document.getElementById('minimapToggle').checked = mc.enabled; document.getElementById('minimapSize').value = mc.size; document.getElementById('minimapSizeValue').textContent = mc.size + 'px'; document.getElementById('minimapOpacity').value = Math.round(mc.opacity * 100); document.getElementById('minimapOpacityValue').textContent = Math.round(mc.opacity * 100) + '%'; document.getElementById('minimapZoom').value = Math.round(mc.zoom * 10); document.getElementById('minimapZoomValue').textContent = mc.zoom.toFixed(1) + 'x'; document.getElementById('minimapNames').checked = mc.showNames; }
                    document.getElementById('autogiroToggle').checked = AutoGiroSystem.config.enabled;
                    document.getElementById('autogiroFovToggle').checked = AutoGiroSystem.config.showFOV;
                    document.getElementById('autogiroRadius').value = AutoGiroSystem.config.radius; document.getElementById('autogiroRadiusValue').textContent = AutoGiroSystem.config.radius + 'px';
                    document.getElementById('autogiroSpeed').value = Math.round(AutoGiroSystem.config.speed * 1000); document.getElementById('autogiroSpeedValue').textContent = Math.round(AutoGiroSystem.config.speed * 1000);
                    document.getElementById('autogiroKeybind').value = AutoGiroSystem.config.keybind.toUpperCase();
                    const agActive = AutoGiroSystem.isActive();
                    document.getElementById('autogiroStatus').textContent = agActive ? t('ag_active') : t('ag_inactive');
                    document.getElementById('autogiroStatus').className = 'ag-status-text' + (agActive ? ' active' : '');
                    document.getElementById('ag-dot').className = 'ag-dot' + (agActive ? ' active' : '');
                    const isCw = AutoGiroSystem.config.clockwise;
                    document.getElementById('autogiroCw').className = 'ag-dir-btn ag-cw' + (isCw ? ' selected' : '');
                    document.getElementById('autogiroCcw').className = 'ag-dir-btn ag-ccw' + (!isCw ? ' selected' : '');
                    if (document.getElementById('unlockFpsToggle').checked) applyFPSUnlock(true);
                } catch (e) { }

                function applyFPSUnlock(en) {
                    fpsUnlockActive = en;
                    if (en) { const s = document.createElement('script'); s.setAttribute('data-berserk-fps', 'true'); s.textContent = `(function(){if(window.__berskFpsUnlocked)return;window.__berskFpsUnlocked=true;const r=window.__berskDetectedRate||165;try{Object.defineProperty(window,'screenAnimationFrameRate',{get:()=>r,set:()=>{},configurable:true});}catch(e){}const c=document.getElementById('canvas');if(c)c.style.willChange='transform';try{const m=window.UnityBridge?.unityInstance?.Module;if(m&&m._emscripten_set_main_loop_timing){m._emscripten_set_main_loop_timing(0,0);}}catch(e){}setInterval(()=>{try{const m=window.UnityBridge?.unityInstance?.Module;if(m&&m._emscripten_set_main_loop_timing)m._emscripten_set_main_loop_timing(0,0);}catch(e){}},5000);})();`; document.documentElement.appendChild(s); }
                    else { const old = document.querySelector('script[data-berserk-fps]'); if (old) old.remove(); }
                    notify(t('notif_fps'), en ? t('notif_activated') : t('notif_deactivated'));
                    localStorage.setItem('unlock_fps', en ? '1' : '0');
                }

                // ---- I18N: Language switcher in HOME ----
                document.getElementById('lang-select').addEventListener('change', e => {
                    setLang(e.target.value);
                    applyI18n();
                    notify(t('lang_label'), LANGUAGES[currentLang].name);
                });

                function applyI18n() {
                    // Update all data-i18n elements
                    document.querySelectorAll('[data-i18n]').forEach(el => {
                        const key = el.getAttribute('data-i18n');
                        if (key) el.textContent = t(key);
                    });
                    // Update tab titles
                    TABS.forEach(tab => {
                        const btn = ui.querySelector(`[data-tab="${tab.id}"]`);
                        if (btn) btn.title = t(tab.labelKey);
                    });
                    // Update placeholders/options
                    const ks = document.getElementById('sl2-search'); if (ks) ks.placeholder = t('sl_search');
                    const sn = document.getElementById('serverType'); if (sn) { sn.options[0].textContent = t('server_normal'); sn.options[1].textContent = t('server_mobile'); }
                    // Update speeder display mode
                    updateSpdDisplay(X5Speeder.state.speed);
                    // Home tab waiting text
                    window.updateHomeTab();
                }

                // ---- EVENT LISTENERS ----
                document.getElementById('serverType').addEventListener('change', e => { localStorage.setItem('server_type', e.target.value); window.ismobile = e.target.value === 'Mobile'; notify(t('notif_server'), e.target.value === 'Normal' ? t('notif_pc') : t('notif_mobile')); try { reconnect(); } catch { } });
                document.getElementById('zoomToggle').addEventListener('change', e => { zoomEnabled = e.target.checked; localStorage.setItem('zoom_enabled', zoomEnabled ? '1' : '0'); if (zoomEnabled && ZoomV2.isEnabled()) { ZoomV2.setEnabled(false); document.getElementById('zoomV2Toggle').checked = false; notify(t('notif_zoom_v1'), t('notif_v1_activated')); } else notify(t('notif_zoom_v1'), zoomEnabled ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('zoomV2Toggle').addEventListener('change', e => { ZoomV2.setEnabled(e.target.checked); if (e.target.checked && zoomEnabled) { zoomEnabled = false; document.getElementById('zoomToggle').checked = false; localStorage.setItem('zoom_enabled', '0'); notify(t('notif_zoom_v2'), t('notif_v2_activated')); } else notify(t('notif_zoom_v2'), e.target.checked ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('zoomV2Sens').addEventListener('input', e => { const v = parseInt(e.target.value); document.getElementById('zoomV2SensValue').textContent = v; ZoomV2.setSensitivity(v); });
                document.getElementById('zoomV2MinScale').addEventListener('input', e => { const v = parseInt(e.target.value) / 10; document.getElementById('zoomV2MinScaleValue').textContent = v.toFixed(1) + 'x'; ZoomV2.setMinScale(v); });
                document.getElementById('zoomV2Smooth').addEventListener('change', e => ZoomV2.setSmooth(e.target.checked));
                document.getElementById('nightModeToggle').addEventListener('change', e => { localStorage.setItem('night_mode', e.target.checked ? '1' : '0'); dimmer.style.display = e.target.checked ? 'block' : 'none'; notify(t('notif_night'), e.target.checked ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('unlockFpsToggle').addEventListener('change', e => applyFPSUnlock(e.target.checked));
                document.getElementById('customGroundToggle').addEventListener('change', e => { customGroundEnabled = e.target.checked; localStorage.setItem('customground_enabled', customGroundEnabled ? '1' : '0'); notify(t('notif_ground'), customGroundEnabled ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('customGroundColorPicker').addEventListener('input', e => { customGroundColorValue = hexToRgb(e.target.value); localStorage.setItem('customground_color', e.target.value); });
                // Food Changer
                (() => {
                    const sel = document.getElementById('foodStyleSelect');
                    const sizeSlider = document.getElementById('foodSizeSlider');
                    const sizeVal = document.getElementById('foodSizeValue');
                    const glowToggle = document.getElementById('foodGlowToggle');

                    if (sel) {
                        sel.value = window._bskFoodStyle || 'default';
                        sel.addEventListener('change', e => {
                            window._bskFoodStyle = e.target.value;
                            localStorage.setItem('food_style', e.target.value);
                            notify(t('misc_food'), sel.options[sel.selectedIndex].text.replace(/^.\s/, ''));
                        });
                    }
                    if (sizeSlider && sizeVal) {
                        const savedSize = parseFloat(localStorage.getItem('food_size') || '1.0');
                        sizeSlider.value = Math.round(savedSize * 10);
                        sizeVal.textContent = savedSize.toFixed(1) + 'x';
                        sizeSlider.addEventListener('input', e => {
                            const v = parseInt(e.target.value) / 10;
                            window._bskFoodSize = v;
                            sizeVal.textContent = v.toFixed(1) + 'x';
                            localStorage.setItem('food_size', v);
                        });
                    }
                    if (glowToggle) {
                        glowToggle.checked = window._bskFoodGlow;
                        glowToggle.addEventListener('change', e => {
                            window._bskFoodGlow = e.target.checked;
                            localStorage.setItem('food_glow', e.target.checked ? '1' : '0');
                            notify(t('misc_food'), t('misc_food_glow') + ': ' + (e.target.checked ? t('notif_activated') : t('notif_deactivated')));
                        });
                    }
                })();
                document.getElementById('aimToggle').addEventListener('change', e => { aimEnabled = e.target.checked; localStorage.setItem('aim_enabled', aimEnabled ? '1' : '0'); notify(t('notif_aim'), aimEnabled ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('aimSmooth').addEventListener('input', e => { AIM_SMOOTH = parseInt(e.target.value); document.getElementById('aimSmoothValue').textContent = AIM_SMOOTH; localStorage.setItem('aim_smooth', AIM_SMOOTH); });
                document.getElementById('aimDistance').addEventListener('input', e => { AIM_MAX_DISTANCE = parseInt(e.target.value); document.getElementById('aimDistanceValue').textContent = AIM_MAX_DISTANCE; localStorage.setItem('aim_distance', AIM_MAX_DISTANCE); });
                document.getElementById('aimSpeed').addEventListener('input', e => { AIM_INTERVAL = parseInt(e.target.value); document.getElementById('aimSpeedValue').textContent = AIM_INTERVAL; localStorage.setItem('aim_speed', AIM_INTERVAL); });
                document.getElementById('aimForce').addEventListener('input', e => { AIM_FORCE = parseInt(e.target.value); document.getElementById('aimForceValue').textContent = AIM_FORCE; localStorage.setItem('aim_force', AIM_FORCE); });
                document.getElementById('predictsToggle').addEventListener('change', e => { if (window.PredictsSystem) window.PredictsSystem.setEnabled(e.target.checked); notify(t('notif_predicts'), e.target.checked ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('predictsWidth').addEventListener('input', e => { const v = parseInt(e.target.value); document.getElementById('predictsWidthValue').textContent = v; if (window.PredictsSystem) window.PredictsSystem.setLineWidth(v); });
                document.getElementById('predictsAlpha').addEventListener('input', e => { const a = parseInt(e.target.value) / 100; document.getElementById('predictsAlphaValue').textContent = e.target.value + '%'; if (window.PredictsSystem) window.PredictsSystem.setAlpha(a); });
                document.getElementById('predictsMaxLength').addEventListener('input', e => { const ml = parseInt(e.target.value); document.getElementById('predictsMaxLengthValue').textContent = ml; if (window.PredictsSystem) window.PredictsSystem.setMaxLength(ml); });
                document.getElementById('predictsColorPicker').addEventListener('input', e => { if (window.PredictsSystem) window.PredictsSystem.setColor(e.target.value); });
                document.getElementById('predictsGradientToggle').addEventListener('change', e => { if (window.PredictsSystem) window.PredictsSystem.setUseGradient(e.target.checked); });
                document.getElementById('predictsDashedToggle').addEventListener('change', e => { if (window.PredictsSystem) window.PredictsSystem.setDashed(e.target.checked); });
                document.getElementById('predictsResetOrigin').addEventListener('click', () => { if (window.PredictsSystem) window.PredictsSystem.resetOrigin(); notify(t('notif_predicts'), t('pred_origin_reset')); });
                document.getElementById('customCursorToggle').addEventListener('change', e => { document.getElementById('cursor-controls').style.display = e.target.checked ? 'block' : 'none'; if (window.CustomCursor) window.CustomCursor.setEnabled(e.target.checked); notify(t('notif_cursor'), e.target.checked ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('cursorStyle').addEventListener('change', e => { if (window.CustomCursor) window.CustomCursor.setStyle(e.target.value); });
                document.getElementById('minimapToggle').addEventListener('change', e => { if (window.MinimapSystem) window.MinimapSystem.setEnabled(e.target.checked); notify(t('notif_minimap'), e.target.checked ? t('notif_activated') : t('notif_deactivated')); });
                document.getElementById('minimapSize').addEventListener('input', e => { const v = parseInt(e.target.value); document.getElementById('minimapSizeValue').textContent = v + 'px'; if (window.MinimapSystem) window.MinimapSystem.setSize(v); });
                document.getElementById('minimapOpacity').addEventListener('input', e => { const v = parseInt(e.target.value) / 100; document.getElementById('minimapOpacityValue').textContent = e.target.value + '%'; if (window.MinimapSystem) window.MinimapSystem.setOpacity(v); });
                document.getElementById('minimapZoom').addEventListener('input', e => { const v = parseInt(e.target.value) / 10; document.getElementById('minimapZoomValue').textContent = v.toFixed(1) + 'x'; if (window.MinimapSystem) window.MinimapSystem.setZoom(v); });
                document.getElementById('minimapNames').addEventListener('change', e => { if (window.MinimapSystem) window.MinimapSystem.setShowNames(e.target.checked); });
                document.getElementById('autogiroToggle').addEventListener('change', () => {
                    const active = AutoGiroSystem.toggle();
                    document.getElementById('autogiroStatus').textContent = active ? t('ag_active') : t('ag_inactive');
                    document.getElementById('autogiroStatus').className = 'ag-status-text' + (active ? ' active' : '');
                    document.getElementById('ag-dot').className = 'ag-dot' + (active ? ' active' : '');
                    notify(t('notif_giro'), active ? t('notif_activated') : t('notif_deactivated'));
                });
                document.getElementById('autogiroFovToggle').addEventListener('change', e => AutoGiroSystem.setShowFOV(e.target.checked));
                document.getElementById('autogiroRadius').addEventListener('input', e => { const v = parseInt(e.target.value); document.getElementById('autogiroRadiusValue').textContent = v + 'px'; AutoGiroSystem.setRadius(v); });
                document.getElementById('autogiroSpeed').addEventListener('input', e => { const v = parseInt(e.target.value); document.getElementById('autogiroSpeedValue').textContent = v; AutoGiroSystem.setSpeed(v); });
                document.getElementById('autogiroCw').addEventListener('click', () => {
                    AutoGiroSystem.setDirection(true);
                    document.getElementById('autogiroCw').className = 'ag-dir-btn ag-cw selected';
                    document.getElementById('autogiroCcw').className = 'ag-dir-btn ag-ccw';
                });
                document.getElementById('autogiroCcw').addEventListener('click', () => {
                    AutoGiroSystem.setDirection(false);
                    document.getElementById('autogiroCcw').className = 'ag-dir-btn ag-ccw selected';
                    document.getElementById('autogiroCw').className = 'ag-dir-btn ag-cw';
                });
                document.getElementById('autogiroKeybind').addEventListener('keydown', e => { e.preventDefault(); const k = (e.key || '').toLowerCase(); if (!k || k.length > 1) return; document.getElementById('autogiroKeybind').value = k.toUpperCase(); AutoGiroSystem.setKeybind(k); notify(t('notif_keybind'), `Auto Giro: ${k.toUpperCase()}`); });

                // Speeder
                document.getElementById('speeder-slider').addEventListener('input', e => { const s = parseInt(e.target.value) / 10; X5Speeder.updateSpeed(s); updateSpdDisplay(s); updatePresetButtons(s); });
                document.querySelectorAll('.preset-btn').forEach(btn => { btn.addEventListener('click', () => { const s = parseFloat(btn.dataset.speed); X5Speeder.updateSpeed(s); updateSpdDisplay(s); updatePresetButtons(s); notify(t('notif_speeder'), s.toFixed(1) + 'x'); }); });
                document.getElementById('speeder-reset').addEventListener('click', () => { X5Speeder.resetSpeed(); updateSpdDisplay(1.0); updatePresetButtons(1.0); notify(t('notif_speeder'), t('notif_reset')); });

                // Leaderboard
                function formatMass(mass) { if (mass >= 1000000) return (mass / 1000000).toFixed(1) + 'M'; if (mass >= 1000) return (mass / 1000).toFixed(1) + 'k'; return String(mass); }
                function getFlagCls(flags) { if (flags === 4 || flags === 5) return 'lb-fd'; if (flags === 2) return 'lb-fm'; if (flags === 1) return 'lb-fp'; return 'lb-fn'; }
                window.updateLeaderboardTab = function (players) {
                    if (!players || players.length === 0) return;
                    const rowsEl = document.getElementById('lb-rows'), countEl = document.getElementById('lb-count'), updateEl = document.getElementById('lb-last-update'), serverEl = document.getElementById('lb-server-tag');
                    if (!rowsEl) return;
                    if (countEl) countEl.textContent = players.length;
                    if (updateEl) updateEl.textContent = new Date().toLocaleTimeString('pt-BR');
                    if (serverEl) serverEl.textContent = serverinfo || '—';
                    rowsEl.innerHTML = '';
                    players.slice(0, 20).forEach(p => {
                        const isMe = p.flags === 1;
                        const rankTxt = p.place <= 3 ? ['🥇', '🥈', '🥉'][p.place - 1] : `#${p.place}`;
                        const rankCls = p.place <= 3 ? `lb-r${p.place}` : 'lb-rn';
                        const row = document.createElement('div');
                        row.className = `lb-row${isMe ? ' lb-me' : ''}`;
                        row.innerHTML = `<span class="${rankCls}" style="font-size:11px;text-align:center">${rankTxt}</span><span class="${getFlagCls(p.flags)}" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${p.name || '—'}</span><span class="lb-mass">${formatMass(p.mass)}</span><span class="lb-id">${p.accountId > 0 ? '#' + p.accountId : '—'}</span>`;
                        rowsEl.appendChild(row);
                    });
                };
                let _lbDataForCopy = [];
                const _origUpdateLB = window.updateLeaderboardTab;
                window.updateLeaderboardTab = function (players) { _lbDataForCopy = players || []; _origUpdateLB(players); };
                document.getElementById('lb-copy-btn').onclick = () => {
                    if (!_lbDataForCopy.length) { notify('Top Players', 'Sem dados ainda'); return; }
                    const lines = _lbDataForCopy.slice(0, 20).map(p => {
                        const rank = p.place <= 3 ? ['🥇', '🥈', '🥉'][p.place - 1] : `#${p.place}`;
                        const mass = formatMass(p.mass);
                        const id = p.accountId > 0 ? ` [#${p.accountId}]` : '';
                        return `${rank} ${p.name || '?'} — ${mass}${id}`;
                    });
                    const text = (serverinfo ? `Servidor: ${serverinfo}\n` : '') + 'Top Players — ' + new Date().toLocaleTimeString('pt-BR') + '\n' + '─'.repeat(36) + '\n' + lines.join('\n');
                    navigator.clipboard.writeText(text).then(() => notify('Copiado!', `${lines.length} jogadores`)).catch(() => { const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); notify('Copiado!', `${lines.length} jogadores`); });
                };
                document.getElementById('lb-reload-btn').onclick = () => {
                    if (!window.topplayers || !window.topplayers.length) { notify('Top Players', 'Sem dados do servidor ainda'); return; }
                    window._lbLastUpdate = 0;
                    if (window.updateLeaderboardTab) updateLeaderboardTab(window.topplayers);
                    window._lbLastUpdate = Date.now();
                    if (window._lbCountdownInterval) clearInterval(window._lbCountdownInterval);
                    let _lbRemaining = 25;
                    const badge = document.getElementById('lb-timer-badge');
                    if (badge) { badge.classList.add('refreshing'); badge.textContent = '✓ agora'; setTimeout(() => badge.classList.remove('refreshing'), 1500); }
                    window._lbCountdownInterval = setInterval(() => {
                        _lbRemaining--;
                        const b = document.getElementById('lb-timer-badge');
                        if (b) b.textContent = _lbRemaining + 's';
                        if (_lbRemaining <= 0) clearInterval(window._lbCountdownInterval);
                    }, 1000);
                    const icon = document.getElementById('lb-reload-icon');
                    if (icon) { icon.style.animation = 'lb-spin .5s linear'; setTimeout(() => icon.style.animation = '', 500); }
                    notify('Top Players', 'Atualizado!');
                };

                // Scroll zoom
                window.addEventListener('wheel', e => {
                    if (e.target?.closest?.('#customUI')) return;
                    if (ZoomV2.isEnabled()) { e.preventDefault(); ZoomV2.handleScroll(e.deltaY); return; }
                    if (!zoomEnabled) return;
                    e.preventDefault(); maxZoom = clamp(maxZoom + (e.deltaY > 0 ? 125 : -125), 300, 5000); updateScaleSafe(maxZoom);
                }, { passive: false });

                // Keyboard
                document.addEventListener('keydown', e => {
                    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;
                    if (e.key === 'Tab') { e.preventDefault(); showUI(ui.style.display === 'none'); return; }
                    if (e.key?.toLowerCase() === 's') { e.preventDefault(); switchServer(); return; }
                    if (e.key?.toLowerCase() === 'p') {
                        e.preventDefault();
                        if (window.PredictsSystem) { const ne = !window.PredictsSystem.config.enabled; window.PredictsSystem.setEnabled(ne); document.getElementById('predictsToggle').checked = ne; notify(t('notif_predicts'), ne ? t('notif_activated') : t('notif_deactivated')); }
                        return;
                    }
                    const agKey = AutoGiroSystem.config.keybind.toLowerCase();
                    if (e.key?.toLowerCase() === agKey) {
                        e.preventDefault();
                        const active = AutoGiroSystem.toggle();
                        document.getElementById('autogiroToggle').checked = active;
                        document.getElementById('autogiroStatus').textContent = active ? t('ag_active') : t('ag_inactive');
                        document.getElementById('autogiroStatus').className = 'ag-status-text' + (active ? ' active' : '');
                        document.getElementById('ag-dot').className = 'ag-dot' + (active ? ' active' : '');
                        notify(t('notif_giro'), active ? t('notif_activated') : t('notif_deactivated'));
                    }
                });

                window.LBS_UI = { updateScaleSafe, showUI: () => showUI(true), hideUI: () => showUI(false), switchServer };
            })();
        })();

        AutoGiroSystem.init();
        window.wsinstances = wsinstances;
    }

    document.readyState === 'loading'
        ? document.addEventListener('DOMContentLoaded', init)
        : init();
})();