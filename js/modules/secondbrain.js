// Modul Second Brain: journal, lupa/review, weakness, koneksi catatan, focus timer, semester, & karir
// ===================== SECOND BRAIN =====================
function switchSB(name, el) {
  document.querySelectorAll('#sbTabs .filter-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.querySelectorAll('.sb-section').forEach(s=>s.style.display='none');
  document.getElementById('sb-'+name).style.display='block';
  const renderers = { journal:renderJournal, forgot:renderForgot, weakness:renderWeakness, connection:renderConnection, monthly:renderMonthly, timer:renderFocusTimerSection, skillmap:renderSkillMap, milestone:renderMilestoneLog, inbox:renderInbox, career:renderCareerMode, portfolio:renderPortfolioScore };
  if(renderers[name]) renderers[name]();
}
function renderSecondBrainAll() { checkMilestones(); renderJournal(); }

// 1. Learning Journal
function saveJournal() {
  const learned = document.getElementById('jLearned').value.trim();
  if(!learned) { showToast('Isi dulu apa yang dipelajari hari ini!', 'error'); return; }
  journalEntries.unshift({
    id: Date.now(),
    date: new Date().toLocaleDateString('id-ID', {day:'numeric',month:'long',year:'numeric'}),
    learned, understood: document.getElementById('jUnderstood').value.trim(),
    notUnderstood: document.getElementById('jNotUnderstood').value.trim(),
    plan: document.getElementById('jPlan').value.trim(),
  });
  ['jLearned','jUnderstood','jNotUnderstood','jPlan'].forEach(id=>document.getElementById(id).value='');
  logActivity(2,10);
  renderJournal();
  showToast('Journal hari ini tersimpan! 📓', 'success');
  if(typeof syncSave==='function') syncSave(false);
}
function deleteJournal(id) { journalEntries = journalEntries.filter(j=>j.id!==id); renderJournal(); }
function renderJournal() {
  const el = document.getElementById('journalList');
  if(!el) return;
  if(journalEntries.length===0) { el.innerHTML = '<div class="empty"><div class="empty-title">Belum ada journal</div><div class="empty-sub">Mulai tulis journal belajar harianmu di atas</div></div>'; return; }
  el.innerHTML = journalEntries.map(j=>`<div class="card" style="margin-bottom:10px;">
    <div style="display:flex;justify-content:space-between;"><strong style="font-size:13px;">${j.date}</strong><span style="cursor:pointer;color:var(--danger);font-size:12px;" onclick="deleteJournal(${j.id})">🗑️</span></div>
    <div style="font-size:13px;margin-top:6px;"><strong>Belajar:</strong> ${j.learned}</div>
    ${j.understood?`<div style="font-size:13px;color:var(--success);"><strong>Dipahami:</strong> ${j.understood}</div>`:''}
    ${j.notUnderstood?`<div style="font-size:13px;color:var(--danger);"><strong>Belum dipahami:</strong> ${j.notUnderstood}</div>`:''}
    ${j.plan?`<div style="font-size:13px;color:var(--accent);"><strong>Rencana besok:</strong> ${j.plan}</div>`:''}
  </div>`).join('');
}

// 2. Aku Lupa Apa? (spaced repetition, grouped per roadmap/category)
function renderForgot() {
  const el = document.getElementById('forgotList');
  const grouped = {};
  Object.values(roadmaps).forEach(r=>r.skills.forEach(s=>{
    if(s.prog > 0) {
      const days = Math.floor((Date.now() - getSkillLastTouched(s.name)) / 86400000);
      if(days >= 3) {
        if(!grouped[r.name]) grouped[r.name] = [];
        grouped[r.name].push({ name:s.name, days });
      }
    }
  }));
  const groupNames = Object.keys(grouped);
  if(groupNames.length===0) { el.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada materi yang berisiko lupa. Semua masih fresh, atau belum mulai belajar skill apapun.</div>'; return; }
  el.innerHTML = groupNames.map(gname=>{
    const items = grouped[gname].sort((a,b)=>b.days-a.days);
    return `<div style="margin-bottom:14px;">
      <div style="font-size:12px;font-weight:700;color:var(--text);margin-bottom:6px;">📁 ${gname}</div>
      ${items.map(i=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;">
        <div style="font-size:13px;font-weight:600;">${i.name}</div>
        <div style="display:flex;gap:6px;align-items:center;">
          <span class="badge ${i.days>30?'red':i.days>14?'yellow':'gray'}">${i.days} hari lalu</span>
          <button class="btn-outline" style="font-size:10px;padding:3px 8px;" onclick="markSkillReviewed('${i.name.replace(/'/g,"\\'")}')">✓ Sudah Direview</button>
        </div>
      </div>`).join('')}
    </div>`;
  }).join('');
}
function markSkillReviewed(name) {
  touchSkill(name);
  renderForgot();
  showToast('Ditandai sudah direview: ' + name + ' ✓', 'success');
  if(typeof syncSave==='function') syncSave(false);
}

// 3. Weakness Detector (broken down per roadmap & per language, not just generic)
function renderWeakness() {
  const el = document.getElementById('weaknessList');
  const areas = [];
  const enStats = grammarStatsByLang.en || {correct:0,total:0};
  const jpStats = grammarStatsByLang.jp || {correct:0,total:0};
  areas.push({ name:'Grammar Inggris', pct: enStats.total>0 ? Math.round(enStats.correct/enStats.total*100) : 0, sub: enStats.total+' soal dijawab' });
  areas.push({ name:'Grammar Jepang', pct: jpStats.total>0 ? Math.round(jpStats.correct/jpStats.total*100) : 0, sub: jpStats.total+' soal dijawab' });
  const vocabEn = vocab.filter(v=>v.lang==='en').length, vocabJp = vocab.filter(v=>v.lang==='jp').length;
  areas.push({ name:'Vocabulary Inggris', pct: Math.min(100, vocabEn), sub: vocabEn+' kata' });
  areas.push({ name:'Vocabulary Jepang', pct: Math.min(100, vocabJp), sub: vocabJp+' kata' });
  Object.values(roadmaps).forEach(r=>{ recalcRoadmapProgress(r); areas.push({ name:r.name, pct:r.progress, sub:r.skills.length+' skill' }); });
  el.innerHTML = areas.map(a=>`<div style="margin-bottom:10px;"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>${a.name} <span style="color:var(--text-light);">· ${a.sub}</span></span><strong style="color:${a.pct<50?'var(--danger)':'var(--success)'}">${a.pct}%</strong></div><div class="progress-bar"><div class="progress-fill ${a.pct<50?'red':'green'}" style="width:${a.pct}%"></div></div></div>`).join('');
  const weakest = [...areas].filter(a=>a.sub!=='0 soal dijawab').sort((a,b)=>a.pct-b.pct).slice(0,2).map(a=>a.name);
  document.getElementById('weaknessSuggestion').textContent = weakest.length ? 'Fokus minggu ini: ' + weakest.join(' dan ') : 'Mulai isi data dulu (jawab quiz grammar, tambah vocab) biar bisa dideteksi.';
}

// 5. Knowledge Connection (tag clusters — feels like a real knowledge graph)
function renderConnection() {
  const el = document.getElementById('connectionList');
  if(notes.length===0) { el.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada catatan. Tambah catatan dengan tag yang sama untuk membentuk koneksi.</div>'; return; }
  const tagClusters = {};
  notes.forEach(n => (n.tags||[]).forEach(t => { if(!tagClusters[t]) tagClusters[t]=[]; tagClusters[t].push(n); }));
  const clusterTags = Object.keys(tagClusters).filter(t=>tagClusters[t].length>1);
  const orphanNotes = notes.filter(n => !(n.tags||[]).some(t=>clusterTags.includes(t)));
  let html = '';
  if(clusterTags.length) {
    html += clusterTags.map(t=>`<div style="margin-bottom:14px;">
      <div style="font-size:12px;font-weight:700;color:var(--accent);margin-bottom:6px;">🔗 #${t} (${tagClusters[t].length} catatan terhubung)</div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;">${tagClusters[t].map(n=>`<span class="tag" style="cursor:pointer;" onclick="showPage('knowledge');editNote(${n.id})">${n.title}</span>`).join('')}</div>
    </div>`).join('');
  }
  if(orphanNotes.length) {
    html += `<div style="margin-top:10px;"><div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:6px;">📄 Belum terhubung ke catatan lain</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">${orphanNotes.map(n=>`<span class="tag" style="cursor:pointer;" onclick="showPage('knowledge');editNote(${n.id})">${n.title}</span>`).join('')}</div>
    <div style="font-size:11px;color:var(--text-light);margin-top:6px;">Tambah tag yang sama ke beberapa catatan supaya saling terhubung.</div></div>`;
  }
  el.innerHTML = html;
}

// 4. Catatan → Quiz Otomatis (called from Knowledge Base note card)
function generateQuizFromNote(id) {
  const n = notes.find(n=>n.id===id);
  if(!n) return;
  const sentences = n.content.split(/[.!?。]/).map(s=>s.trim()).filter(s=>s.length>10);
  if(sentences.length===0) { showToast('Catatan terlalu pendek untuk dibuat quiz.', 'error'); return; }
  const q1 = `Apa inti dari catatan "${n.title}"?`;
  const ans = sentences[0];
  alert(`📝 Quiz dari catatan "${n.title}"\n\nQ: ${q1}\n\nJawaban (sembunyikan dulu, coba jawab sendiri):\n${ans}`);
  addXP(5);
}

// 6. Monthly Review
function renderMonthly() {
  const now = new Date();
  const monthKey = now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  const monthNames = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  document.getElementById('monthlyTitle').textContent = `🏆 Monthly Review — ${monthNames[now.getMonth()]} ${now.getFullYear()}`;
  document.getElementById('mrNotes').textContent = notes.length;
  document.getElementById('mrVocab').textContent = vocab.length;
  document.getElementById('mrQuiz').textContent = grammarTotalAnswered;
  document.getElementById('mrCases').textContent = studyCases.length;
  const saved = monthlyReviews[monthKey] || {};
  document.getElementById('mrAchievement').value = saved.achievement || '';
  document.getElementById('mrImprove').value = saved.improve || '';
}
function saveMonthlyReview() {
  const now = new Date();
  const monthKey = now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  monthlyReviews[monthKey] = { achievement: document.getElementById('mrAchievement').value.trim(), improve: document.getElementById('mrImprove').value.trim() };
  showToast('Monthly review tersimpan! 🏆', 'success');
  if(typeof syncSave==='function') syncSave(false);
}

// 7. Focus Timer (pausable + flexible custom duration)
let timerInterval = null, timerSeconds = 25*60, timerIsFocus = true, timerRunning = false;
let timerFocusMinutes = 25, timerBreakMinutes = 5;
function renderFocusTimerSection() {
  renderSubjectMinutes();
  document.getElementById('timerFocusMin').value = timerFocusMinutes;
  document.getElementById('timerBreakMin').value = timerBreakMinutes;
  if(!timerRunning) timerSeconds = timerIsFocus ? timerFocusMinutes*60 : timerBreakMinutes*60;
  updateTimerDisplay();
}
function updateTimerDuration() {
  timerFocusMinutes = Math.max(1, parseInt(document.getElementById('timerFocusMin').value) || 25);
  timerBreakMinutes = Math.max(1, parseInt(document.getElementById('timerBreakMin').value) || 5);
  if(!timerRunning) { timerSeconds = timerIsFocus ? timerFocusMinutes*60 : timerBreakMinutes*60; updateTimerDisplay(); }
  if(typeof syncSave==='function') syncSave(false);
}
function updateTimerDisplay() {
  const m = Math.floor(timerSeconds/60), s = timerSeconds%60;
  document.getElementById('timerDisplay').textContent = String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');
  document.getElementById('timerMode').textContent = timerIsFocus ? `Sesi Fokus (${timerFocusMinutes} menit)` : `Istirahat (${timerBreakMinutes} menit)`;
}
function startFocusTimer() {
  if(timerRunning) return;
  timerRunning = true;
  document.getElementById('timerStartBtn').textContent = '▶️ Berjalan...';
  timerInterval = setInterval(()=>{
    timerSeconds--;
    if(timerSeconds <= 0) {
      if(timerIsFocus) {
        const subj = document.getElementById('timerSubject').value;
        subjectMinutes[subj] = (subjectMinutes[subj]||0) + timerFocusMinutes;
        logActivity(3, timerFocusMinutes);
        showToast(`Sesi fokus selesai! Waktunya istirahat ${timerBreakMinutes} menit 🎉`, 'success');
        addXP(15);
        timerIsFocus = false; timerSeconds = timerBreakMinutes*60;
      } else {
        showToast('Istirahat selesai! Yuk mulai sesi fokus baru.', 'default');
        timerIsFocus = true; timerSeconds = timerFocusMinutes*60;
      }
      renderSubjectMinutes();
      if(typeof syncSave==='function') syncSave(false);
    }
    updateTimerDisplay();
  }, 1000);
}
function pauseFocusTimer() {
  if(!timerRunning) return;
  clearInterval(timerInterval);
  timerRunning = false;
  document.getElementById('timerStartBtn').textContent = '▶️ Lanjutkan';
  showToast('Timer dipause ⏸️', 'default');
}
function resetFocusTimer() {
  clearInterval(timerInterval); timerRunning = false;
  timerIsFocus = true; timerSeconds = timerFocusMinutes*60;
  document.getElementById('timerStartBtn').textContent = '▶️ Mulai';
  updateTimerDisplay();
}
function renderSubjectMinutes() {
  const el = document.getElementById('subjectMinutesList');
  if(!el) return;
  const entries = Object.entries(subjectMinutes);
  if(entries.length===0) { el.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada sesi fokus tercatat.</div>'; return; }
  el.innerHTML = entries.map(([subj,min])=>`<div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid var(--border);"><span>Belajar ${subj}</span><strong>${Math.floor(min/60)} jam ${min%60} menit</strong></div>`).join('');
}

// 8. Skill Map
function renderSkillMap() {
  const el = document.getElementById('skillMapList');
  const colorCycle = ['blue','green','pink','purple','amber','teal'];
  let html = '';
  Object.values(roadmaps).forEach((r,ri)=>{
    html += `<div style="font-size:13px;font-weight:700;color:var(--text);margin:14px 0 8px;">${r.emoji} ${r.name}</div>`;
    html += r.skills.map((s,i)=>`<div class="skill-progress-row"><div class="skill-progress-name">${s.prog>=100?'🟢':s.prog>0?'🟡':'⚪'} ${s.name}</div><div class="skill-progress-bar"><div class="progress-fill ${colorCycle[(ri+i)%colorCycle.length]}" style="width:${s.prog}%"></div></div><div class="skill-progress-val">${s.prog}%</div></div>`).join('');
  });
  el.innerHTML = html || '<div style="font-size:12px;color:var(--text-muted);">Belum ada roadmap.</div>';
}

// 10. Milestone (auto + personal custom CRUD)
function renderMilestoneLog() {
  checkMilestones();
  const nextEl = document.getElementById('milestoneNextList');
  const next = MILESTONE_THRESHOLDS.filter(m=>!milestoneLog.some(l=>l.key===m.key)).sort((a,b)=>(a.target-a.metric())-(b.target-b.metric()))[0];
  if(next) {
    const cur = Math.min(next.target, next.metric());
    const pct = Math.round((cur/next.target)*100);
    nextEl.innerHTML = `<div style="font-size:12px;font-weight:600;margin-bottom:4px;">Milestone berikutnya: ${next.text.replace('tercapai!','')}</div>
    <div class="progress-bar"><div class="progress-fill blue" style="width:${pct}%"></div></div>
    <div style="font-size:11px;color:var(--text-muted);margin-top:4px;">${cur}/${next.target}</div>`;
  } else { nextEl.innerHTML = ''; }
  const el = document.getElementById('milestoneList');
  if(milestoneLog.length===0) { el.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada milestone tercapai. Terus belajar!</div>'; }
  else el.innerHTML = milestoneLog.map(m=>`<div style="padding:12px;border:1px solid var(--border);border-radius:8px;margin-bottom:8px;background:var(--accent-light);">
    <div style="font-size:13px;font-weight:700;">🎉 ${m.text}</div>
    <div style="font-size:11px;color:var(--text-muted);">Tanggal: ${m.date}</div>
  </div>`).join('');
  renderCustomMilestones();
}
function addCustomMilestone() {
  const text = document.getElementById('customMilestoneText').value.trim();
  if(!text) { showToast('Isi target milestone dulu!', 'error'); return; }
  customMilestones.unshift({ id:Date.now(), text, date:document.getElementById('customMilestoneDate').value, done:false });
  document.getElementById('customMilestoneText').value=''; document.getElementById('customMilestoneDate').value='';
  renderCustomMilestones();
  showToast('Milestone pribadi ditambahkan!', 'success');
  if(typeof syncSave==='function') syncSave(false);
}
function toggleCustomMilestone(id) {
  const m = customMilestones.find(m=>m.id===id);
  if(m) { m.done = !m.done; if(m.done) { addXP(15); showToast('Milestone pribadi tercapai! 🎉','success'); } }
  renderCustomMilestones();
}
function deleteCustomMilestone(id) { customMilestones = customMilestones.filter(m=>m.id!==id); renderCustomMilestones(); }
function renderCustomMilestones() {
  const el = document.getElementById('customMilestoneList');
  if(!el) return;
  if(customMilestones.length===0) { el.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada milestone pribadi.</div>'; return; }
  el.innerHTML = customMilestones.map(m=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;${m.done?'opacity:.6;':''}">
    <div onclick="toggleCustomMilestone(${m.id})" style="cursor:pointer;flex:1;">
      <div style="font-size:13px;font-weight:600;${m.done?'text-decoration:line-through;':''}">${m.done?'✅':'⬜'} ${m.text}</div>
      ${m.date?`<div style="font-size:11px;color:var(--text-muted);">Target: ${m.date}</div>`:''}
    </div>
    <span style="cursor:pointer;color:var(--danger);" onclick="deleteCustomMilestone(${m.id})">🗑️</span>
  </div>`).join('');
}

// 11. Semester Manager (replaces Inbox)
function switchSemesterTab(sem) {
  currentSemesterTab = sem;
  renderSemesterManager();
}
function addCourse() {
  const name = document.getElementById('courseName').value.trim();
  if(!name) { showToast('Isi nama mata kuliah dulu!', 'error'); return; }
  const sks = parseInt(document.getElementById('courseSKS').value) || 0;
  const grade = document.getElementById('courseGrade').value;
  if(!semesterCourses[currentSemesterTab]) semesterCourses[currentSemesterTab] = [];
  semesterCourses[currentSemesterTab].push({ id:Date.now(), name, sks, grade: grade===''?null:parseFloat(grade), meetings: Array(14).fill('') });
  document.getElementById('courseName').value=''; document.getElementById('courseSKS').value=''; document.getElementById('courseGrade').value='';
  renderSemesterManager();
  showToast('Mata kuliah ditambahkan!', 'success');
  if(typeof syncSave==='function') syncSave(false);
}
function deleteCourse(sem, id) {
  semesterCourses[sem] = (semesterCourses[sem]||[]).filter(c=>c.id!==id);
  renderSemesterManager();
}
function searchSemester(val) {
  const resultEl = document.getElementById('semesterSearchResult');
  if(!val.trim()) { resultEl.innerHTML=''; return; }
  const q = val.toLowerCase();
  const hits = [];
  Object.entries(semesterCourses).forEach(([sem, courses])=>{
    courses.forEach(c=>{ if(c.name.toLowerCase().includes(q)) hits.push({sem, name:c.name}); });
  });
  resultEl.innerHTML = hits.length
    ? hits.map(h=>`<div>🔍 <strong>${h.name}</strong> → Hasil: <span class="badge blue">Semester ${h.sem}</span></div>`).join('')
    : '<div style="color:var(--text-muted);">Tidak ditemukan di semester manapun.</div>';
}
function renderSemesterManager() {
  const tabsEl = document.getElementById('semesterTabs');
  tabsEl.innerHTML = Array.from({length:8},(_,i)=>i+1).map(s=>`<div class="filter-tab ${String(s)===currentSemesterTab?'active':''}" onclick="switchSemesterTab('${s}')">Semester ${s}</div>`).join('');
  document.getElementById('semesterCardTitle').textContent = `📚 Semester ${currentSemesterTab} — Mata Kuliah`;
  const courses = semesterCourses[currentSemesterTab] || [];
  const courseListEl = document.getElementById('courseList');
  if(courses.length===0) { courseListEl.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada mata kuliah di semester ini.</div>'; }
  else courseListEl.innerHTML = courses.map(c=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;flex-wrap:wrap;gap:6px;">
    <span style="font-size:13px;">${c.name} <span style="color:var(--text-muted);font-size:11px;">(${c.sks||0} SKS)</span></span>
    <div style="display:flex;align-items:center;gap:8px;">
      ${c.grade!==null?`<span class="badge green">${c.grade}</span>`:'<span class="badge gray">Belum dinilai</span>'}
      <span class="badge blue" style="cursor:pointer;" onclick="openMeetingNotes('${currentSemesterTab}',${c.id})">📝 Pertemuan ${(c.meetings||[]).filter(m=>m&&m.trim()).length}/14</span>
      <span style="cursor:pointer;color:var(--danger);" onclick="deleteCourse('${currentSemesterTab}',${c.id})">🗑️</span>
    </div>
  </div>`).join('');
  const graded = courses.filter(c=>c.grade!==null && c.sks);
  const totalSKS = graded.reduce((a,c)=>a+c.sks,0);
  const ipk = totalSKS>0 ? (graded.reduce((a,c)=>a+c.sks*c.grade,0)/totalSKS).toFixed(2) : '-';
  document.getElementById('semesterIPK').textContent = 'IPK: ' + ipk;
  const semTasks = tasks.filter(t=>String(t.semester)===currentSemesterTab);
  document.getElementById('semesterTasksList').innerHTML = semTasks.length
    ? semTasks.map(t=>`<div style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--border);">${t.status==='done'?'✅':'⬜'} ${t.title}</div>`).join('')
    : '<div style="font-size:12px;color:var(--text-muted);">Belum ada tugas untuk semester ini.</div>';
  const semNotes = notes.filter(n=>String(n.semester)===currentSemesterTab);
  document.getElementById('semesterNotesList').innerHTML = semNotes.length
    ? semNotes.map(n=>`<div style="font-size:13px;padding:6px 0;border-bottom:1px solid var(--border);cursor:pointer;" onclick="showPage('knowledge');editNote(${n.id})">📝 ${n.title}</div>`).join('')
    : '<div style="font-size:12px;color:var(--text-muted);">Belum ada catatan untuk semester ini.</div>';
}
function renderInbox() { renderSemesterManager(); }

// Meeting Notes (Catatan Summary per Pertemuan 1-14)
let currentMeetingSem = null, currentMeetingCourseId = null, currentMeetingNum = 1;
function openMeetingNotes(sem, courseId) {
  currentMeetingSem = sem; currentMeetingCourseId = courseId; currentMeetingNum = 1;
  const course = (semesterCourses[sem]||[]).find(c=>c.id===courseId);
  if(!course) return;
  if(!course.meetings) course.meetings = Array(14).fill('');
  document.getElementById('meetingNotesTitle').textContent = '📝 Catatan Pertemuan — ' + course.name;
  renderMeetingPills();
  loadMeetingInput();
  openModal('modalMeetingNotes');
}
function renderMeetingPills() {
  const course = (semesterCourses[currentMeetingSem]||[]).find(c=>c.id===currentMeetingCourseId);
  const meetings = course ? (course.meetings||[]) : [];
  const pillEl = document.getElementById('meetingPillList');
  pillEl.innerHTML = Array.from({length:14},(_,i)=>i+1).map(n=>{
    const filled = meetings[n-1] && meetings[n-1].trim();
    return `<div class="badge ${n===currentMeetingNum?'blue':(filled?'green':'gray')}" style="cursor:pointer;font-size:11px;" onclick="selectMeetingNum(${n})">P${n}${filled?' ✓':''}</div>`;
  }).join('');
}
function selectMeetingNum(n) {
  currentMeetingNum = n;
  renderMeetingPills();
  loadMeetingInput();
}
function loadMeetingInput() {
  const course = (semesterCourses[currentMeetingSem]||[]).find(c=>c.id===currentMeetingCourseId);
  document.getElementById('meetingNumLabel').textContent = 'Ringkasan Pertemuan ' + currentMeetingNum;
  document.getElementById('meetingSummaryInput').value = course && course.meetings ? (course.meetings[currentMeetingNum-1] || '') : '';
}
function saveMeetingNote() {
  const course = (semesterCourses[currentMeetingSem]||[]).find(c=>c.id===currentMeetingCourseId);
  if(!course) return;
  if(!course.meetings) course.meetings = Array(14).fill('');
  course.meetings[currentMeetingNum-1] = document.getElementById('meetingSummaryInput').value.trim();
  renderMeetingPills();
  renderSemesterManager();
  logActivity(1,5);
  showToast('Catatan pertemuan ' + currentMeetingNum + ' tersimpan! 📝', 'success');
  if(typeof syncSave==='function') syncSave(false);
}

// 12. Career Mode
function updateCareerTarget(val) { careerTarget = val; renderCareerMode(); if(typeof syncSave==='function') syncSave(false); }
function renderCareerMode() {
  const sel = document.getElementById('careerTargetSelect');
  if(sel) sel.innerHTML = Object.entries(roadmaps).map(([key,r])=>`<option value="${key}" ${key===careerTarget?'selected':''}>${r.emoji} ${r.name}</option>`).join('');
  const rm = roadmaps[careerTarget] || Object.values(roadmaps)[0];
  if(!rm) return;
  recalcRoadmapProgress(rm);
  document.getElementById('careerProgress').textContent = rm.progress + '%';
  document.getElementById('careerBar').style.width = rm.progress + '%';
  const weak = rm.skills.filter(s=>s.prog < 60).sort((a,b)=>a.prog-b.prog).slice(0,5);
  document.getElementById('careerWeakSkills').innerHTML = weak.length ? weak.map(s=>`<div style="display:flex;justify-content:space-between;font-size:13px;padding:6px 0;border-bottom:1px solid var(--border);"><span>${s.name}</span><span class="badge red">${s.prog}%</span></div>`).join('') : '<div style="font-size:12px;color:var(--text-muted);">Semua skill sudah cukup baik!</div>';
}

// 13. Portfolio Readiness Score
function renderPortfolioScore() {
  const criteria = [
    { name:'Jumlah Project (maks 5)', weight:50, get pct() { return Math.min(100, Math.round(Math.min(portfolio.length,5)/5*100)); }, tip:'Tambah lebih banyak project ke Portfolio (target minimal 5).' },
    { name:'Ada Project Mobile/Android', weight:15, get pct() { return portfolio.some(p=>(p.tech||[]).some(t=>/android|kotlin/i.test(t))) ? 100 : 0; }, tip:'Tambah minimal 1 project Android/Kotlin.' },
    { name:'Ada Project Backend/REST API', weight:15, get pct() { return portfolio.some(p=>(p.tech||[]).some(t=>/api|spring|rest/i.test(t))) ? 100 : 0; }, tip:'Tambah minimal 1 project REST API/backend.' },
    { name:'Dokumentasi / Link Repo', weight:10, get pct() { return portfolio.length ? Math.round(portfolio.filter(p=>p.repo).length/portfolio.length*100) : 0; }, tip:'Lengkapi link repo/dokumentasi di setiap project.' },
    { name:'Deskripsi Project Lengkap', weight:10, get pct() { return portfolio.length ? Math.round(portfolio.filter(p=>p.desc && p.desc.length>20).length/portfolio.length*100) : 0; }, tip:'Tulis deskripsi project minimal 1 kalimat lengkap (apa, kenapa, gimana).' },
  ];
  const score = Math.round(criteria.reduce((a,c)=>a+(c.pct/100)*c.weight,0));
  document.getElementById('portfolioScoreVal').textContent = score + '/100';
  document.getElementById('portfolioScoreBar').style.width = score + '%';
  document.getElementById('portfolioScoreVerdict').textContent = score>=80 ? 'Portfolio kamu sudah kuat, siap dipakai melamar! 🚀' : score>=50 ? 'Sudah lumayan, tinggal lengkapi beberapa hal lagi.' : 'Masih perlu banyak ditambah sebelum siap dipakai melamar.';
  document.getElementById('portfolioBreakdown').innerHTML = criteria.map(c=>`<div style="margin-bottom:10px;"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;"><span>${c.name} <span style="color:var(--text-light);">(bobot ${c.weight})</span></span><strong style="color:${c.pct<50?'var(--danger)':'var(--success)'}">${c.pct}%</strong></div><div class="progress-bar"><div class="progress-fill ${c.pct<50?'red':'green'}" style="width:${c.pct}%"></div></div></div>`).join('');
  const missing = criteria.filter(c=>c.pct<100).map(c=>c.tip);
  document.getElementById('portfolioMissingList').innerHTML = missing.length ? missing.map(m=>`<div style="font-size:13px;color:var(--danger);padding:5px 0;">✗ ${m}</div>`).join('') : '<div style="font-size:13px;color:var(--success);">✓ Portfolio kamu sudah lengkap!</div>';
}

