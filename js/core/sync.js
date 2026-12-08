// Sinkronisasi real-time cloud dengan Firebase Firestore
const deviceId = 'dev_' + Math.random().toString(36).slice(2) + '_' + Date.now();
let lastAppliedTs = 0;
let syncInFlight = false;

function setSyncStatus(text, ok=true) {
  const el = document.getElementById('syncStatusText');
  if(el) el.textContent = text;
  const wrap = document.getElementById('syncStatus');
  if(wrap) wrap.style.opacity = ok ? '1' : '0.6';
}

function serializeState() {
  return {
    xp, notes, tasks, vocab, goals, projects, portfolio, resources, achievements,
    roadmaps, studyCases, missions, activityLog, grammarTotalAnswered, grammarTotalCorrect,
    totalMinutesSpent, scGenCount, darkMode: document.documentElement.classList.contains('dark'),
    notifEnabled, animEnabled, reminderTime, vocabDailyTarget, vocabAddedDates, currentRoadmap,
    displayName, bio,
    journalEntries, monthlyReviews, subjectMinutes, milestoneLog, customMilestones, careerTarget, skillLastTouched,
    semesterCourses, currentSemesterTab, grammarStatsByLang, timerFocusMinutes, timerBreakMinutes,
  };
}

function applyState(d) {
  if(!d) return;
  xp = d.xp ?? xp;
  notes = d.notes ?? notes;
  tasks = d.tasks ?? tasks;
  vocab = d.vocab ?? vocab;
  goals = d.goals ?? goals;
  projects = d.projects ?? projects;
  portfolio = d.portfolio ?? portfolio;
  resources = d.resources ?? resources;
  achievements = d.achievements ?? achievements;
  roadmaps = d.roadmaps ?? roadmaps;
  studyCases = d.studyCases ?? studyCases;
  missions = d.missions ?? missions;
  activityLog = d.activityLog ?? activityLog;
  grammarTotalAnswered = d.grammarTotalAnswered ?? grammarTotalAnswered;
  grammarTotalCorrect = d.grammarTotalCorrect ?? grammarTotalCorrect;
  totalMinutesSpent = d.totalMinutesSpent ?? totalMinutesSpent;
  scGenCount = d.scGenCount ?? scGenCount;
  notifEnabled = d.notifEnabled ?? notifEnabled;
  animEnabled = d.animEnabled ?? animEnabled;
  reminderTime = d.reminderTime ?? reminderTime;
  vocabDailyTarget = d.vocabDailyTarget ?? vocabDailyTarget;
  vocabAddedDates = d.vocabAddedDates ?? vocabAddedDates;
  currentRoadmap = d.currentRoadmap ?? currentRoadmap;
  displayName = d.displayName ?? displayName;
  bio = d.bio ?? bio;
  journalEntries = d.journalEntries ?? journalEntries;
  monthlyReviews = d.monthlyReviews ?? monthlyReviews;
  subjectMinutes = d.subjectMinutes ?? subjectMinutes;
  milestoneLog = d.milestoneLog ?? milestoneLog;
  customMilestones = d.customMilestones ?? customMilestones;
  semesterCourses = d.semesterCourses ?? semesterCourses;
  currentSemesterTab = d.currentSemesterTab ?? currentSemesterTab;
  grammarStatsByLang = d.grammarStatsByLang ?? grammarStatsByLang;
  timerFocusMinutes = d.timerFocusMinutes ?? timerFocusMinutes;
  timerBreakMinutes = d.timerBreakMinutes ?? timerBreakMinutes;
  careerTarget = d.careerTarget ?? careerTarget;
  skillLastTouched = d.skillLastTouched ?? skillLastTouched;
  if(typeof d.darkMode === 'boolean') {
    document.documentElement.classList.toggle('dark', d.darkMode);
    const toggle = document.getElementById('darkModeToggle');
    if(toggle) { toggle.classList.toggle('on', d.darkMode); toggle.querySelector('.toggle-thumb').style.left = d.darkMode ? '20px' : '2px'; }
  }
}

function rerenderAll() {
  document.getElementById('xpDisplay').textContent = xp.toLocaleString() + ' XP';
  document.getElementById('xpCurrent').textContent = xp.toLocaleString() + ' XP';
  document.getElementById('xpFill').style.width = Math.min((xp/2000)*100,100) + '%';
  refreshSettingsUI();
  checkMilestones();
  initDashboard();
  renderNotes(); renderTasks(); renderRoadmap(); renderGoals(); renderVocab();
  renderStudyCases(); renderProjects(); renderPortfolio(); renderResources();
  renderAchievements();
  const activePage = document.querySelector('.page.active');
  if(activePage && activePage.id === 'page-analytics') renderAnalytics();
}

async function syncSave(showStatus=true) {
  if(!docRef) { setSyncStatus('Firebase belum siap', false); return; }
  syncInFlight = true;
  if(showStatus) setSyncStatus('Menyimpan...');
  try {
    const ts = Date.now();
    await docRef.set({ ...serializeState(), ts, device: deviceId });
    lastAppliedTs = ts;
    setSyncStatus('Tersinkron ✓ (live)');
  } catch(e) {
    console.error(e);
    setSyncStatus('Gagal sinkron', false);
  }
  syncInFlight = false;
}

function manualSync() { syncSave(true); showToast('Sinkronisasi manual dijalankan 🔄','default'); }

async function startSync() {
  if(!docRef) { setSyncStatus('Firebase belum siap', false); return; }
  setSyncStatus('Menyambungkan...');
  try {
    const snap = await docRef.get();
    if(snap.exists) {
      const d = snap.data();
      applyState(d);
      lastAppliedTs = d.ts || Date.now();
      rerenderAll();
      setSyncStatus('Tersinkron ✓ (live)');
    } else {
      await syncSave(false);
      setSyncStatus('Data baru tersimpan ✓');
    }
  } catch(e) {
    console.error(e);
    setSyncStatus('Gagal konek Firebase', false);
  }
  // Real-time listener: pushes instantly when another device saves
  docRef.onSnapshot(snap => {
    if(!snap.exists) return;
    const d = snap.data();
    if(d.device !== deviceId && d.ts > lastAppliedTs) {
      applyState(d);
      lastAppliedTs = d.ts;
      rerenderAll();
      setSyncStatus('Tersinkron ✓ (live)');
      showToast('Data diperbarui dari device lain 🔄', 'default');
    }
  }, err => { console.error(err); setSyncStatus('Koneksi terputus', false); });
  // Safety-net autosave for mutations not explicitly wired to instant sync
  setInterval(()=>{ if(!syncInFlight) syncSave(false); }, 4000);
  window.addEventListener('beforeunload', ()=>{ try{ syncSave(false); }catch(e){} });
}

