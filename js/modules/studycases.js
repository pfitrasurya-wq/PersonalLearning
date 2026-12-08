// Modul Study Case Generator: daftar studi kasus, generator prosedural, dan ekspor PDF/Word
// ===================== STUDY CASES =====================
const aiCases = [
  // ---- Programming ----
  { badge:'education', label:'Programming · Beginner', subject:'programming', difficulty:1, title:'Aplikasi Kalkulator Sederhana dengan Java', bg:'Kamu baru belajar Java dan ingin membuat program kalkulator sederhana untuk latihan dasar logika & input/output.', problem:'Buat program console yang menerima 2 angka dan operator (+,-,*,/) lalu menampilkan hasilnya.', req:'Gunakan Scanner untuk input, switch-case untuk operator, validasi pembagian dengan 0.', output:'Program console Java yang berjalan dan menangani input tidak valid.', skills:['Java','Logika Dasar','Input/Output'] },
  { badge:'finance', label:'Finance · AI', subject:'programming', difficulty:3, title:'Sistem Pembayaran Digital untuk Koperasi', bg:'Koperasi mahasiswa universitas ingin sistem pembayaran digital untuk kasir dan laporan keuangan bulanan yang bisa diakses multi-device.', problem:'Buat REST API dengan Spring Boot untuk kelola transaksi, neraca keuangan, dan export laporan PDF. JWT Auth untuk kasir.', req:'Endpoint produk, transaksi, laporan. Validasi input. Unit testing.', output:'REST API terdokumentasi, bisa diuji dengan Postman.', skills:['Java','OOP','MySQL','REST API','Spring Boot','JWT'] },
  { badge:'education', label:'EdTech · AI', subject:'programming', difficulty:2, title:'Aplikasi Android Catatan Kuliah dengan Cloud Sync', bg:'Mahasiswa membutuhkan aplikasi Android untuk mencatat dan menyinkronkan catatan kuliah ke server.', problem:'Buat aplikasi Android dengan Kotlin, Room DB untuk penyimpanan lokal, dan integrasi REST API untuk sinkronisasi.', req:'CRUD catatan lokal. Sync ke server. Search & filter. Offline mode.', output:'APK Android yang bisa diinstall dan ditest di emulator.', skills:['Kotlin','Android','Room DB','REST API','MVVM'] },
  { badge:'healthcare', label:'HealthTech · AI', subject:'programming', difficulty:3, title:'API Manajemen Jadwal Dokter untuk Klinik', bg:'Klinik kesehatan kampus butuh sistem digital untuk manajemen jadwal dokter dan reservasi pasien.', problem:'Rancang REST API dengan Spring Boot untuk manajemen jadwal dan reservasi. Gunakan Repository dan Service Layer.', req:'Jadwal dokter, reservasi pasien, notifikasi email, laporan harian.', output:'REST API yang bisa handle 100+ request/detik.', skills:['Java','OOP','MySQL','REST API','Clean Architecture'] },
  { badge:'ecommerce', label:'E-Commerce · AI', subject:'programming', difficulty:3, title:'Platform Marketplace Mini untuk UMKM Kampus', bg:'Komunitas wirausaha kampus ingin platform jual-beli produk mahasiswa secara digital.', problem:'Buat backend API untuk manajemen produk, order, dan pembayaran. Frontend Android untuk pembeli dan penjual.', req:'Multi-role (pembeli/penjual), cart, order tracking, payment gateway dummy.', output:'Full-stack aplikasi dengan backend API dan Android app.', skills:['Spring Boot','Android','MySQL','REST API','JWT','Kotlin'] },
  // ---- Bahasa Jepang ----
  { badge:'japanese', label:'Bahasa Jepang · Beginner', subject:'japanese', difficulty:1, title:'Menulis Perkenalan Diri (Jikoshoukai)', bg:'Kamu akan ikut program pertukaran pelajar ke Jepang dan diminta memperkenalkan diri singkat di depan kelas baru.', problem:'Susun teks perkenalan diri (jikoshoukai) memakai partikel dasar dan kosakata level N5.', req:'Sebutkan nama, asal, hobi, dan alasan belajar bahasa Jepang, minimal 5 kalimat.', output:'Teks jikoshoukai dalam hiragana + romaji yang siap dibacakan.', skills:['Hiragana','Partikel Dasar','Vocabulary N5'] },
  { badge:'japanese', label:'Bahasa Jepang · Intermediate', subject:'japanese', difficulty:2, title:'Menulis Email Formal Izin Tidak Masuk Kerja', bg:'Kamu sedang magang di perusahaan Jepang dan harus izin sakit lewat email kepada atasan.', problem:'Tulis email formal menggunakan keigo yang sopan dan sesuai etika bisnis Jepang.', req:'Gunakan keigo, struktur email bisnis Jepang (salam, isi, penutup), sampaikan alasan & rencana kerja.', output:'Email lengkap dalam bahasa Jepang formal siap dikirim.', skills:['Keigo','Grammar N4','Email Bisnis'] },
  { badge:'japanese', label:'Bahasa Jepang · Advanced', subject:'japanese', difficulty:3, title:'Menerjemahkan Artikel Berita Teknologi Jepang', bg:'Kamu diminta menerjemahkan artikel singkat tentang perkembangan teknologi dari media berita Jepang ke Bahasa Indonesia.', problem:'Terjemahkan dengan akurat sambil menjaga nuansa formal media berita.', req:'Pahami kanji setingkat N3, idiom umum, dan struktur kalimat kompleks.', output:'Hasil terjemahan lengkap + daftar kosakata sulit dan artinya.', skills:['Kanji N3','Reading Comprehension','Translation'] },
  // ---- Bahasa Inggris ----
  { badge:'english', label:'Bahasa Inggris · Beginner', subject:'english', difficulty:1, title:'Self Introduction for a Job Interview', bg:'Ini adalah interview kerja pertamamu, dan recruiter meminta kamu memperkenalkan diri dalam bahasa Inggris.', problem:'Susun jawaban natural untuk pertanyaan "Tell me about yourself" dengan percaya diri.', req:'Minimal 5 kalimat, gunakan present simple/past simple dengan benar, hindari terjemahan literal dari Bahasa Indonesia.', output:'Skrip jawaban interview yang siap dilatih dan dihafalkan intinya.', skills:['Grammar Dasar','Speaking','Vocabulary'] },
  { badge:'english', label:'Bahasa Inggris · Intermediate', subject:'english', difficulty:2, title:'Writing a Professional Complaint Email', bg:'Produk yang kamu beli secara online rusak, dan kamu harus mengirim komplain ke customer service luar negeri.', problem:'Tulis email komplain yang sopan namun tegas, meminta refund atau penggantian barang.', req:'Gunakan formal tone, past tense, dan minimal satu conditional sentence.', output:'Email komplain lengkap dalam bahasa Inggris formal.', skills:['Formal Writing','Tenses','Business English'] },
  { badge:'english', label:'Bahasa Inggris · Advanced', subject:'english', difficulty:3, title:'Presenting Project Results to an International Team', bg:'Kamu harus mempresentasikan hasil project ke tim internasional lewat video call.', problem:'Susun naskah presentasi yang persuasif, didukung data, dan mengantisipasi pertanyaan tim.', req:'Struktur intro-body-conclusion, gunakan transition words, simulasikan sesi Q&A.', output:'Naskah presentasi lengkap + 3 kemungkinan pertanyaan beserta jawabannya.', skills:['Public Speaking','Advanced Grammar','Business English'] },
];

let scGenCount = 0;
let scFilter = 'all';
const badgeEmojiMap = { finance:'💰', education:'📚', healthcare:'🏥', ecommerce:'🛒', japanese:'🌸', english:'🇬🇧' };
const badgeColorMap = { finance:'green', education:'blue', healthcare:'red', ecommerce:'purple', japanese:'pink', english:'teal' };
const difficultyStars = { 1:'⭐ Beginner', 2:'⭐⭐ Intermediate', 3:'⭐⭐⭐ Advanced' };

function filterStudyCases(val, el) {
  scFilter = val;
  document.querySelectorAll('#scFilterTabs .filter-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  renderStudyCases();
}

function renderStudyCases() {
  const list = document.getElementById('scList');
  let filtered = studyCases;
  if(scFilter !== 'all') filtered = filtered.filter(sc => (sc.subject||'programming') === scFilter);
  if(filtered.length === 0) { list.innerHTML = '<div class="empty"><div class="empty-title">Belum ada study case di kategori ini</div><div class="empty-sub">Coba generate study case baru dengan filter di atas</div></div>'; return; }
  list.innerHTML = filtered.map((sc)=>{
    const i = studyCases.indexOf(sc);
    return `<div class="sc-card">
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:6px;">
      <span class="badge ${badgeColorMap[sc.badge]||'gray'}">${badgeEmojiMap[sc.badge]||'📌'} ${sc.label||sc.badge}</span>
      <span class="badge yellow">${difficultyStars[sc.difficulty]||'⭐ Beginner'}</span>
    </div>
    <div class="sc-title">${sc.title}</div>
    <div class="sc-section-title">Background</div><div class="sc-text">${sc.bg}</div>
    <div class="sc-divider"></div>
    <div class="sc-section-title">Problem Statement</div><div class="sc-text">${sc.problem}</div>
    <div class="sc-section-title">Requirements</div><div class="sc-text">${sc.req}</div>
    <div class="sc-section-title">Required Skills</div>
    <div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:4px;">${(sc.skills||[]).map(s=>`<span class="tag">${s}</span>`).join('')}</div>
    <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn-outline" style="font-size:12px;" onclick="showToast('Studi kasus disimpan!','success')">💾 Simpan</button>
      <button class="btn-outline" style="font-size:12px;" onclick="exportStudyCasePDF(${i})">📄 Export PDF</button>
      <button class="btn-outline" style="font-size:12px;" onclick="exportStudyCaseWord(${i})">📝 Export Word</button>
    </div>
  </div>`;
  }).join('');
}

// ----- Procedural Study Case Generator (combines context + task templates = many more variations) -----
const caseTemplates = {
  programming: {
    contexts: ['sebuah startup fintech di Jakarta','UMKM kuliner di Bandung','klinik kesehatan kampus','komunitas wirausaha mahasiswa','perusahaan logistik regional','sekolah online untuk anak-anak','koperasi simpan pinjam desa','platform donasi sosial','toko buku daring lokal','organisasi event kampus'],
    tasks: {
      1: [
        {t:'Program Konversi Suhu', p:'membuat program konversi suhu (Celsius-Fahrenheit-Kelvin)', skills:['Java','Logika Dasar']},
        {t:'Program Penghitung Nilai Rata-rata', p:'membuat program penghitung nilai rata-rata dan grade siswa', skills:['Java','Array','Kondisional']},
        {t:'Program Pengecek Bilangan Prima', p:'membuat program pengecek bilangan prima dan FPB/KPK', skills:['Java','Logika Dasar','Looping']},
        {t:'To-Do List Console Sederhana', p:'membuat to-do list berbasis console dengan tambah/hapus tugas', skills:['Java','Array','Input Output']},
        {t:'Program Konversi Mata Uang', p:'membuat program konversi mata uang sederhana dengan kurs tetap', skills:['Java','Logika Dasar']},
      ],
      2: [
        {t:'Sistem CRUD Anggota', p:'membuat sistem CRUD data anggota dengan koneksi MySQL', skills:['Java','OOP','MySQL','JDBC']},
        {t:'Aplikasi Android Pencatat Pengeluaran', p:'membuat aplikasi Android pencatat pengeluaran harian dengan grafik', skills:['Kotlin','Android','Room DB']},
        {t:'REST API Manajemen Produk', p:'membuat REST API sederhana untuk manajemen stok produk', skills:['Java','Spring Boot','REST API']},
        {t:'Sistem Login & Validasi', p:'membuat sistem login dengan validasi input dan hash password', skills:['Java','OOP','Security Basic']},
        {t:'Aplikasi Android Catatan Kuliah', p:'membuat aplikasi Android pencatat materi kuliah dengan pencarian', skills:['Kotlin','Android','Room DB']},
      ],
      3: [
        {t:'REST API dengan JWT & Role-Based Access', p:'membuat REST API dengan autentikasi JWT dan kontrol akses berbasis role', skills:['Spring Boot','JWT','REST API','MySQL']},
        {t:'Aplikasi Android MVVM Terintegrasi API', p:'membuat aplikasi Android dengan arsitektur MVVM yang terhubung ke REST API', skills:['Kotlin','Android','MVVM','Room DB','REST API']},
        {t:'Sistem Microservices Sederhana', p:'membuat dua microservices yang saling berkomunikasi via REST', skills:['Spring Boot','REST API','Docker']},
        {t:'Dashboard Admin dengan Export Laporan', p:'membuat dashboard admin dengan laporan otomatis dan export PDF', skills:['Spring Boot','MySQL','REST API','PDF Generation']},
        {t:'Sistem Notifikasi Real-time', p:'membuat fitur notifikasi real-time dengan WebSocket pada aplikasi Android', skills:['Kotlin','Android','WebSocket','REST API']},
      ]
    }
  },
  japanese: {
    contexts: ['kamu adalah mahasiswa pertukaran di Jepang','kamu magang di perusahaan Jepang','kamu tinggal bersama keluarga Jepang (homestay)','kamu mengikuti klub bahasa Jepang di kampus','kamu berkomunikasi dengan teman pena dari Jepang','kamu bekerja part-time di restoran Jepang','kamu mengikuti tur wisata ke Jepang','kamu mengikuti kelas online bahasa Jepang'],
    tasks: {
      1: [
        {t:'Menulis Perkenalan Diri (Jikoshoukai)', p:'menyusun teks perkenalan diri singkat memakai partikel dasar', skills:['Hiragana','Partikel Dasar','Vocabulary N5']},
        {t:'Menulis Jadwal Harian Sederhana', p:'menjelaskan jadwal kegiatan harian memakai kosakata waktu', skills:['Partikel Waktu','Vocabulary N5','Kalimat Dasar']},
        {t:'Menanyakan Arah Jalan', p:'menyusun percakapan singkat menanyakan arah ke suatu tempat', skills:['Partikel Dasar','Vocabulary N5','Percakapan Dasar']},
        {t:'Memesan Makanan di Restoran', p:'menyusun percakapan sederhana memesan makanan di restoran', skills:['Vocabulary N5','Percakapan Dasar']},
      ],
      2: [
        {t:'Menulis Email Formal Izin Tidak Masuk', p:'menulis email formal memakai keigo untuk izin tidak masuk', skills:['Keigo','Grammar N4','Email Bisnis']},
        {t:'Menceritakan Pengalaman Liburan', p:'menceritakan pengalaman liburan memakai bentuk lampau dan te-form', skills:['Grammar N4','Te-form','Vocabulary N4']},
        {t:'Menulis Undangan Acara', p:'menyusun undangan acara semi-formal dengan struktur yang sopan', skills:['Grammar N4','Keigo Dasar','Vocabulary N4']},
        {t:'Menjelaskan Rencana Masa Depan', p:'menjelaskan rencana/cita-cita masa depan memakai bentuk niat (つもり/予定)', skills:['Grammar N4','Vocabulary N4']},
      ],
      3: [
        {t:'Menerjemahkan Artikel Berita', p:'menerjemahkan artikel berita teknologi dengan menjaga nuansa formal', skills:['Kanji N3','Reading Comprehension','Translation']},
        {t:'Menulis Esai Pendapat (Iken Bun)', p:'menyusun esai pendapat tentang isu sosial dengan struktur formal', skills:['Grammar N3','Kanji N3','Formal Writing']},
        {t:'Presentasi Bisnis dalam Bahasa Jepang', p:'menyusun naskah presentasi bisnis dengan keigo yang tepat', skills:['Keigo','Business Japanese','Grammar N3']},
        {t:'Menulis Surat Komplain Formal', p:'menulis surat komplain formal dengan bahasa sopan namun tegas', skills:['Keigo','Grammar N3','Formal Writing']},
      ]
    }
  },
  english: {
    contexts: ['kamu menghadiri interview kerja di perusahaan multinasional','kamu menjadi customer service untuk klien luar negeri','kamu mempresentasikan project ke tim internasional','kamu menulis blog post berbahasa Inggris','kamu mengikuti kelas online berbahasa Inggris','kamu menjadi tour guide untuk turis asing','kamu mengirim email kerja sama ke partner luar negeri','kamu mengikuti debat bahasa Inggris di kampus'],
    tasks: {
      1: [
        {t:'Self Introduction for a Job Interview', p:'menyusun jawaban natural untuk "tell me about yourself"', skills:['Grammar Dasar','Speaking','Vocabulary']},
        {t:'Writing a Simple Daily Routine', p:'menjelaskan rutinitas harian memakai present simple', skills:['Grammar Dasar','Vocabulary','Tenses']},
        {t:'Asking for Directions', p:'menyusun percakapan singkat menanyakan arah ke suatu tempat', skills:['Grammar Dasar','Speaking','Vocabulary']},
        {t:'Ordering Food at a Restaurant', p:'menyusun percakapan sederhana memesan makanan di restoran', skills:['Grammar Dasar','Vocabulary']},
      ],
      2: [
        {t:'Writing a Professional Complaint Email', p:'menulis email komplain sopan namun tegas ke customer service', skills:['Formal Writing','Tenses','Business English']},
        {t:'Describing Past Experiences', p:'menceritakan pengalaman masa lalu memakai past simple & past continuous', skills:['Tenses','Vocabulary','Storytelling']},
        {t:'Writing a Short Blog Post', p:'menulis blog post pendek dengan struktur yang jelas', skills:['Formal Writing','Vocabulary','Grammar Menengah']},
        {t:'Giving Opinions in a Discussion', p:'menyusun argumen pendapat dengan transition words yang tepat', skills:['Grammar Menengah','Vocabulary','Speaking']},
      ],
      3: [
        {t:'Presenting Project Results to an International Team', p:'menyusun naskah presentasi persuasif dengan sesi Q&A', skills:['Public Speaking','Advanced Grammar','Business English']},
        {t:'Writing a Formal Business Proposal', p:'menulis proposal bisnis formal dengan struktur yang lengkap', skills:['Business English','Formal Writing','Advanced Grammar']},
        {t:'Negotiating a Business Deal', p:'menyusun dialog negosiasi bisnis yang persuasif dan sopan', skills:['Business English','Advanced Grammar','Speaking']},
        {t:'Writing an Argumentative Essay', p:'menulis esai argumentatif tentang isu kontroversial', skills:['Advanced Grammar','Formal Writing','Critical Thinking']},
      ]
    }
  }
};

function generateProceduralCase(subject, difficulty) {
  const tmpl = caseTemplates[subject];
  const context = tmpl.contexts[Math.floor(Math.random()*tmpl.contexts.length)];
  const taskPool = tmpl.tasks[difficulty];
  const task = taskPool[Math.floor(Math.random()*taskPool.length)];
  const badgeMap = { programming:['finance','education','healthcare','ecommerce'], japanese:['japanese'], english:['english'] };
  const badge = badgeMap[subject][Math.floor(Math.random()*badgeMap[subject].length)];
  const diffLabel = {1:'Beginner',2:'Intermediate',3:'Advanced'}[difficulty];
  const subjLabel = {programming:'Programming',japanese:'Bahasa Jepang',english:'Bahasa Inggris'}[subject];
  const isProgramming = subject === 'programming';
  return {
    badge, label: subjLabel+' · '+diffLabel, subject, difficulty,
    title: task.t,
    bg: isProgramming ? `Ada permintaan dari ${context} untuk ${task.p}.` : `Skenario: ${context}.`,
    problem: isProgramming ? `Rancang solusi untuk ${task.p}, sesuaikan dengan kebutuhan dari ${context}.` : `Latihan: ${task.p}.`,
    req: 'Fokus skill yang dilatih: ' + task.skills.join(', ') + '. Sesuaikan kompleksitas dengan level ' + diffLabel + '.',
    output: isProgramming ? 'Program/aplikasi yang berjalan sesuai requirement di atas, beserta penjelasan logikanya.' : 'Tulisan/dialog lengkap dalam bahasa target sesuai skenario di atas.',
    skills: task.skills,
  };
}

function generateStudyCase() {
  const loading = document.getElementById('aiTyping');
  loading.classList.add('show');
  const wantSubject = document.getElementById('scGenSubject').value;
  const wantDifficulty = document.getElementById('scGenDifficulty').value;
  const subjects = ['programming','japanese','english'];
  const finalSubject = wantSubject==='any' ? subjects[Math.floor(Math.random()*subjects.length)] : wantSubject;
  const finalDifficulty = wantDifficulty==='any' ? (Math.floor(Math.random()*3)+1) : parseInt(wantDifficulty);
  setTimeout(() => {
    loading.classList.remove('show');
    // 30% chance pull from hand-curated showcase cases, 70% procedural for maximum variety
    let sc;
    const curatedPool = aiCases.filter(c => c.subject===finalSubject && c.difficulty===finalDifficulty);
    if(curatedPool.length && Math.random() < 0.3) {
      sc = curatedPool[Math.floor(Math.random()*curatedPool.length)];
    } else {
      sc = generateProceduralCase(finalSubject, finalDifficulty);
    }
    studyCases.unshift({...sc});
    scGenCount++;
    renderStudyCases();
    addXP(15);
  }, 2400);
}

// ----- Study Case Export (PDF via jsPDF, Word via HTML/.doc blob) -----
function exportStudyCasePDF(i) {
  const sc = studyCases[i];
  if(!sc) return;
  if(typeof window.jspdf === 'undefined') { showToast('Library PDF belum siap, coba lagi sebentar.', 'error'); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit:'pt', format:'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 50; let y = 60;
  doc.setFillColor(79,126,248); doc.rect(0,0,pageW,90,'F');
  doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(11);
  doc.text((sc.label||sc.badge||'Study Case').toUpperCase(), margin, 40);
  doc.setFontSize(18);
  doc.text(doc.splitTextToSize(sc.title, pageW-margin*2), margin, 65);
  y = 115; doc.setTextColor(20,20,20);
  const section = (title, text) => {
    doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.setTextColor(79,126,248);
    doc.text(title, margin, y); y += 16;
    doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(40,40,40);
    const lines = doc.splitTextToSize(text, pageW-margin*2);
    doc.text(lines, margin, y); y += lines.length*13 + 14;
    if(y > 720) { doc.addPage(); y = 50; }
  };
  section('BACKGROUND', sc.bg);
  section('PROBLEM STATEMENT', sc.problem);
  section('REQUIREMENTS', sc.req);
  section('EXPECTED OUTPUT', sc.output||'-');
  doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.setTextColor(79,126,248);
  doc.text('REQUIRED SKILLS', margin, y); y += 16;
  doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(40,40,40);
  doc.text((sc.skills||[]).join('  •  '), margin, y);
  doc.save(sc.title.replace(/[^a-z0-9]+/gi,'_').slice(0,50) + '.pdf');
  showToast('Study case diekspor ke PDF! 📄', 'success');
}

function exportStudyCaseWord(i) {
  const sc = studyCases[i];
  if(!sc) return;
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${sc.title}</title>
  <style>
    body{font-family:Calibri,Arial,sans-serif;color:#222;margin:40px;}
    h1{color:#4f7ef8;font-size:22px;margin-bottom:4px;}
    .badge{display:inline-block;background:#e8effe;color:#1d4ed8;padding:4px 12px;border-radius:14px;font-size:11px;font-weight:bold;margin-bottom:10px;}
    h2{font-size:14px;color:#4f7ef8;border-bottom:1px solid #4f7ef8;padding-bottom:3px;margin-top:22px;}
    p{font-size:13px;line-height:1.6;}
    .skills span{display:inline-block;background:#f3f4f6;border-radius:10px;padding:4px 10px;margin:2px;font-size:12px;}
  </style></head><body>
  <div class="badge">${(sc.label||sc.badge||'').toUpperCase()}</div>
  <h1>${sc.title}</h1>
  <h2>Background</h2><p>${sc.bg}</p>
  <h2>Problem Statement</h2><p>${sc.problem}</p>
  <h2>Requirements</h2><p>${sc.req}</p>
  <h2>Expected Output</h2><p>${sc.output||'-'}</p>
  <h2>Required Skills</h2><div class="skills">${(sc.skills||[]).map(s=>`<span>${s}</span>`).join('')}</div>
  </body></html>`;
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = sc.title.replace(/[^a-z0-9]+/gi,'_').slice(0,50) + '.doc';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Study case diekspor ke Word! 📝', 'success');
}

