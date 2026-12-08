// Autentikasi pengguna (login, logout, seed akun) & bootstrap aplikasi
// ===================== AUTH / LOGIN =====================
let appBooted = false;
let isProvisioning = false;
const SEED_USERS = [
  { username:'5240311055', password:'realmadrid' },
  { username:'5240311063', password:'rasyid123' },
  { username:'5240311042', password:'apri123' },
  { username:'5240311038', password:'yoga123' },
  { username:'5240311069', password:'reyes123' },
  { username:'5240311066', password:'irsyad123' },
];

async function setupAccounts() {
  const infoEl = document.getElementById('loginInfo');
  const errEl = document.getElementById('loginError');
  if(errEl) errEl.style.display = 'none';
  if(!auth) { if(infoEl){infoEl.style.display='block';infoEl.textContent='Firebase belum siap, coba refresh halaman.';} return; }
  const btn = document.getElementById('setupBtn');
  isProvisioning = true;
  if(btn) btn.textContent = 'Menyiapkan akun, mohon tunggu...';
  let created = 0, exists = 0, failed = 0;
  for(const u of SEED_USERS) {
    try {
      await auth.createUserWithEmailAndPassword(u.username + AUTH_DOMAIN_SUFFIX, u.password);
      created++;
    } catch(e) {
      if(e.code === 'auth/email-already-in-use') exists++;
      else failed++;
    }
  }
  try { await auth.signOut(); } catch(e) {}
  isProvisioning = false;
  if(btn) btn.textContent = 'Setup akun pertama kali (jalankan sekali saja)';
  if(infoEl) {
    infoEl.style.display = 'block';
    infoEl.textContent = `Setup selesai — ${created} akun baru dibuat, ${exists} sudah ada sebelumnya${failed?', '+failed+' gagal':''}. Sekarang silakan login dengan username & password kamu.`;
  }
}

function bootApp() {
  if(appBooted) return;
  appBooted = true;
  document.getElementById('loginScreen').style.display = 'none';
  document.getElementById('appRoot').style.display = '';
  if(auth && auth.currentUser) {
    const uname = auth.currentUser.email.replace(AUTH_DOMAIN_SUFFIX, '');
    currentUsername = uname;
    docRef = db.collection('plos').doc(uname); // each user gets their own isolated document
    const initials = uname.slice(-2).toUpperCase();
    const pe = document.getElementById('profileUsername'); if(pe) pe.textContent = uname;
    const pem = document.getElementById('profileEmail'); if(pem) pem.textContent = 'Username: ' + uname;
    const pa = document.getElementById('profileAvatar'); if(pa) pa.textContent = initials;
    const ta = document.getElementById('topbarAvatar'); if(ta) ta.textContent = initials;
    const sa = document.getElementById('sidebarAvatar'); if(sa) sa.textContent = initials;
    const sn = document.getElementById('sidebarUserName'); if(sn) sn.textContent = uname;
  }
  initDashboard();
  refreshSettingsUI();
  renderNotes();
  renderTasks();
  renderRoadmap();
  renderGoals();
  renderVocab();
  renderStudyCases();
  renderProjects();
  renderPortfolio();
  renderResources();
  renderAchievements();
  initGrammar();
  setTimeout(renderAnalytics, 100);
  startSync();
}

function loginUser() {
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errEl = document.getElementById('loginError');
  errEl.style.display = 'none';
  if(!username || !password) { errEl.textContent = 'Username dan password wajib diisi.'; errEl.style.display='block'; return; }
  if(!auth) { errEl.textContent = 'Firebase belum siap, coba refresh halaman.'; errEl.style.display='block'; return; }
  const btn = document.getElementById('loginBtn');
  btn.disabled = true; btn.textContent = 'Memproses...';
  auth.signInWithEmailAndPassword(username + AUTH_DOMAIN_SUFFIX, password)
    .then(() => { bootApp(); })
    .catch(err => {
      btn.disabled = false; btn.textContent = 'Masuk';
      let msg = 'Login gagal. Periksa username/password.';
      if(err.code === 'auth/user-not-found') msg = 'Username belum terdaftar. Buat akunnya dulu di Firebase Console → Authentication.';
      if(err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') msg = 'Password salah.';
      if(err.code === 'auth/too-many-requests') msg = 'Terlalu banyak percobaan, coba lagi nanti.';
      errEl.textContent = msg;
      errEl.style.display = 'block';
    });
}

function logoutUser() {
  if(!confirm('Yakin ingin logout?')) return;
  if(auth) auth.signOut();
  appBooted = false;
  document.getElementById('appRoot').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('loginPassword').value = '';
  showToast('Berhasil logout', 'success');
}

function initAuth() {
  if(auth) {
    auth.onAuthStateChanged(user => {
      if(isProvisioning) return;
      if(user) { bootApp(); }
    });
  }
}
