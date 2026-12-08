# PLOS — Personal Learning OS (Struktur Modular Native)

Proyek ini adalah hasil pemecahan file tunggal `PLOS-updated (2).html` menjadi struktur folder **HTML5 + CSS3 + Vanilla JavaScript** tanpa bundler, framework, atau build step, dengan bagian HTML dipisah per komponen dan per halaman/menu.

## Struktur Folder

```text
tes/
├── index.html                  # Shell HTML utama (~80 baris): mount slot [data-include], CSS, dan script
├── README.md                   # Dokumentasi struktur proyek
├── PLOS-updated (2).html       # File asli (tetap disimpan utuh sebagai backup)
├── docs/
│   └── PRD.md                  # Product Requirements Document (PRD) lengkap proyek PLOS
├── css/
│   ├── base.css                # Reset, variabel :root, layout utama, sidebar, topbar, area konten
│   ├── components.css          # Komponen reusable: card, tombol, badge, progress bar, modal, toast
│   ├── pages.css               # Styling khusus tiap halaman (Dashboard sampai Settings)
│   └── theme.css               # Aturan responsive (@media), dark mode (html.dark), toggle animasi
├── html/
│   ├── components/
│   │   ├── modals.html         # Seluruh dialog modal aplikasi
│   │   ├── login.html          # Halaman login (#loginScreen)
│   │   ├── sidebar.html        # Navigasi samping (#sidebar)
│   │   └── topbar.html         # Header atas, global search, sync & XP chip
│   └── pages/
│       ├── dashboard.html      # Menu Dashboard (#page-dashboard)
│       ├── knowledge.html      # Menu Knowledge Base (#page-knowledge)
│       ├── tasks.html          # Menu Task Management (#page-tasks)
│       ├── roadmap.html        # Menu Roadmap Learning (#page-roadmap)
│       ├── goals.html          # Menu Goals (#page-goals)
│       ├── vocabulary.html     # Menu Vocabulary (#page-vocabulary)
│       ├── games.html          # Menu Language Games (#page-games)
│       ├── grammar.html        # Menu Grammar Practice (#page-grammar)
│       ├── studycases.html     # Menu Study Cases (#page-studycases)
│       ├── projects.html       # Menu Mini Projects (#page-projects)
│       ├── portfolio.html      # Menu Portfolio (#page-portfolio)
│       ├── resources.html      # Menu Resources (#page-resources)
│       ├── analytics.html      # Menu Analytics (#page-analytics)
│       ├── achievements.html   # Menu Achievements (#page-achievements)
│       ├── settings.html       # Menu Settings (#page-settings)
│       └── secondbrain.html    # Menu Second Brain (#page-secondbrain)
└── js/
    ├── config/
    │   └── firebase.js         # Konfigurasi Firebase & inisialisasi Firestore / Auth
    ├── core/
    │   ├── state.js            # Data awal, state global, activity log, dan state Second Brain
    │   ├── utils.js            # Utilitas UI (tema, profil, toast, modal, XP, navigasi) & pencarian global
    │   ├── sync.js             # Sinkronisasi real-time cloud dengan Firebase Firestore
    │   ├── auth.js             # Login, logout, setup akun seed, initAuth(), dan bootApp()
    │   └── loader.js           # Loader fetch() native untuk merakit semua html/components & html/pages
    └── modules/
        ├── dashboard.js        # Logika Dashboard
        ├── knowledge.js        # Logika Knowledge Base & ekspor PDF/Word/Excel
        ├── tasks.js            # Logika Task Management (Kanban)
        ├── roadmap.js          # Logika Roadmap Learning
        ├── goals.js            # Logika Goals & milestone
        ├── vocabulary.js       # Logika Vocabulary Manager
        ├── games.js            # Logika Language Games
        ├── grammar.js          # Logika Grammar Practice
        ├── studycases.js       # Logika Study Case Generator
        ├── projects.js         # Logika Mini Projects
        ├── portfolio.js        # Logika Portfolio
        ├── resources.js        # Logika Resource Manager
        ├── analytics.js        # Logika Analytics
        ├── achievements.js     # Logika Achievements
        └── secondbrain.js      # Logika Second Brain (Journal, Timer, Semester, Karir, dll.)
```

## Urutan Pemanggilan Script (`index.html`)

Semua script dimuat dengan `<script src="...">` klasik (bukan ES module) agar seluruh event handler inline (`onclick`, `oninput`, `onchange`) tetap berfungsi:

1. Library CDN eksternal (`jsPDF`, `SheetJS/xlsx`, `Firebase compat`)
2. `js/config/firebase.js` — menyiapkan `db`, `auth`, dan konfigurasi Firebase
3. `js/core/state.js` & `js/core/utils.js` — menyiapkan state global, navigasi, toast, delegated modal handler, dan pencarian
4. `js/modules/*.js` — seluruh modul fitur halaman
5. `js/core/sync.js` — sinkronisasi state dengan Firestore
6. `js/core/auth.js` — mendefinisikan `initAuth()` dan `bootApp()`
7. `js/core/loader.js` — dimuat **paling akhir** untuk mengambil semua file di `html/components/` & `html/pages/` via `fetch()`, menempelkannya ke DOM, baru menjalankan `initAuth()` agar tidak ada race condition

## Cara Menjalankan

Karena potongan HTML di folder `html/` dimuat menggunakan `fetch()` native, browser memblokir `fetch()` jika file dibuka langsung lewat protokol `file://`. Jalankan aplikasi melalui web server Laragon:

- **Via Laragon**: nyalakan Apache/Nginx di Laragon lalu buka `http://localhost/tes/` (atau virtual host yang kamu atur di Laragon).
