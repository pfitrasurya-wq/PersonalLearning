// Data awal, state global aplikasi, activity log, dan state Second Brain
// ===================== DATA =====================
let xp = 0;
let notes = [
  { id:1, title:'Clean Architecture Android', cat:'mobile', content:'Prinsip-prinsip Clean Architecture untuk pengembangan Android dengan Kotlin. Pembagian layer: presentation, domain, data. Setiap layer hanya bergantung pada layer di bawahnya.', tags:['android','kotlin','clean-arch'], date:'2 jam lalu' },
  { id:2, title:'Pola Kalimat て-form', cat:'jp', content:'Penggunaan te-form dalam bahasa Jepang untuk menyambung kalimat, meminta tolong, dan meminta izin. ～てください、～てもいいです、～てはいけません.', tags:['grammar','N4','te-form'], date:'Kemarin' },
  { id:3, title:'Present Perfect vs Past Simple', cat:'en', content:'Perbedaan Present Perfect dan Past Simple. PP: pengalaman tanpa waktu pasti. PS: kejadian di waktu yang sudah berlalu. "I have eaten" vs "I ate yesterday".', tags:['grammar','B1','tense'], date:'3 hari lalu' },
  { id:4, title:'Room Database & LiveData', cat:'mobile', content:'Implementasi Room Database dengan LiveData dan ViewModel untuk aplikasi Android. Entity, DAO, Database class, Repository pattern, dan Observer pattern.', tags:['room','android','mvvm'], date:'5 hari lalu' },
  { id:5, title:'REST API dengan Spring Boot', cat:'backend', content:'Membuat RESTful API menggunakan Spring Boot 3.x. JWT Authentication dengan Spring Security, Spring Data JPA, dan MySQL database.', tags:['springboot','java','api'], date:'1 minggu lalu' },
  { id:6, title:'Kanji N4 — Kelompok 1', cat:'jp', content:'Daftar 20 kanji N4: 学 (gaku/mana-bu), 校 (kou), 先 (sen/saki), 生 (sei/u-mu), 電 (den), 車 (sha/kuruma), 駅 (eki), 道 (dou/michi).', tags:['kanji','N4'], date:'1 minggu lalu' },
  { id:7, title:'OOP — Encapsulation & Inheritance', cat:'kuliah', content:'Encapsulation: menyembunyikan data dengan access modifier. Inheritance: mewarisi sifat parent class. Polymorphism: satu interface banyak implementasi. Abstract class vs Interface.', tags:['java','oop','kuliah'], date:'2 minggu lalu' },
  { id:8, title:'Vocabulary Adjective — N4', cat:'jp', content:'Kata sifat na-adjective dan i-adjective level N4. 元気な (genki na), 有名な (yuumei na), 静かな (shizuka na), 難しい (muzukashii), 楽しい (tanoshii).', tags:['vocabulary','N4'], date:'2 minggu lalu' },
  { id:9, title:'Target Belajar Semester Ini', cat:'pribadi', content:'Target: selesaikan roadmap Mobile Developer sampai Android Basics, pelajari 300 kosakata Jepang, raih skor 80% di grammar test, selesaikan 2 mini project.', tags:['target','planning'], date:'1 bulan lalu' },
];

let tasks = [
  { id:1, title:'UTS Pemrograman Mobile', desc:'Persiapan materi Android, Room DB, dan MVVM pattern', priority:'high', deadline:'2026-06-26', status:'todo' },
  { id:2, title:'Presentasi Proyek Akhir Semester', desc:'Slide presentasi aplikasi Android manajemen tugas', priority:'high', deadline:'2026-06-28', status:'todo' },
  { id:3, title:'Laporan Praktikum Basis Data', desc:'Buat laporan ERD, normalisasi, dan query SQL', priority:'medium', deadline:'2026-06-29', status:'todo' },
  { id:4, title:'Mini Project: Todo App Android', desc:'Implementasi CRUD dengan Room DB dan MVVM', priority:'medium', deadline:'2026-07-05', status:'todo' },
  { id:5, title:'Latihan JLPT N4 — Tata Bahasa', desc:'Kerjakan soal latihan tata bahasa N4', priority:'low', deadline:'2026-07-01', status:'todo' },
];

let vocab = [
  { id:1, lang:'jp', word:'勉強', romaji:'benkyou', wordType:'noun', meaning:'Belajar / Studi', example:'毎日日本語を勉強しています。', starred:false },
  { id:2, lang:'jp', word:'授業', romaji:'jugyou', wordType:'noun', meaning:'Pelajaran / Kelas', example:'今日は授業が三つあります。', starred:true },
  { id:3, lang:'jp', word:'図書館', romaji:'toshokan', wordType:'noun', meaning:'Perpustakaan', example:'図書館で勉強するのが好きです。', starred:true },
  { id:4, lang:'jp', word:'先生', romaji:'sensei', wordType:'noun', meaning:'Guru / Sensei', example:'先生に質問があります。', starred:false },
  { id:5, lang:'jp', word:'学生', romaji:'gakusei', wordType:'noun', meaning:'Mahasiswa / Pelajar', example:'私は大学の学生です。', starred:false },
  { id:6, lang:'jp', word:'難しい', romaji:'muzukashii', wordType:'adjective', meaning:'Sulit / Susah', example:'この問題は難しいです。', starred:false },
  { id:7, lang:'en', word:'Perseverance', romaji:'', wordType:'noun', meaning:'Ketekunan / Kegigihan', example:'His perseverance helped him achieve his goals.', starred:true },
  { id:8, lang:'en', word:'Eloquent', romaji:'', wordType:'adjective', meaning:'Fasih / Pandai berbicara', example:'She gave an eloquent speech at the conference.', starred:false },
  { id:9, lang:'en', word:'Meticulous', romaji:'', wordType:'adjective', meaning:'Teliti / Cermat', example:'He was meticulous in his research.', starred:false },
  { id:10, lang:'en', word:'Ambiguous', romaji:'', wordType:'adjective', meaning:'Ambigu / Tidak jelas', example:'The instruction was ambiguous and confusing.', starred:false },
];

let goals = [
  { id:1, name:'Android Developer', desc:'Kuasai pengembangan Android hingga Clean Architecture', emoji:'📱', target:'Desember 2026', status:'inprogress', progress:0, color:'blue',
    milestones:[{text:'Java Basics',done:false},{text:'OOP',done:false},{text:'Collections',done:false},{text:'Database & SQL',done:false},{text:'REST API',done:false},{text:'Android Basics',done:false},{text:'Firebase',done:false},{text:'Clean Architecture',done:false}] },
  { id:2, name:'JLPT N4', desc:'Lulus ujian JLPT N4, kuasai 300 vocabulary dan tata bahasa', emoji:'🌸', target:'Juli 2026', status:'inprogress', progress:0, color:'pink',
    milestones:[{text:'Hiragana & Katakana',done:false},{text:'Kanji N5',done:false},{text:'Tata Bahasa N5',done:false},{text:'Kanji N4 (170 kanji)',done:false},{text:'Tata Bahasa N4',done:false},{text:'300 Vocabulary N4',done:false},{text:'Latihan Mock Test',done:false}] },
  { id:3, name:'Internship 2027', desc:'Mendapatkan magang di perusahaan tech', emoji:'🎓', target:'Januari 2027', status:'inprogress', progress:0, color:'green',
    milestones:[{text:'Update CV & Portfolio',done:false},{text:'Latihan Technical Test',done:false},{text:'Apply ke 10 perusahaan',done:false},{text:'Latihan Interview',done:false},{text:'Dapat tawaran magang',done:false}] },
  { id:4, name:'English B1', desc:'Capai level B1 dalam bahasa Inggris', emoji:'🇬🇧', target:'Maret 2027', status:'inprogress', progress:0, color:'purple',
    milestones:[{text:'Vocabulary 500 kata',done:false},{text:'Grammar Tenses Dasar',done:false},{text:'Listening Practice',done:false},{text:'Speaking Practice',done:false},{text:'Mock Test B1',done:false}] },
  { id:5, name:'Portfolio Project', desc:'Selesaikan 3 project yang masuk portfolio', emoji:'💼', target:'Oktober 2026', status:'inprogress', progress:0, color:'amber',
    milestones:[{text:'Calculator App',done:false},{text:'Expense Tracker API',done:false},{text:'Todo App Android',done:false}] },
];
let currentGoalDetailId = null;


let projects = [
  { id:1, name:'Expense Tracker API', tech:'Spring Boot · REST API · MySQL', status:'inprogress', progress:0, checklist:[{t:'Setup Spring Boot project',done:false},{t:'Entity & Repository layer',done:false},{t:'Service & Controller',done:false},{t:'JWT Authentication',done:false},{t:'Dokumentasi Swagger',done:false}], emoji:'💰' },
  { id:2, name:'Todo App Android', tech:'Kotlin · Room DB · MVVM', status:'inprogress', progress:0, checklist:[{t:'Setup project & dependencies',done:false},{t:'Room Entity & DAO',done:false},{t:'ViewModel & Repository',done:false},{t:'RecyclerView UI',done:false},{t:'Add/Edit/Delete task',done:false},{t:'Filter & Search',done:false}], emoji:'📋' },
];

let portfolio = [];

let resources = [
  { id:1, name:'Android Developer Roadmap 2024', url:'developer.android.com', type:'Dokumentasi', status:'not-started', emoji:'📱', category:'Mobile Developer' },
  { id:2, name:'Spring Boot in Practice', url:'youtube.com/watch', type:'YouTube', status:'not-started', emoji:'▶️', category:'Backend Java' },
  { id:3, name:'Nihongo So-matome N4', url:'amazon.com', type:'Ebook', status:'not-started', emoji:'📚', category:'Bahasa Jepang' },
  { id:4, name:'Clean Code — Robert Martin', url:'amazon.com', type:'Ebook', status:'not-started', emoji:'🧹', category:'Backend Java' },
  { id:5, name:'REST API Design Best Practices', url:'medium.com', type:'Artikel', status:'not-started', emoji:'🔗', category:'Backend Java' },
  { id:6, name:'Grammarly Handbook — English Grammar Basics', url:'grammarly.com', type:'Artikel', status:'not-started', emoji:'🇬🇧', category:'Bahasa Inggris' },
];

let achievements = [
  { id:1, name:'Pencatat Rajin', desc:'Buat 50 catatan', emoji:'📝', done:false, progress:64, custom:false },
  { id:2, name:'100 Kosakata Jepang', desc:'Hafal 100 kosakata Jepang', emoji:'🌸', done:true, progress:100, custom:false },
  { id:3, name:'Streak 30 Hari', desc:'Belajar 30 hari berturut-turut', emoji:'🔥', done:false, progress:40, custom:false },
  { id:4, name:'Java Master', desc:'Selesaikan Java skill 100%', emoji:'☕', done:true, progress:100, custom:false },
  { id:5, name:'SQL Explorer', desc:'Selesaikan Database skill', emoji:'🗃️', done:false, progress:80, custom:false },
  { id:6, name:'Android Beginner', desc:'Selesaikan Android Basics', emoji:'📱', done:false, progress:20, custom:false },
  { id:7, name:'OOP Master', desc:'Selesaikan OOP roadmap', emoji:'🏆', done:true, progress:100, custom:false },
  { id:8, name:'100 Kosakata Inggris', desc:'Hafal 100 kosakata Inggris', emoji:'🇬🇧', done:false, progress:94, custom:false },
  { id:9, name:'First Project', desc:'Selesaikan 1 mini project', emoji:'🚀', done:true, progress:100, custom:false },
  { id:10, name:'Quiz Master', desc:'Selesaikan 50 quiz', emoji:'📊', done:false, progress:48, custom:false },
  { id:11, name:'Note 100', desc:'Buat 100 catatan', emoji:'📓', done:false, progress:32, custom:false },
  { id:12, name:'Grammar Expert', desc:'Akurasi grammar 90%', emoji:'📐', done:false, progress:75, custom:false },
  { id:13, name:'Roadmap Finisher', desc:'Selesaikan 1 roadmap penuh', emoji:'🗺️', done:false, progress:62, custom:false },
  { id:14, name:'Goal Achiever', desc:'Selesaikan 1 goal', emoji:'🎯', done:true, progress:100, custom:false },
  { id:15, name:'AI Learner', desc:'Generate 10 study cases', emoji:'🤖', done:false, progress:70, custom:false },
  { id:16, name:'Portfolio Builder', desc:'Tambahkan 3 project ke portfolio', emoji:'💼', done:false, progress:33, custom:false },
];

let roadmaps = {
  mobile: {
    name: 'Mobile Developer',
    emoji: '📱',
    progress: 0,
    skills: [
      { name:'Java Basics', status:'available', xp:100, materials:['Variabel & Tipe Data','Kontrol Alur','Method & Array'], prog:0 },
      { name:'OOP', status:'locked', xp:150, materials:['Class & Object','Encapsulation','Inheritance','Polymorphism'], prog:0 },
      { name:'Collections', status:'locked', xp:100, materials:['ArrayList','HashMap','Iterator'], prog:0 },
      { name:'Database & SQL', status:'locked', xp:120, materials:['DDL & DML','JOIN Query','Normalisasi','Indexing'], prog:0 },
      { name:'REST API', status:'locked', xp:200, materials:['HTTP Methods','Spring Boot Controller','JWT Auth','Pagination'], prog:0 },
      { name:'Android Basics', status:'locked', xp:250, materials:['Activity & Fragment','Layout XML','RecyclerView','Room DB'], prog:0 },
      { name:'Firebase', status:'locked', xp:180, materials:['Realtime Database','Auth','Cloud Firestore'], prog:0 },
      { name:'Clean Architecture', status:'locked', xp:300, materials:['MVVM','Repository Pattern','Use Cases','Dependency Injection'], prog:0 },
    ]
  },
  backend: {
    name: 'Backend Java',
    emoji: '⚙️',
    progress: 0,
    skills: [
      { name:'Java Core', status:'available', xp:100, materials:['Sintaks Dasar','OOP','Exception Handling'], prog:0 },
      { name:'Spring Boot', status:'locked', xp:150, materials:['Auto Configuration','Dependency Injection','Spring MVC'], prog:0 },
      { name:'Database JPA', status:'locked', xp:150, materials:['Entity','Repository','Query Methods'], prog:0 },
      { name:'REST API', status:'locked', xp:200, materials:['Controller','Service','DTO Pattern','Validation'], prog:0 },
      { name:'Security & JWT', status:'locked', xp:200, materials:['Spring Security','JWT Token','Role Based Access'], prog:0 },
      { name:'Testing', status:'locked', xp:150, materials:['JUnit 5','Mockito','Integration Testing'], prog:0 },
      { name:'Deployment', status:'locked', xp:200, materials:['Docker','CI/CD','AWS EC2'], prog:0 },
    ]
  },
  japanese: {
    name: 'Bahasa Jepang N4',
    emoji: '🌸',
    progress: 0,
    skills: [
      { name:'Hiragana & Katakana', status:'available', xp:80, materials:['Hiragana 46','Katakana 46','Dakuten'], prog:0 },
      { name:'Kanji N5', status:'locked', xp:100, materials:['80 Kanji Dasar','Reading Practice'], prog:0 },
      { name:'Tata Bahasa N5', status:'locked', xp:100, materials:['Pola Kalimat Dasar','Partikel','Kopula'], prog:0 },
      { name:'Kanji N4', status:'locked', xp:150, materials:['170 Kanji N4','Kunyomi & Onyomi','Latihan Menulis'], prog:0 },
      { name:'Tata Bahasa N4', status:'locked', xp:200, materials:['て-form','た-form','Conditional','Passive Voice'], prog:0 },
      { name:'Vocabulary N4', status:'locked', xp:150, materials:['600+ Kosakata N4','Kategorisasi','Latihan Konteks'], prog:0 },
    ]
  }
};

let currentRoadmap = 'mobile';
let currentSkillIdx = 4;

let grammarQuestions = {
  en: {
    classic: [
      { q:'She ___ to school every day by bus.', opts:['go','goes','going','went'], correct:1, explain:'Subject "She" (orang ketiga tunggal) + present simple → pakai "goes".' },
      { q:'They ___ watching a movie when I called.', opts:['are','were','was','be'], correct:1, explain:'"They" + past continuous → "were watching".' },
      { q:'I have ___ this book three times.', opts:['read','reads','reading','readed'], correct:0, explain:'Present perfect → "have + past participle". "Read" tidak berubah.' },
      { q:'He ___ never been to Japan before.', opts:['is','has','have','had'], correct:1, explain:'"He" (singular) + present perfect → "has + never + been".' },
      { q:'The report ___ submitted by tomorrow.', opts:['must','will be','is','had'], correct:1, explain:'Future passive → "will be + past participle".' },
      { q:'By the time we arrived, the movie ___ already started.', opts:['started','had started','has started','starts'], correct:1, explain:'Past perfect untuk aksi yang sudah selesai sebelum aksi lampau lainnya.' },
      { q:'If I ___ more time, I would learn French.', opts:['have','had','has','having'], correct:1, explain:'Second conditional → if-clause memakai past simple ("had").' },
      { q:'This is the book ___ I told you about.', opts:['who','which','whom','whose'], correct:1, explain:'Relative pronoun untuk benda (bukan orang) → "which".' },
      { q:'Neither John nor his friends ___ coming to the party.', opts:['is','are','was','be'], correct:1, explain:'"Neither...nor" mengikuti subjek terdekat ("friends" = jamak) → "are".' },
      { q:'The bridge ___ by the construction company next year.', opts:['will build','will be built','builds','is building'], correct:1, explain:'Future passive untuk aksi yang akan dilakukan pada objek.' },
      { q:'I wish I ___ harder for the exam.', opts:['study','studied','had studied','studies'], correct:2, explain:'"Wish" + past perfect untuk menyesali hal di masa lalu.' },
      { q:'Hardly ___ left the house when it started raining.', opts:['he had','had he','he has','has he'], correct:1, explain:'Inversi subjek-kata kerja setelah adverbial negatif "hardly".' },
      { q:'The more you practice, ___ you become.', opts:['the better','better','the best','best'], correct:0, explain:'Struktur perbandingan "the more..., the better...".' },
      { q:'Despite ___ tired, she finished the marathon.', opts:['be','being','been','to be'], correct:1, explain:'"Despite" diikuti gerund ("being"), bukan bentuk dasar kata kerja.' },
    ],
    modern: [
      { q:'I\'m ___ to grab coffee later, wanna join?', opts:['gonna','will','shall','going'], correct:0, explain:'"Gonna" adalah bentuk informal/modern dari "going to" yang umum dipakai dalam percakapan sehari-hari sekarang.' },
      { q:'That movie was ___ good, ngl.', opts:['pretty','quite','very much','so much'], correct:0, explain:'Gaya bahasa modern/casual sering pakai "pretty" sebagai penguat informal, dan "ngl" (not gonna lie) khas bahasa percakapan zaman sekarang.' },
      { q:'Can you ___ me up when you get there?', opts:['hit','call','dial','ring'], correct:0, explain:'"Hit me up" adalah ungkapan modern/slang yang berarti "hubungi saya", umum di chat/media sosial.' },
      { q:'He\'s been ___ working from home since the pandemic.', opts:['kinda','somewhat','rather','fairly'], correct:0, explain:'"Kinda" (kind of) adalah bentuk informal modern yang sering dipakai dalam percakapan santai.' },
      { q:'Honestly, I ___ care less about the drama.', opts:['couldn\'t','could','can','cannot'], correct:0, explain:'"Couldn\'t care less" adalah idiom modern yang umum dipakai untuk menunjukkan ketidaktertarikan.' },
      { q:'Bro, that test was so easy, ___.', opts:['lowkey','highly','extremely','very'], correct:0, explain:'"Lowkey" slang modern berarti "agak/sedikit" secara halus.' },
      { q:'I can\'t even, this is ___ funny.', opts:['literally','literal','literate','literacy'], correct:0, explain:'"Literally" sering dipakai sebagai penegasan berlebihan dalam bahasa gaul modern.' },
      { q:'She totally ___ me when I told her the news.', opts:['ghosted','ghost','ghosting','ghosts'], correct:0, explain:'"Ghosted" slang modern berarti tiba-tiba menghilang/tidak merespon.' },
      { q:'That outfit is giving ___ vibes.', opts:['main character','mainly character','main characters','maincharacter'], correct:0, explain:'"Main character vibes" ungkapan modern dari budaya internet/Gen Z.' },
      { q:'No cap, this is the best ___ I\'ve ever had.', opts:['meal','meals','mealing','mealed'], correct:0, explain:'"No cap" slang modern berarti "serius/tidak bohong".' },
      { q:'He\'s been simping ___ her for months.', opts:['over','for','about','on'], correct:1, explain:'"Simp for someone" adalah ungkapan modern dari budaya internet.' },
      { q:'This update is a total ___.', opts:['glow up','glow','glowed','glowing'], correct:0, explain:'"Glow up" istilah modern untuk perubahan/peningkatan signifikan.' },
      { q:'I\'m not gonna lie, that meeting was ___.', opts:['a vibe','vibey','vibing','vibe'], correct:1, explain:'"Vibey" adalah bentuk adjective informal modern dari kata "vibe".' },
      { q:'This app\'s UI just hits different, it\'s so ___.', opts:['clean','cleanly','cleaning','cleaned'], correct:0, explain:'"Hits different" + "clean" gaya bahasa modern untuk memuji desain yang bagus.' },
    ]
  },
  jp: {
    n5: [
      { q:'学校___行きます。(Saya pergi ke sekolah)', opts:['に','を','が','で'], correct:0, explain:'Partikel に (ni) digunakan untuk menunjukkan arah/tujuan.' },
      { q:'日本語___勉強しています。', opts:['を','に','が','は'], correct:0, explain:'Partikel を (wo) digunakan sebagai objek dari kata kerja transitif.' },
      { q:'これは私___本です。', opts:['を','の','が','に'], correct:1, explain:'Partikel の (no) menunjukkan kepemilikan (milik saya = 私の).' },
      { q:'明日___天気はどうですか？', opts:['の','が','を','で'], correct:0, explain:'の (no) digunakan untuk menghubungkan kata benda (tomorrow\'s weather).' },
      { q:'図書館___本を読みます。', opts:['に','が','で','を'], correct:2, explain:'Partikel で (de) menunjukkan tempat di mana suatu aksi terjadi.' },
      { q:'友達___遊びに行きます。(Pergi bermain dengan teman)', opts:['と','へ','を','に'], correct:0, explain:'Partikel と (to) digunakan untuk menunjukkan "bersama dengan".' },
      { q:'私は毎朝コーヒー___飲みます。', opts:['を','に','で','と'], correct:0, explain:'Partikel を (wo) menandai objek langsung dari kata kerja 飲みます.' },
      { q:'駅___近くに住んでいます。(Tinggal dekat stasiun)', opts:['の','に','へ','と'], correct:0, explain:'の (no) menghubungkan dua kata benda, "dekat stasiun".' },
      { q:'漢字___書くのは難しいです。', opts:['を','が','は','に'], correct:0, explain:'Partikel を (wo) menandai objek dari kata kerja 書く (menulis).' },
      { q:'雨___降っているので、行きません。(Karena hujan turun, tidak akan pergi)', opts:['が','を','に','と'], correct:0, explain:'Partikel が (ga) menandai subjek alami dalam kalimat fenomena alam.' },
      { q:'テスト___結果はどうでしたか？', opts:['の','を','が','で'], correct:0, explain:'の (no) menghubungkan kata benda, "hasil tes".' },
      { q:'田中さん___この本をくれました。(Tanaka memberi buku ini)', opts:['が','は','を','に'], correct:0, explain:'Partikel が (ga) menandai pelaku/pemberi dalam kalimat.' },
      { q:'子供___公園で遊んでいます。', opts:['が','を','に','の'], correct:0, explain:'Partikel が (ga) menandai subjek "anak-anak" dalam kalimat deskriptif.' },
      { q:'私は彼___手紙を書きました。(Saya menulis surat untuknya)', opts:['に','で','と','の'], correct:0, explain:'Partikel に (ni) menunjukkan penerima dari suatu aksi.' },
    ],
    n4: [
      { q:'朝ご飯を食べ___、学校に行きます。(Makan dulu, lalu pergi sekolah)', opts:['て','た','ます','ない'], correct:0, explain:'て-form digunakan untuk menyambung dua aksi yang berurutan.' },
      { q:'漢字が___ようになりました。(Jadi bisa membaca kanji)', opts:['読める','読む','読んで','読んだ'], correct:0, explain:'Bentuk potensial (kanou-kei) 読める menyatakan "bisa membaca".' },
      { q:'友達___プレゼントをもらいました。(Menerima hadiah dari teman)', opts:['に','へ','で','を'], correct:0, explain:'Partikel に menandai pemberi pada kata kerja もらう (menerima).' },
      { q:'先生は私___本をくれました。(Guru memberi saya buku)', opts:['に','を','で','と'], correct:0, explain:'Partikel に menandai penerima pada kata kerja くれる.' },
      { q:'このカレーは辛___食べられません。(Terlalu pedas sehingga tidak bisa dimakan)', opts:['すぎて','すぎる','すぎ','すぎた'], correct:0, explain:'～すぎて menyatakan "terlalu...sehingga" sebagai sebab-akibat.' },
      { q:'田中さんは英語___日本語も話せます。(Selain Inggris, bisa bahasa Jepang juga)', opts:['だけでなく','しか','ばかり','くらい'], correct:0, explain:'～だけでなく berarti "tidak hanya...tapi juga".' },
      { q:'もう少し早___ば、間に合います。(Kalau sedikit lebih cepat, akan keburu)', opts:['けれ','い','くて','くない'], correct:0, explain:'Bentuk ば dari i-adjective 早い menjadi 早ければ.' },
      { q:'田中さんに会っ___、この本を返してください。(Kalau bertemu Tanaka, tolong kembalikan buku ini)', opts:['たら','れば','なら','と'], correct:0, explain:'～たら adalah bentuk kondisional dari kata kerja bentuk た (会った→会ったら).' },
      { q:'雪が___そうです。(Sepertinya akan turun salju)', opts:['降り','降る','降った','降って'], correct:0, explain:'～そうです (akan terjadi) memakai bentuk masu-stem dari kata kerja.' },
      { q:'部屋を___おきました。(Sengaja membersihkan kamar duluan sebagai persiapan)', opts:['きれいにして','きれいで','きれいだ','きれいな'], correct:0, explain:'～しておきます menyatakan "melakukan sesuatu sebagai persiapan".' },
    ],
    n3: [
      { q:'お客様、こちらで少々___ください。(Mohon tunggu sebentar di sini)', opts:['お待ちになって','待って','待たれて','待たせて'], correct:0, explain:'Bentuk sonkeigo（keigo hormat）お待ちになる untuk "menunggu" yang sopan.' },
      { q:'先生が私の作文を___になりました。(Guru membaca esai saya — bentuk hormat)', opts:['お読み','読まれ','読んで','読んだ'], correct:0, explain:'Pola sonkeigo お＋kata kerja＋になる untuk menghormati lawan bicara.' },
      { q:'田中部長は今、会議室に___います。(Bos sedang di ruang rapat — keigo)', opts:['いらっしゃって','いて','おって','います'], correct:0, explain:'いらっしゃる adalah bentuk sonkeigo dari いる (ada/berada).' },
      { q:'申し訳ございませんが、明日は___ません。(Maaf, besok saya tidak bisa hadir — kenjougo)', opts:['伺え','行け','来れ','行き'], correct:0, explain:'伺う adalah bentuk kenjougo (merendah) dari "datang/pergi/bertanya".' },
      { q:'雨___、試合は中止になりました。(Karena hujan, pertandingan dibatalkan — formal)', opts:['により','によって','のため','として'], correct:0, explain:'～により menyatakan sebab secara formal/tertulis, umum di berita.' },
      { q:'彼は会議に___させられた。(Dia dipaksa hadir rapat)', opts:['出席','出席し','出席する','出席して'], correct:0, explain:'Bentuk causative-passive させられる menyatakan "dipaksa melakukan sesuatu".' },
      { q:'このレポートは明日までに___なければならない。(Laporan ini harus diselesaikan sebelum besok)', opts:['提出し','提出する','提出して','提出した'], correct:0, explain:'～なければならない didahului bentuk masu-stem dari kata kerja.' },
      { q:'値段___、品質も大切です。(Selain harga, kualitas juga penting)', opts:['はもちろん','にとって','において','に対して'], correct:0, explain:'～はもちろん berarti "tentu saja...juga", menekankan hal kedua.' },
      { q:'彼の説明を聞けば聞く___、分からなくなった。(Semakin didengar semakin tidak mengerti)', opts:['ほど','だけ','くらい','ばかり'], correct:0, explain:'Pola ～ば～ほど berarti "semakin...semakin".' },
      { q:'このプロジェクトが成功する___、チーム全員の努力が必要だ。(Agar proyek ini sukses, perlu usaha semua anggota tim)', opts:['ためには','なら','として','のに'], correct:0, explain:'～ためには menyatakan tujuan/syarat secara formal.' },
    ]
  }
};
let currentGrammarEra = 'classic';
let currentGrammarJPLevel = 'n5';

let currentGrammarLang = 'en';
let currentGrammarQ = 0;
let grammarCorrect = 0, grammarWrong = 0;

let studyCases = [
  { badge:'education', badgeLabel:'EdTech', subject:'programming', difficulty:2, title:'Sistem Manajemen Akademik Universitas', bg:'Universitas X ingin mendigitalisasi sistem akademik yang masih manual, mencakup data mahasiswa, mata kuliah, jadwal, dan nilai.', problem:'Rancang sistem menggunakan OOP (encapsulation, inheritance, polymorphism) dengan MySQL untuk menyimpan data secara persisten.', req:'Class Mahasiswa, MataKuliah, Jadwal, Nilai. Method CRUD untuk setiap entity. Laporan nilai per semester.', output:'Aplikasi console Java dengan database MySQL, bisa menambah/edit/hapus data mahasiswa dan mata kuliah.', skills:['Java','OOP','MySQL','Collections'] },
  { badge:'ecommerce', badgeLabel:'E-Commerce', subject:'programming', difficulty:3, title:'REST API Manajemen Transaksi untuk UMKM', bg:'Sebuah UMKM di Yogyakarta ingin sistem kasir digital yang bisa diakses via mobile app. Mereka butuh backend API yang handal.', problem:'Buat RESTful API dengan Spring Boot untuk kelola produk, transaksi, dan laporan penjualan harian. Implementasikan JWT untuk autentikasi kasir.', req:'Endpoint CRUD produk, endpoint transaksi, endpoint laporan, JWT auth, validasi input.', output:'REST API yang terdokumentasi dengan Swagger, bisa diuji dengan Postman.', skills:['Java','OOP','MySQL','REST API','JWT'] },
];

let missions = [
  { text:'Tambah 1 Catatan', xp:10, done:true },
  { text:'Pelajari 10 Vocabulary', xp:20, done:true },
  { text:'Selesaikan 1 Quiz Grammar', xp:30, done:false },
  { text:'Belajar 30 Menit', xp:25, done:false },
];

// ===================== ACTIVITY LOG (for real Analytics) =====================
let activityLog = {}; // { 'YYYY-MM-DD': count }
let grammarTotalAnswered = 0;
let grammarTotalCorrect = 0;
let totalMinutesSpent = 0;
let notifEnabled = true;
let animEnabled = true;
let reminderTime = '07:00';
let vocabDailyTarget = 10;
let vocabAddedDates = {}; // { 'YYYY-MM-DD': count }
let reminderFiredDates = {}; // { 'YYYY-MM-DD': true } to avoid repeat notif same day
let displayName = '';
let bio = '';
let currentUsername = '';

// ===================== SECOND BRAIN STATE =====================
let journalEntries = [];
let monthlyReviews = {}; // { 'YYYY-MM': { achievement, improve } }
let subjectMinutes = {}; // { 'Java': totalMinutes, ... }
let milestoneLog = [];
let customMilestones = []; // [{id, text, date, done}]
let careerTarget = 'mobile';
let skillLastTouched = {}; // { skillName: timestamp }
let semesterCourses = {}; // { '1': [{id, name, sks, grade}], ... }
let currentSemesterTab = '1';
let grammarStatsByLang = { en:{correct:0,total:0}, jp:{correct:0,total:0} }; // per-language accuracy for Weakness Detector
function touchSkill(name) { skillLastTouched[name] = Date.now(); }
function getSkillLastTouched(name) {
  if(!skillLastTouched[name]) skillLastTouched[name] = Date.now();
  return skillLastTouched[name];
}
const MILESTONE_THRESHOLDS = [
  { check: () => vocab.length >= 50, key:'vocab50', text:'50 Vocabulary tercapai!', metric:()=>vocab.length, target:50 },
  { check: () => vocab.length >= 100, key:'vocab100', text:'100 Vocabulary tercapai!', metric:()=>vocab.length, target:100 },
  { check: () => vocab.length >= 200, key:'vocab200', text:'200 Vocabulary tercapai!', metric:()=>vocab.length, target:200 },
  { check: () => notes.length >= 50, key:'notes50', text:'50 Catatan tercapai!', metric:()=>notes.length, target:50 },
  { check: () => notes.length >= 100, key:'notes100', text:'100 Catatan tercapai!', metric:()=>notes.length, target:100 },
  { check: () => Object.values(roadmaps).some(r=>r.progress>=100), key:'roadmap100', text:'1 Roadmap selesai 100%!', metric:()=>Math.max(0,...Object.values(roadmaps).map(r=>r.progress)), target:100 },
  { check: () => grammarTotalAnswered >= 50, key:'quiz50', text:'50 Quiz grammar diselesaikan!', metric:()=>grammarTotalAnswered, target:50 },
  { check: () => studyCases.length >= 10, key:'cases10', text:'10 Study Case dikoleksi!', metric:()=>studyCases.length, target:10 },
];
function checkMilestones() {
  MILESTONE_THRESHOLDS.forEach(m => {
    if(m.check() && !milestoneLog.some(l=>l.key===m.key)) {
      milestoneLog.unshift({ id:Date.now()+Math.random(), key:m.key, text:m.text, date: new Date().toLocaleDateString('id-ID', {day:'numeric',month:'long',year:'numeric'}) });
      showToast('🎉 Milestone tercapai: ' + m.text, 'success');
    }
  });
}

function todayKey(offset=0) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return d.toISOString().slice(0,10);
}
function logActivity(weight=1, minutes=2) {
  const k = todayKey(0);
  activityLog[k] = (activityLog[k]||0) + weight;
  totalMinutesSpent += minutes;
}

