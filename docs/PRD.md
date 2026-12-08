# Product Requirements Document (PRD)
# PLOS — Personal Learning OS

---

## 1. Informasi Dokumen

| Atribut | Detail |
| :--- | :--- |
| **Nama Produk** | PLOS — Personal Learning OS (Personal Learning Organizer System) |
| **Versi Dokumen** | 1.0 |
| **Versi Produk** | v1.0 (Arsitektur Modular Native) |
| **Tanggal** | 8 Desember 2026 |
| **Status** | Baseline / Implemented (v1.0) + Backlog Perbaikan (v1.1 – v2.0) |
| **Platform** | Web Application (Browser Desktop & Mobile Responsive) |
| **Lingkungan Runtime** | Web Server Lokal / Hosting Statis (Laragon Apache/Nginx, tidak mendukung `file://` karena pemuatan partial via `fetch()`) |
| **Tech Stack** | Native HTML5, CSS3, Vanilla JavaScript (ES6+), Firebase Auth & Cloud Firestore (`10.12.2 compat`), `jsPDF 2.5.1`, `SheetJS/xlsx 0.18.5` |

---

## 2. Ringkasan Eksekutif

**PLOS (Personal Learning OS)** adalah sistem manajemen pembelajaran pribadi (*all-in-one learning workspace*) berbasis web native yang dirancang khusus untuk mahasiswa dan pembelajar mandiri di bidang teknologi (Android/Mobile Development & Backend Java) serta bahasa asing (Bahasa Jepang JLPT N5–N3 dan Bahasa Inggris).

PLOS menggabungkan pencatatan pengetahuan (*Knowledge Base*), manajemen tugas (*Kanban*), peta jalan belajar (*Roadmap Skill Tree*), target belajar (*Goals*), penguasaan bahasa (*Vocabulary, Games, Grammar*), generator studi kasus, pelacakan proyek dan portofolio, analitik, gamifikasi XP/Achievements, serta fitur refleksi & produktivitas (*Second Brain*) dalam satu aplikasi dengan sinkronisasi cloud real-time per akun menggunakan Firebase Firestore.

---

## 3. Latar Belakang & Pernyataan Masalah

### 3.1 Latar Belakang
Pembelajar aktif (khususnya mahasiswa informatika yang juga mempelajari bahasa asing seperti Jepang dan Inggris) sering menggunakan banyak aplikasi terpisah secara bersamaan: Notion untuk catatan, Trello untuk tugas, Anki untuk kosakata, aplikasi Pomodoro untuk fokus, dan spreadsheet untuk nilai semester. Pemisahan ini membuat progres belajar sulit dipantau secara menyeluruh.

### 3.2 Masalah Utama yang Diselesaikan
1. **Fragmentasi Data Belajar:** Catatan kuliah, daftar tugas, progres skill teknis, latihan bahasa, dan proyek portofolio tersebar di berbagai platform.
2. **Kurangnya Konsistensi & Motivasi:** Tidak adanya sistem gamifikasi terpadu (XP, level, misi harian, streak, lencana pencapaian) yang langsung terhubung ke aktivitas belajar nyata.
3. **Risiko Lupa & Titik Lemah Tidak Terdeteksi:** Pembelajar tidak tahu materi skill mana yang paling lama tidak disentuh atau topik bahasa mana yang akurasinya paling rendah.
4. **Kesiapan Karier & Portofolio Tidak Terukur:** Sulit mengetahui seberapa siap portofolio yang dimiliki untuk melamar magang (*internship*) atau pekerjaan.
5. **Kebutuhan Akses Lintas Perangkat:** Data belajar harus tetap tersinkron secara real-time saat berpindah perangkat tanpa konfigurasi server backend yang rumit.

---

## 4. Tujuan Produk & Metrik Keberhasilan

### 4.1 Tujuan Produk
- Menyediakan satu ruang kerja belajar terintegrasi dengan nol dependensi build tool (native web) sehingga ringan, cepat, dan mudah dikembangkan.
- Mengubah aktivitas belajar harian menjadi progres terukur melalui sistem XP, Level, Streak, Analytics, dan Achievements otomatis.
- Membantu pembelajar memetakan koneksi pengetahuan, mendeteksi kelemahan belajar, dan mengukur kesiapan portofolio.

### 4.2 Key Performance Indicators (KPI)

| Kategori | Metrik | Deskripsi / Target |
| :--- | :--- | :--- |
| **North Star Metric** | Weekly Active Learning Actions | Jumlah total aksi belajar tercatat di `activityLog` per pengguna dalam 7 hari |
| **Engagement** | Daily Streak & Mission Completion | Persentase pengguna mempertahankan streak harian & menyelesaikan 4 misi harian |
| **Learning Progress** | Rata-rata Progres Roadmap & Goal | Persentase penyelesaian skill tree dan milestone goal per semester |
| **Language Mastery** | Akurasi Grammar & Vocab Harian | Rasio jawaban benar (`grammarTotalCorrect / grammarTotalAnswered`) & pemenuhan `vocabDailyTarget` |
| **Career Readiness** | Portfolio Readiness Score | Skor kesiapan portofolio (0–100) dengan target >= 80 sebelum melamar magang |
| **Reliability** | Cloud Sync Success Rate | Keberhasilan sinkronisasi real-time Firestore antar-perangkat tanpa kehilangan data |

---

## 5. Target Pengguna & Persona

### Persona Utama: Mahasiswa IT & Pembelajar Mandiri Multi-Disiplin
- **Profil:** Mahasiswa semester 1–8 jurusan Teknik Informatika / Sistem Informasi (usia 18–23 tahun).
- **Target Belajar:**
  - Menguasai *Mobile Development* (Java, Kotlin, MVVM, Clean Architecture) dan *Backend* (Spring Boot, REST API, JWT, SQL).
  - Lulus sertifikasi **JLPT N4** dan mencapai level **English B1**.
  - Mendapatkan posisi magang (*Internship*) dengan portofolio proyek yang kuat.
- **Pain Points:**
  - Kewalahan mengatur jadwal kuliah per semester, catatan pertemuan, tugas, sekaligus belajar skill industri di luar kampus.
  - Mudah lupa kosakata/materi lama dan kehilangan motivasi ketika progres tidak terlihat.
- **Kebutuhan:** Workspace ringan yang mencatat progres belajar secara otomatis, punya mode gelap untuk belajar malam, bisa mengekspor catatan/studi kasus ke PDF/Word/Excel, dan tersinkron otomatis ke cloud.

---

## 6. Ruang Lingkup Produk

### 6.1 In-Scope (Tersedia di v1.0)
- Autentikasi multi-akun berbasis username & password via Firebase Auth.
- Sinkronisasi cloud real-time per user via Firebase Firestore (`plos/{username}`).
- 16 modul halaman terpadu yang diorganisir dalam 4 grup navigasi sidebar + 11 tab di dalam Second Brain.
- Sistem gamifikasi penuh: XP, Level, Streak harian, Daily Missions, dan 16 Achievements otomatis + custom achievements.
- Global Search lintas 7 tipe entitas.
- Pengaturan tampilan (Dark Mode, toggle animasi), profil, dan pengingat belajar harian (browser Notification + toast).
- Ekspor dokumen (Knowledge Base ke PDF/Word/Excel; Study Case ke PDF/Word).

### 6.2 Out-of-Scope (Saat Ini)
- Integrasi langsung dengan API LLM eksternal (OpenAI/Gemini API) — *Study Case Generator* dan *Quiz dari Catatan* saat ini berjalan menggunakan generator prosedural/template lokal.
- Self-service registrasi akun bebas atau reset password mandiri oleh pengguna di UI.
- Kolaborasi multi-user secara langsung (shared workspace, komentar, atau tim).
- Aplikasi mobile native (Android/iOS) dan dukungan offline-first penuh tanpa koneksi internet.

---

## 7. Arsitektur Informasi & Alur Pengguna

### 7.1 Peta Navigasi (Information Architecture)

Aplikasi terbagi menjadi 4 grup menu di Sidebar, Topbar global, dan 13 dialog modal:

1. **Menu Utama:** Dashboard, Knowledge Base, Task Management, Roadmap, Goals
2. **Bahasa:** Vocabulary, Language Games, Grammar Practice
3. **Proyek & Riset:** Study Cases (AI), Mini Projects, Portfolio, Resources
4. **Laporan:** Second Brain (11 sub-tab), Analytics, Achievements, Settings

### 7.2 Alur Startup & Interaksi Utama

```mermaid
flowchart TD
    A["Buka URL Aplikasi via Laragon (http://localhost/tes/)"] --> B["index.html memuat CSS & Script JS"]
    B --> C["loader.js fetch() 20 HTML Partials secara paralel"]
    C -->|Gagal / Dibuka via file://| D["Tampilkan Kartu Panduan Error Laragon"]
    C -->|Sukses Mount DOM| E["initAuth() mendengarkan auth.onAuthStateChanged"]
    E -->|Belum Login| F["Tampilkan #loginScreen"]
    F -->|Login Sukses| G["bootApp() Inisialisasi UI & Render 16 Modul"]
    E -->|Sesi Aktif| G
    G --> H["startSync() Muat Snapshot Firestore plos/{username}"]
    H --> I["Aktifkan Listener Real-time onSnapshot & Autosave 4s"]
    I --> J["Pengguna Belajar / Tambah Data / Selesaikan Tugas"]
    J --> K["addXP() + logActivity() + recalcAchievements()"]
    K --> L["syncSave() Kirim State ke Cloud Firestore"]
```

---

## 8. Kebutuhan Fungsional

### `FR-01` — Autentikasi & Provisioning Akun (`P0`)
- **Deskripsi:** Pengguna masuk menggunakan `username` dan `password` pada `#loginScreen`. Sistem memetakan username ke format email internal `{username}@plos.local` pada Firebase Auth.
- **Detail Fungsional:**
  - Tersedia daftar `SEED_USERS` dan tombol *"Setup akun pertama kali"* (`setupAccounts()`) untuk membuat akun awal ke Firebase Auth secara batch.
  - Tombol `logoutUser()` keluar dari sesi Firebase dan mengembalikan tampilan ke `#loginScreen`.
- **Acceptance Criteria:**
  - User dengan kredensial valid langsung diarahkan masuk ke `#appRoot` dengan avatar inisial 2 karakter terakhir username.
  - Kredensial kosong/salah menampilkan pesan error spesifik di UI.

### `FR-02` — Sinkronisasi Cloud Real-Time (`P0`)
- **Deskripsi:** Seluruh state aplikasi tiap pengguna disimpan terisolasi di koleksi Firestore `plos` dengan ID dokumen sesuai `username`.
- **Detail Fungsional:**
  - `startSync()` mengambil state awal dari Firestore saat login; jika belum ada, menyimpan state default ke Firestore.
  - Listener `onSnapshot` memperbarui UI secara otomatis (`rerenderAll()`) bila ada pembaruan dari `device` lain dengan `ts > lastAppliedTs`.
  - Dilengkapi autosave berkala setiap 4 detik, sinkronisasi saat event `beforeunload`, dan tombol *Manual Sync* di Topbar (`#syncStatus`).
- **Acceptance Criteria:**
  - Perubahan pada satu perangkat otomatis muncul di perangkat lain dengan akun yang sama dan menampilkan toast notifikasi pembaruan.

### `FR-03` — Dashboard & Sistem Gamifikasi (`P0`)
- **Deskripsi:** Pusat ringkasan progres belajar harian, statistik, dan sistem XP/Level.
- **Detail Fungsional:**
  - **8 Stat Card:** Total Catatan, Tugas Aktif (plus deadline minggu ini), Kosakata (plus favorit), Goals (plus hampir selesai), Mini Projects (plus selesai), Rata-rata Roadmap (%), Study Cases, dan Total XP (plus Streak hari berturut-turut dari `activityLog`).
  - **Formula Level:** `Level = Math.max(1, Math.floor(xp / 200) + 1)`, dengan progress bar sidebar berbasis `(xp / 2000) * 100%`.
  - **Daily Missions:** 4 misi harian dengan tombol centang yang memberikan XP saat diselesaikan.
  - **Grafik Aktivitas 7 Hari:** Bar chart dinamis dari `activityLog`.
  - **Progres Roadmap & Deadline Terdekat:** Menampilkan seluruh progres roadmap serta maksimal 4 tugas belum selesai terdekat.

**Tabel Perolehan XP di Seluruh Aplikasi:**

| Aktivitas / Aksi | Jumlah XP | Sumber Modul |
| :--- | :---: | :--- |
| Tambah Catatan baru | `+10 XP` | `knowledge.js` |
| Generate Quiz dari Catatan (Second Brain) | `+5 XP` | `secondbrain.js` |
| Selesaikan Tugas (`status = done`) | `+20 XP` | `tasks.js` |
| Selesaikan Skill Roadmap (`prog = 100%`) | `+s.xp` (80–300 XP) | `roadmap.js` |
| Selesaikan Mini Project di detail Skill Roadmap | `+15 XP` | `roadmap.js` |
| Selesaikan 100% Milestone sebuah Goal | `+25 XP` | `goals.js` |
| Tambah Kosakata baru | `+5 XP` | `vocabulary.js` |
| Selesaikan Flashcard | `+2 XP` per jawaban benar | `games.js` |
| Selesaikan Speed Quiz | `+3 XP` per skor benar | `games.js` |
| Cocokkan semua pasangan Vocabulary Match | `+10 XP` | `games.js` |
| Jawaban benar Typing Challenge | `+3 XP` per kata | `games.js` |
| Temukan pasangan Memory Card | `+10 XP` per pasang | `games.js` |
| Selesaikan sesi Grammar Practice | `+5 XP` per jawaban benar | `grammar.js` |
| Generate Study Case baru | `+15 XP` | `studycases.js` |
| Selesaikan 100% checklist Mini Project | `+25 XP` | `projects.js` |
| Tambah item Portfolio baru | `+15 XP` | `portfolio.js` |
| Tambah Resource belajar baru | `+5 XP` | `resources.js` |
| Tandai Resource selesai dibaca (`completed`) | `+10 XP` | `resources.js` |
| Buka Achievement secara manual via edit | `+20 XP` | `achievements.js` |
| Selesaikan sesi Focus Timer (Pomodoro) | `+15 XP` | `secondbrain.js` |
| Selesaikan Custom Milestone (Second Brain) | `+15 XP` | `secondbrain.js` |
| Centang Misi Harian di Dashboard | Sesuai `missions[idx].xp` | `dashboard.js` |

### `FR-04` — Knowledge Base (`P0`)
- **Deskripsi:** Sistem manajemen catatan belajar dengan pengelompokan kategori, tag, semester, dan fitur ekspor.
- **Detail Fungsional:**
  - CRUD catatan (`#modalNote`) dengan field: Judul, Kategori (`kuliah`, `jp`, `en`, `mobile`, `backend`, `pribadi`), Isi Catatan, Tag (dipisah koma), dan Semester opsional (1–8).
  - Filter berdasarkan kategori, pencarian kata kunci pada judul/isi, seleksi multi-catatan (`Select All`, `Clear`).
  - Tombol cepat *Generate Quiz* langsung dari kartu catatan.
  - Ekspor catatan terpilih (atau seluruh catatan jika tidak ada yang dipilih) ke **PDF** (`jsPDF`), **Word** (`.doc`), dan **Excel** (`.xlsx` via `SheetJS`).

### `FR-05` — Task Management (`P1`)
- **Deskripsi:** Papan Kanban 3 kolom (`Todo`, `In Progress`, `Done`) untuk mengelola tugas kuliah, proyek, dan belajar mandiri.
- **Detail Fungsional:**
  - CRUD tugas (`#modalTask`) dengan Prioritas (`high`, `medium`, `low`), Deadline tanggal, Semester (Umum atau 1–8), dan Status.
  - Filter berdasarkan prioritas, semester, dan pencarian teks.
  - Perpindahan status tugas ke `done` memicu pemberian `+20 XP`.

### `FR-06` — Roadmap Learning (`P0`)
- **Deskripsi:** Peta belajar terstruktur berbentuk *skill tree* vertikal dengan mekanisme prasyarat bertahap.
- **Detail Fungsional:**
  - 3 roadmap bawaan: **Mobile Developer** (8 skill), **Backend Java** (7 skill), dan **Bahasa Jepang N4** (6 skill), plus kemampuan membuat, mengedit, dan menghapus roadmap serta skill (`#modalSkill`, `#modalManageRoadmap`, `#modalEditRoadmap`).
  - Status tiap skill: `available`, `learning`, `completed`, `locked`.
  - Klik skill membuka panel detail: daftar materi yang bisa dicentang, plus mini project terkait dengan 5 langkah checklist standar (`roadmapChecklistTemplate`).
  - Ketika seluruh materi suatu skill tercentang (100%), status menjadi `completed`, user memperoleh `s.xp`, dan skill berikutnya yang masih `locked` otomatis terbuka menjadi `available`.

### `FR-07` — Goals & Milestone Tracker (`P1`)
- **Deskripsi:** Pelacakan target belajar jangka menengah/panjang beserta daftar milestone penyusunnya.
- **Detail Fungsional:**
  - 5 goal bawaan (Android Developer, JLPT N4, Internship 2027, English B1, Portfolio Project) dan CRUD goal (`#modalGoal`).
  - Klik kartu goal membuka `#modalGoalDetail` untuk mencentang milestone satu per satu; progres goal dihitung otomatis (`done / total * 100%`).

### `FR-08` — Vocabulary Manager (`P1`)
- **Deskripsi:** Bank kosakata dwibahasa (Jepang & Inggris) dengan pelacakan target harian.
- **Detail Fungsional:**
  - CRUD kosakata (`#modalVocab`) mencakup Bahasa (`jp`/`en`), Kata, Romaji/Pelafalan, Jenis Kata (`noun`, `verb`, `adjective`, `adverb`, `particle`, `phrase`, `other`), Arti, dan Contoh Kalimat.
  - Fitur tandai favorit (*star*), filter bahasa, filter jenis kata, dan pencarian.
  - Mencatat penambahan kata per tanggal di `vocabAddedDates` untuk memantau target harian (`vocabDailyTarget`).

### `FR-09` — Language Games (`P1`)
- **Deskripsi:** 5 mini-game interaktif berbasis data kosakata (`vocab`) untuk melatih daya ingat.
- **Detail Fungsional:**
  - **Flashcard:** Menampilkan kata & romaji, klik untuk membuka arti, lalu tandai Benar/Salah.
  - **Vocabulary Match:** Mencocokkan kata dengan artinya dalam satu layar.
  - **Typing Challenge:** Mengetik arti kata dengan benar.
  - **Speed Quiz:** Menjawab soal pilihan ganda sebanyak mungkin dalam batas waktu 60 detik.
  - **Memory Card:** Permainan membuka kartu berpasangan kata dan arti.
- **Catatan Kondisi v1.0:** Bagian *"Riwayat Skor"* di `html/pages/games.html` saat ini masih menampilkan angka statis (`92%`, `18`, `48`) dan dijadwalkan menjadi data dinamis pada v1.1.

### `FR-10` — Grammar Practice (`P1`)
- **Deskripsi:** Latihan kuis tata bahasa pilihan ganda untuk Bahasa Inggris dan Bahasa Jepang.
- **Detail Fungsional:**
  - Pilihan bahasa: **Inggris** (era `Classic` 14 soal & `Modern` 14 soal) dan **Jepang** (level `N5` 14 soal, `N4` 10 soal, `N3` 10 soal).
  - Mengacak maksimal 8 soal (`QUIZ_LENGTH = 8`) per sesi, menampilkan penjelasan tata bahasa tiap jawaban, skor langsung, serta ringkasan Benar, Salah, dan Akurasi (%).
  - Menyimpan akurasi per bahasa ke `grammarStatsByLang` untuk dianalisis oleh *Weakness Detector*.

### `FR-11` — Study Case Generator (`P2`)
- **Deskripsi:** Kumpulan dan generator studi kasus latihan lintas bidang Programming, Bahasa Jepang, dan Bahasa Inggris.
- **Detail Fungsional:**
  - Filter berdasarkan kategori (`all`, `programming`, `japanese`, `english`).
  - Pembuatan studi kasus baru berdasarkan pilihan subjek dan tingkat kesulitan (1–3) dengan animasi typing (`#aiTyping`) menggunakan bank template prosedural (`caseTemplates`).
  - Ekspor studi kasus individual ke format **PDF** dan **Word**.

### `FR-12` — Mini Projects (`P1`)
- **Deskripsi:** Pelacak proyek mini praktik dengan daftar checklist pengerjaan.
- **Detail Fungsional:**
  - CRUD mini project (`#modalProject`) dengan nama, tech stack, emoji, dan daftar checklist (dipisah baris baru).
  - Ketika seluruh checklist dicentang (100%), proyek berstatus `done`, user mendapat `+25 XP`, dan fungsi `syncProjectToPortfolio()` otomatis menambahkan/memperbarui proyek tersebut ke halaman **Portfolio**.

### `FR-13` — Portfolio Showcase (`P1`)
- **Deskripsi:** Etalase proyek yang telah selesai untuk keperluan melamar kerja/magang.
- **Detail Fungsional:**
  - CRUD item portfolio (`#modalPortfolio`) berisi Nama, Deskripsi, Tech Stack, Link GitHub/Repo, Link Demo, dan Emoji thumbnail.

### `FR-14` — Resource Manager (`P2`)
- **Deskripsi:** Direktori tautan dan bahan belajar (YouTube, Artikel, PDF, Ebook, Dokumentasi).
- **Detail Fungsional:**
  - CRUD resource (`#modalResource`) dengan kategori skill/bahasa dan status baca (`not-started`, `reading`, `completed`).
  - Filter berdasarkan tipe, kategori, status, dan pencarian teks. Klik badge status pada kartu akan memutar status secara berurutan.

### `FR-15` — Analytics (`P1`)
- **Deskripsi:** Dasbor analitik historis aktivitas belajar pengguna.
- **Detail Fungsional:**
  - Menampilkan 4 metrik utama: Jam Belajar (`totalMinutesSpent / 60`), Total Quiz Dijawab, Total Kosakata, dan Total Study Case.
  - Grafik progres per roadmap (sinkron dengan data roadmap).
  - Grafik batang aktivitas 30 hari terakhir dari `activityLog`.

### `FR-16` — Achievements (`P1`)
- **Deskripsi:** Sistem penghargaan lencana pencapaian.
- **Detail Fungsional:**
  - 16 lencana bawaan yang dihitung otomatis oleh `recalcAchievements()` berdasarkan jumlah catatan, kosakata JP/EN, streak, progres skill tertentu, proyek selesai, total/akurasi quiz, progres roadmap/goal, jumlah study case, dan jumlah portfolio.
  - Pengguna dapat menambah lencana kustom atau mengedit progres lencana secara manual (`#modalAchievement`).

### `FR-17` — Second Brain (`P1`)
Halaman khusus dengan 11 sub-tab terintegrasi untuk refleksi, manajemen kuliah, dan kesiapan karier:

1. **Learning Journal:** Catatan refleksi harian (*Hari ini belajar apa*, *Yang dipahami*, *Yang belum dipahami*, *Rencana besok*).
2. **Aku Lupa Apa? (Spaced Repetition):** Mendeteksi skill roadmap yang memiliki progres > 0 namun tidak disentuh `>= 3 hari` (`skillLastTouched`), dikelompokkan per roadmap dengan tombol *"Sudah Direview"*.
3. **Weakness Detector:** Membandingkan persentase akurasi Grammar Inggris, Grammar Jepang, Vocabulary EN/JP, dan tiap Roadmap, lalu merekomendasikan 2 area terlemah untuk fokus minggu ini.
4. **Knowledge Connection:** Mengelompokkan catatan di Knowledge Base yang memiliki tag yang sama ke dalam klaster koneksi dan menampilkan catatan yang belum terhubung.
5. **Monthly Review:** Ringkasan bulanan otomatis (Catatan, Vocab, Quiz, Study Case) ditambah input refleksi pencapaian terbesar & hal yang perlu diperbaiki per bulan (`YYYY-MM`).
6. **Focus Timer:** Timer Pomodoro dengan durasi fokus dan istirahat yang dapat disesuaikan, pilihan subjek belajar, serta pencatatan menit fokus per subjek (`subjectMinutes`).
7. **Skill Map:** Peta visual kondisi penguasaan skill pada seluruh roadmap.
8. **Milestone Log:** Pencatat otomatis pencapaian ambang batas (`MILESTONE_THRESHOLDS`: 50/100/200 vocab, 50/100 catatan, 1 roadmap 100%, 50 quiz, 10 study cases) serta milestone kustom yang bisa ditambah/dihapus pengguna.
9. **Semester Manager:** Pengelolaan mata kuliah per Semester 1–8 (nama mata kuliah, SKS, nilai/grade) lengkap dengan **Meeting Notes** 14 pertemuan (`P1`–`P14`) per mata kuliah via `#modalMeetingNotes`.
10. **Career Mode:** Memilih target karier berdasarkan roadmap yang tersedia, melihat persentase kesiapan, dan daftar maksimal 5 skill yang masih di bawah 60%.
11. **Portfolio Readiness Score:** Menghitung skor kesiapan portofolio (0–100) dengan bobot kriteria nyata:
    - Jumlah Project (maks 5 project) — bobot **50%**
    - Ada Project Mobile/Android (`android`/`kotlin`) — bobot **15%**
    - Ada Project Backend/REST API (`api`/`spring`/`rest`) — bobot **15%**
    - Kelengkapan Link Repo/Dokumentasi — bobot **10%**
    - Kelengkapan Deskripsi Project (`> 20 karakter`) — bobot **10%**

### `FR-18` — Settings, Global Search, & Pengingat Harian (`P1`)
- **Settings (`settings.html`):**
  - Edit *Nama Tampilan* (`displayName`) dan *Bio Singkat* (`bio`).
  - Toggle **Mode Gelap** (`html.dark`), **Notifikasi Harian**, dan **Animasi** (`html.no-anim`).
  - Pengaturan jam *Waktu Belajar Harian* (`reminderTime`, default `07:00`) yang dicek setiap 30 detik (memicu Web Notification API & toast sekali per hari).
  - Pengaturan *Target Vocabulary Harian* (`vocabDailyTarget`, default `10`).
- **Global Search (`topbar.html` & `utils.js`):**
  - Mencari secara real-time lintas 7 entitas: Catatan, Tugas, Vocabulary, Goal, Resource, Study Case, dan Skill Roadmap, serta memprioritaskan hasil dari halaman yang sedang aktif.

---

## 9. Kebutuhan Non-Fungsional

| Aspek | Kebutuhan |
| :--- | :--- |
| **Performa** | Seluruh 20 HTML partial dimuat secara paralel via `Promise.all`; perpindahan antar-halaman bersifat instan (CSS class `.active` tanpa reload halaman). |
| **Usability & Responsivitas** | Mendukung layar desktop, tablet (`<= 900px`: sidebar mengecil ke 56px, layout 1 kolom untuk task & dashboard), dan mobile (`<= 640px`), serta dukungan penuh *Dark Mode* dan mode *No-Animation*. |
| **Kemandirian Teknologi** | 100% Native Web (tanpa Node/Webpack/Vite/React/Framework CSS). Memerlukan HTTP server (Laragon) agar `fetch()` ke `html/components/` dan `html/pages/` tidak diblokir kebijakan CORS `file://`. |
| **Reliabilitas Data** | State disinkronkan secara berkala (tiap 4 detik), saat aksi perubahan penting, dan saat tab ditutup (`beforeunload`), dengan mekanisme anti-overwrite timestamp (`ts` & `deviceId`). |
| **Lokalisasi** | Antarmuka berbahasa Indonesia dengan dukungan penuh UTF-8 untuk karakter Jepang (Kanji, Hiragana, Katakana) dan emoji. |

---

## 10. Arsitektur Teknis & Struktur Folder

### 10.1 Arsitektur Aplikasi

```mermaid
flowchart LR
    subgraph View ["Lapisan Tampilan (Native HTML & CSS)"]
        IDX["index.html (Shell)"]
        CMP["html/components/ (4 file)"]
        PGS["html/pages/ (16 menu)"]
        CSS["css/ (base, components, pages, theme)"]
    end

    subgraph Core ["Lapisan Inti (js/core & js/config)"]
        LDR["loader.js (fetch partials)"]
        AUTH["auth.js (Login & bootApp)"]
        ST["state.js (Shared Global State)"]
        UTL["utils.js (Nav, Toast, Modal, XP, Search)"]
        SYNC["sync.js (Firestore Real-time)"]
        FB["firebase.js (Config & Init)"]
    end

    subgraph Modules ["Lapisan Modul Fitur (js/modules)"]
        MOD["15 Modul Fitur Halaman"]
    end

    subgraph External ["Layanan & Library Eksternal"]
        FS[("Firebase Auth & Firestore")]
        CDN["jsPDF & SheetJS (XLSX)"]
    end

    IDX --> LDR
    LDR --> CMP
    LDR --> PGS
    LDR --> AUTH
    AUTH --> MOD
    MOD --> ST
    MOD --> UTL
    MOD --> CDN
    SYNC <--> FS
    AUTH <--> FS
    FB --> AUTH
    FB --> SYNC
```

### 10.2 Struktur Direktori Proyek

```text
tes/
├── index.html                  # Shell HTML utama (~75 baris)
├── README.md                   # Panduan ringkas struktur & cara menjalankan
├── PLOS-updated (2).html       # Backup file monolitik asli
├── docs/
│   └── PRD.md                  # Dokumen Product Requirements Document (dokumen ini)
├── css/
│   ├── base.css                # Reset, CSS variables, layout, sidebar, topbar
│   ├── components.css          # Komponen reusable, modal, toast
│   ├── pages.css               # Styling per halaman
│   └── theme.css               # Media queries responsive, dark mode, no-anim
├── html/
│   ├── components/             # modals.html, login.html, sidebar.html, topbar.html
│   └── pages/                  # 16 file HTML terpisah per menu
└── js/
    ├── config/                 # firebase.js
    ├── core/                   # state.js, utils.js, sync.js, auth.js, loader.js
    └── modules/                # 15 file modul fitur
```

---

## 11. Model Data & Skema Firestore

Setiap akun memiliki satu dokumen terisolasi pada path Firestore: **`plos/{username}`**.

| Field | Tipe | Deskripsi |
| :--- | :--- | :--- |
| `xp` | `number` | Total poin pengalaman pengguna |
| `displayName`, `bio` | `string` | Nama tampilan dan bio profil |
| `notes` | `array<object>` | Daftar catatan (`id, title, cat, content, tags, date, semester`) |
| `tasks` | `array<object>` | Daftar tugas (`id, title, desc, priority, deadline, status, semester`) |
| `vocab` | `array<object>` | Daftar kosakata (`id, lang, word, romaji, wordType, meaning, example, starred`) |
| `goals` | `array<object>` | Daftar goal & array `milestones` (`{text, done}`) |
| `projects` | `array<object>` | Daftar mini project & checklist |
| `portfolio` | `array<object>` | Daftar item portofolio (`name, desc, tech, repo, demo, emoji`) |
| `resources` | `array<object>` | Daftar sumber belajar (`name, url, type, status, emoji, category`) |
| `achievements` | `array<object>` | Daftar lencana (`id, name, desc, emoji, done, progress, custom, manual`) |
| `roadmaps` | `object` | Map roadmap (`mobile`, `backend`, `japanese`, atau custom) beserta array `skills` |
| `currentRoadmap` | `string` | Key roadmap yang sedang dipilih |
| `studyCases`, `scGenCount` | `array, number` | Koleksi studi kasus & jumlah studi kasus yang pernah digenerate |
| `missions` | `array<object>` | Status misi harian |
| `activityLog` | `object` | Log aktivitas harian (`{ "YYYY-MM-DD": count }`) |
| `grammarTotalAnswered`, `grammarTotalCorrect`, `grammarStatsByLang` | `number, object` | Statistik jawaban & akurasi kuis grammar |
| `totalMinutesSpent`, `subjectMinutes` | `number, object` | Total menit belajar & distribusi menit per subjek |
| `darkMode`, `notifEnabled`, `animEnabled`, `reminderTime`, `vocabDailyTarget`, `vocabAddedDates` | `boolean, string, number, object` | Preferensi tampilan, pengingat harian, dan target vocab |
| `journalEntries`, `monthlyReviews`, `milestoneLog`, `customMilestones`, `careerTarget`, `skillLastTouched`, `semesterCourses`, `currentSemesterTab`, `timerFocusMinutes`, `timerBreakMinutes` | `array, object, string, number` | Seluruh state modul Second Brain |
| `ts`, `device` | `number, string` | Timestamp penyimpanan terakhir & ID perangkat pengirim |

---

## 12. Risiko, Batasan Teknis, & Rekomendasi Mitigasi

| Area | Kondisi / Risiko Saat Ini | Rekomendasi Mitigasi |
| :--- | :--- | :--- |
| **Keamanan Kredensial Seed** | `SEED_USERS` (username & password plaintext) masih tertulis di `js/core/auth.js`. | Hapus `SEED_USERS` & `setupAccounts()` dari kode client sebelum rilis produksi; kelola akun via Firebase Admin SDK / Console. |
| **Aturan Akses Firestore** | Keamanan isolasi dokumen `plos/{username}` bergantung pada Firebase Security Rules di sisi server. | Terapkan Firestore Rules agar user hanya bisa membaca/menulis dokumen di mana `request.auth.token.email == docId + '@plos.local'`. |
| **Potensi Race / Overwrite Sync** | Autosave tiap 4 detik memanggil `docRef.set(...)` untuk seluruh state sekaligus, berisiko menimpa perubahan jika dua device aktif offline lalu online bersamaan. | Ganti interval polling ke *dirty-flag debounced save* (hanya simpan saat ada mutasi data) dan aktifkan Firestore offline persistence. |
| **Fitur AI & Riwayat Skor Game** | Study Case Generator masih menggunakan template prosedural lokal; panel *Riwayat Skor* di `games.html` masih angka statis. | Simpan skor game asli ke state Firestore dan sediakan opsi integrasi API AI di balik backend proxy (agar API key aman). |
| **Akses via `file://`** | Browser memblokir `fetch()` untuk `html/components/` dan `html/pages/` jika dibuka tanpa web server. | Sudah dimitigasi dengan fallback pesan error yang jelas di `js/core/loader.js` untuk mengarahkan ke Laragon (`http://localhost/tes/`). |

---

## 13. Roadmap Pengembangan

| Versi | Fokus | Item Utama |
| :--- | :--- | :--- |
| **v1.0 (Saat Ini)** | Modularisasi Native & Fitur Lengkap | Pemisahan CSS, HTML (`components` & `pages`), JS (`config`, `core`, `modules`), `loader.js`, 16 halaman aktif, Firebase Auth & Firestore real-time sync. |
| **v1.1 (Hardening & Polish)** | Keamanan & Data Real-Time Akurat | Hapus `SEED_USERS` dari client, ubah riwayat skor `games.html` menjadi dinamis dari state, ganti autosave 4 detik dengan dirty-flag debounce, tambah reset daily missions otomatis tiap pergantian hari. |
| **v2.0 (Ekspansi)** | AI Real & Produktivitas Lanjutan | Integrasi AI generator studi kasus & quiz catatan berbasis backend proxy, grafik/visualisasi *Knowledge Graph* interaktif, ekspor/impor backup JSON penuh, dan dukungan PWA (offline cache via Service Worker). |
