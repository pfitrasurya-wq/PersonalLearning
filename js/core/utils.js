// Utilitas UI (tema, animasi, notifikasi, profil, toast, modal, XP, navigasi) & pencarian global
// ===================== UTILS =====================
function toggleDarkMode(el) {
  el.classList.toggle('on');
  el.querySelector('.toggle-thumb').style.left = el.classList.contains('on') ? '20px' : '2px';
  document.documentElement.classList.toggle('dark', el.classList.contains('on'));
  showToast(el.classList.contains('on') ? 'Mode gelap diaktifkan 🌙' : 'Mode gelap dimatikan ☀️', 'default');
  if(typeof syncSave === 'function') syncSave(false);
}

function toggleAnim(el) {
  el.classList.toggle('on');
  el.querySelector('.toggle-thumb').style.left = el.classList.contains('on') ? '20px' : '2px';
  animEnabled = el.classList.contains('on');
  document.documentElement.classList.toggle('no-anim', !animEnabled);
  showToast(animEnabled ? 'Animasi diaktifkan ✨' : 'Animasi dimatikan', 'default');
  if(typeof syncSave === 'function') syncSave(false);
}

function toggleNotif(el) {
  el.classList.toggle('on');
  el.querySelector('.toggle-thumb').style.left = el.classList.contains('on') ? '20px' : '2px';
  notifEnabled = el.classList.contains('on');
  if(notifEnabled && typeof Notification !== 'undefined' && Notification.permission === 'default') {
    Notification.requestPermission();
  }
  updateReminderStatusText();
  showToast(notifEnabled ? 'Notifikasi harian diaktifkan 🔔' : 'Notifikasi harian dimatikan', 'default');
  if(typeof syncSave === 'function') syncSave(false);
}

function updateReminderTime(val) {
  reminderTime = val;
  updateReminderStatusText();
  showToast('Waktu pengingat diatur ke ' + val, 'success');
  if(typeof syncSave === 'function') syncSave(false);
}

function updateReminderStatusText() {
  const el = document.getElementById('reminderStatus');
  if(el) el.textContent = notifEnabled ? `Pengingat aktif setiap pukul ${reminderTime}` : 'Pengingat sedang dimatikan';
}

function updateVocabTarget(val) {
  vocabDailyTarget = Math.max(1, parseInt(val) || 10);
  updateVocabTargetStatusText();
  showToast('Target vocabulary harian diatur ke ' + vocabDailyTarget + ' kata', 'success');
  if(typeof syncSave === 'function') syncSave(false);
}

function updateVocabTargetStatusText() {
  const el = document.getElementById('vocabTargetStatus');
  const today = vocabAddedDates[todayKey(0)] || 0;
  if(el) el.textContent = `${today}/${vocabDailyTarget} kata hari ini`;
}

function refreshSettingsUI() {
  const dt = document.getElementById('darkModeToggle');
  if(dt) { dt.classList.toggle('on', document.documentElement.classList.contains('dark')); dt.querySelector('.toggle-thumb').style.left = document.documentElement.classList.contains('dark') ? '20px':'2px'; }
  const at = document.getElementById('animToggle');
  if(at) { at.classList.toggle('on', animEnabled); at.querySelector('.toggle-thumb').style.left = animEnabled ? '20px':'2px'; }
  const nt = document.getElementById('notifToggle');
  if(nt) { nt.classList.toggle('on', notifEnabled); nt.querySelector('.toggle-thumb').style.left = notifEnabled ? '20px':'2px'; }
  const rti = document.getElementById('reminderTimeInput'); if(rti) rti.value = reminderTime;
  const vti = document.getElementById('vocabTargetInput'); if(vti) vti.value = vocabDailyTarget;
  document.documentElement.classList.toggle('no-anim', !animEnabled);
  updateReminderStatusText();
  updateVocabTargetStatusText();
  // Profile fields
  const dni = document.getElementById('displayNameInput'); if(dni) dni.value = displayName;
  const bi = document.getElementById('bioInput'); if(bi) bi.value = bio;
  applyDisplayNameToUI();
}

function applyDisplayNameToUI() {
  const shown = displayName || currentUsername;
  const pe = document.getElementById('profileUsername'); if(pe) pe.textContent = shown;
  const sn = document.getElementById('sidebarUserName'); if(sn) sn.textContent = shown;
}

function saveProfile() {
  displayName = document.getElementById('displayNameInput').value.trim();
  bio = document.getElementById('bioInput').value.trim();
  applyDisplayNameToUI();
  showToast('Profil berhasil disimpan! ✅', 'success');
  if(typeof syncSave === 'function') syncSave(false);
}

// Check every 30s whether it's time for the daily reminder (only while tab is open)
setInterval(() => {
  if(!notifEnabled) return;
  const now = new Date();
  const nowHHMM = String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0');
  const tk = todayKey(0);
  if(nowHHMM === reminderTime && !reminderFiredDates[tk]) {
    reminderFiredDates[tk] = true;
    const msg = '📚 Waktu belajar harian kamu! Yuk buka PLOS dan lanjutkan progress belajarmu.';
    if(typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      try { new Notification('PLOS - Waktu Belajar! ⏰', { body: msg }); } catch(e) {}
    }
    showToast(msg, 'default');
  }
}, 30000);
function showToast(msg, type='default') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const icons = { success:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>', error:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>', default:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>' };
  t.innerHTML = (icons[type]||icons.default) + msg;
  c.appendChild(t);
  setTimeout(() => { t.style.animation='slideOut 0.3s ease forwards'; setTimeout(()=>t.remove(),300); }, 3000);
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
document.addEventListener('click', e => { if (e.target.classList && e.target.classList.contains('modal-backdrop')) e.target.classList.remove('open'); });

function addXP(amount) {
  xp += amount;
  document.getElementById('xpDisplay').textContent = xp.toLocaleString() + ' XP';
  document.getElementById('xpCurrent').textContent = xp.toLocaleString() + ' XP';
  document.getElementById('statXP').textContent = xp.toLocaleString();
  const pct = Math.min((xp / 2000) * 100, 100);
  document.getElementById('xpFill').style.width = pct + '%';
  showToast(`+${amount} XP diperoleh! 🎉`, 'success');
  logActivity(1, Math.max(2, Math.round(amount/3)));
  recalcAchievements();
  if(typeof syncSave === 'function') syncSave(false);
}

const pageTitles = { dashboard:'Dashboard', knowledge:'Knowledge Base', tasks:'Task Management', roadmap:'Roadmap Learning', goals:'Goals', vocabulary:'Vocabulary Manager', games:'Language Games', grammar:'Grammar Practice', studycases:'Study Case Generator', projects:'Mini Projects', portfolio:'Portfolio', resources:'Resource Manager', analytics:'Analytics', achievements:'Achievements', settings:'Settings' };

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (page) page.classList.add('active');
  document.getElementById('pageTitle').textContent = pageTitles[id] || id;
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => { if(item.getAttribute('onclick')&&item.getAttribute('onclick').includes("'"+id+"'")) item.classList.add('active'); });
  if (id === 'grammar') initGrammar();
  if (id === 'analytics') renderAnalytics();
  if (id === 'achievements') renderAchievements();
  if (id === 'dashboard') initDashboard();
  if (id === 'secondbrain') renderJournal();
}


// ===================== SEARCH =====================
function getActivePageId() {
  const el = document.querySelector('.page.active');
  return el ? el.id.replace('page-','') : '';
}
function closeSearchDropdown() {
  const dd = document.getElementById('globalSearchResults');
  if(dd) dd.style.display = 'none';
}
document.addEventListener('click', (e)=>{
  if(!e.target.closest('.topbar-search')) closeSearchDropdown();
});

function handleSearch(val) {
  const dd = document.getElementById('globalSearchResults');
  if(!val.trim()) { dd.style.display='none'; return; }
  const q = val.toLowerCase();
  const results = [];
  notes.forEach(n=>{ if(n.title.toLowerCase().includes(q)||n.content.toLowerCase().includes(q)) results.push({type:'Catatan',icon:'📝',label:n.title,page:'knowledge'}); });
  tasks.forEach(t=>{ if(t.title.toLowerCase().includes(q)) results.push({type:'Tugas',icon:'✅',label:t.title,page:'tasks'}); });
  vocab.forEach(v=>{ if(v.word.toLowerCase().includes(q)||v.meaning.toLowerCase().includes(q)) results.push({type:'Vocabulary',icon:'📚',label:v.word+' — '+v.meaning,page:'vocabulary'}); });
  goals.forEach(g=>{ if(g.name.toLowerCase().includes(q)) results.push({type:'Goal',icon:'🎯',label:g.name,page:'goals'}); });
  resources.forEach(r=>{ if(r.name.toLowerCase().includes(q)) results.push({type:'Resource',icon:'🔗',label:r.name,page:'resources'}); });
  studyCases.forEach(sc=>{ if(sc.title.toLowerCase().includes(q)) results.push({type:'Study Case',icon:'💡',label:sc.title,page:'studycases'}); });
  Object.values(roadmaps).forEach(rm=>{ rm.skills.forEach(s=>{ if(s.name.toLowerCase().includes(q)) results.push({type:'Skill',icon:'🗺️',label:s.name+' ('+rm.name+')',page:'roadmap'}); }); });
  // Prioritize matches from whichever page the user is currently on
  const pageTypeMap = { tasks:'Tugas', knowledge:'Catatan', vocabulary:'Vocabulary', goals:'Goal', resources:'Resource', studycases:'Study Case', roadmap:'Skill' };





   
  const priorityType = pageTypeMap[getActivePageId()];
  if(priorityType) results.sort((a,b)=> (a.type===priorityType?-1:0) - (b.type===priorityType?-1:0));
  const limited = results.slice(0,8);
  if(limited.length===0) { dd.innerHTML = '<div style="padding:10px;font-size:12px;color:var(--text-muted);">Tidak ada hasil untuk "'+val.replace(/</g,'')+'"</div>'; dd.style.display='block'; return; }
  dd.innerHTML = limited.map(r=>`<div style="padding:8px 10px;border-radius:6px;cursor:pointer;font-size:12px;color:var(--text);" onmouseover="this.style.background='var(--accent-light)'" onmouseout="this.style.background='transparent'" onclick="goToSearchResult('${r.page}')">
    <span class="badge gray" style="font-size:9px;margin-right:6px;">${r.icon} ${r.type}</span>${r.label}
  </div>`).join('');
  dd.style.display = 'block';
}

function goToSearchResult(page) {
  showPage(page);
  closeSearchDropdown();
  document.getElementById('globalSearch').value = '';
}

function showNotif() { showToast('3 misi harian belum selesai! 🎯', 'default'); }

