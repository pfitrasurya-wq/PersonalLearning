// Modul halaman Dashboard: ringkasan statistik, grafik aktivitas, misi harian, dan deadline
// ===================== DASHBOARD =====================
function initDashboard() {
  // Date
  const days = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
  const now = new Date();
  document.getElementById('missionDate').textContent = days[now.getDay()] + ', ' + now.getDate() + ' ' + months[now.getMonth()];

  // Missions
  const mc = document.getElementById('missions');
  mc.innerHTML = '';
  let doneCount = 0;
  missions.forEach((m, i) => {
    if(m.done) doneCount++;
    mc.innerHTML += `<div class="mission-item">
      <div class="mission-check ${m.done?'done':''}" onclick="completeMission(${i},this)">
        ${m.done?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':''}
      </div>
      <div class="mission-text ${m.done?'done-text':''}">${m.text}</div>
      <div class="mission-xp">+${m.xp} XP</div>
    </div>`;
  });
  updateMissionProgress();

  // ----- Real stat cards -----
  document.getElementById('statNotes').textContent = notes.length;
  document.getElementById('statNotesTrend').textContent = notes.length + ' total catatan';
  const activeTasks = tasks.filter(t=>t.status!=='done').length;
  document.getElementById('statTasks').textContent = activeTasks;
  const dueSoon = tasks.filter(t=>t.status!=='done' && t.deadline && (new Date(t.deadline)-now)/(1000*60*60*24) <= 7 && (new Date(t.deadline)-now) >= -86400000).length;
  document.getElementById('statTasksTrend').textContent = dueSoon + ' deadline minggu ini';
  document.getElementById('statVocab').textContent = vocab.length;
  document.getElementById('statVocabTrend').textContent = vocab.filter(v=>v.starred).length + ' ditandai favorit';
  document.getElementById('statGoals').textContent = goals.length;
  const nearGoals = goals.filter(g=>goalProgress(g)>=80 && goalProgress(g)<100).length;
  document.getElementById('statGoalsTrend').textContent = nearGoals + ' hampir selesai';
  document.getElementById('statProjects').textContent = projects.length;
  const doneProjects = projects.filter(p=>p.status==='done').length;
  document.getElementById('statProjectsTrend').textContent = doneProjects + ' project selesai';
  const roadmapVals = Object.values(roadmaps).map(r=>{ recalcRoadmapProgress(r); return r.progress; });
  const avgRoadmap = roadmapVals.length ? Math.round(roadmapVals.reduce((a,b)=>a+b,0)/roadmapVals.length) : 0;
  document.getElementById('statRoadmap').textContent = avgRoadmap + '%';
  const totalSkills = Object.values(roadmaps).reduce((a,r)=>a+r.skills.length,0);
  const doneSkills = Object.values(roadmaps).reduce((a,r)=>a+r.skills.filter(s=>s.prog>=100).length,0);
  document.getElementById('statRoadmapTrend').textContent = doneSkills + '/' + totalSkills + ' skill selesai';
  document.getElementById('statStudyCases').textContent = studyCases.length;
  document.getElementById('statXP').textContent = xp.toLocaleString();
  const levelNum = Math.max(1, Math.floor(xp/200)+1);
  const lvlBadge = document.getElementById('profileLevelBadge');
  if(lvlBadge) lvlBadge.textContent = '⭐ Learner · Level ' + levelNum;
  const sidebarLvl = document.getElementById('sidebarLevel');
  if(sidebarLvl) sidebarLvl.textContent = '⭐ Learner · Lv.' + levelNum;
  // Streak: consecutive days (counting from today backwards) with recorded activity
  let streak = 0;
  for(let i=0;i<365;i++){ if(activityLog[todayKey(i)] > 0) streak++; else break; }
  document.getElementById('statStreakTrend').textContent = streak > 0 ? streak + ' hari streak!' : 'Belum ada streak';

  // ----- Roadmap progress list (real data) -----
  const rmColors = {mobile:'blue', backend:'green', japanese:'pink'};
  const rmTextVar = {blue:'accent', green:'success', pink:'pink', purple:'purple'};
  document.getElementById('dashRoadmapList').innerHTML = Object.entries(roadmaps).map(([key,r],i)=>{
    const color = rmColors[key] || ['blue','green','pink','purple'][i%4];
    return `<div style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span>${r.name}</span><span style="color:var(--${rmTextVar[color]||'accent'});font-weight:600;">${r.progress}%</span></div>
      <div class="progress-bar"><div class="progress-fill ${color}" style="width:${r.progress}%"></div></div>
    </div>`;
  }).join('');

  // ----- Weekly activity chart (real data from activityLog, last 7 days) -----
  const labels = ['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
  const chart = document.getElementById('activityChart');
  const lbls = document.getElementById('activityLabels');
  chart.innerHTML = '';
  lbls.innerHTML = '';
  const weekVals = Array.from({length:7},(_,i)=>activityLog[todayKey(6-i)]||0);
  const maxWeek = Math.max(1, ...weekVals);
  weekVals.forEach((v,i) => {
    const h = Math.max(4, Math.round((v/maxWeek)*100));
    const isToday = i === 6;
    const bar = document.createElement('div');
    bar.className = 'act-bar';
    bar.style.height = h + '%';
    bar.style.opacity = isToday ? '1' : '0.65';
    bar.style.background = isToday ? '#4f7ef8' : '#93c5fd';
    bar.title = v + ' aktivitas';
    chart.appendChild(bar);
    const realDate = new Date(); realDate.setDate(now.getDate() - (6-i));
    const lbl = document.createElement('div');
    lbl.className = 'act-lbl';
    lbl.textContent = days[realDate.getDay()].slice(0,3);
    lbls.appendChild(lbl);
  });

  // Deadlines
  const dl = document.getElementById('deadlineList');
  const upcoming = tasks.filter(t => t.status !== 'done' && t.deadline).sort((a,b) => new Date(a.deadline)-new Date(b.deadline)).slice(0,4);
  dl.innerHTML = upcoming.map(t => {
    const colors = {high:'var(--danger)',medium:'var(--warning)',low:'var(--success)'};
    const deadlineStr = formatDeadline(t.deadline);
    return `<div class="deadline-item">
      <div class="deadline-dot" style="background:${colors[t.priority]}"></div>
      <div style="flex:1;font-size:13px;color:var(--text);">${t.title}</div>
      <span class="badge ${t.priority==='high'?'red':t.priority==='medium'?'yellow':'green'}" style="font-size:10px;">${deadlineStr}</span>
    </div>`;
  }).join('');
  if(!upcoming.length) dl.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Tidak ada deadline mendatang.</div>';
}

function formatDeadline(dateStr) {
  if(!dateStr) return '';
  const d = new Date(dateStr); const now = new Date();
  const diff = Math.round((d-now)/(1000*60*60*24));
  if(diff < 0) return 'Terlambat!';
  if(diff === 0) return 'Hari ini';
  if(diff === 1) return 'Besok';
  return diff + ' hari lagi';
}

function updateMissionProgress() {
  const done = missions.filter(m=>m.done).length;
  const pct = (done/missions.length)*100;
  document.getElementById('missionProgress').textContent = done + '/' + missions.length + ' selesai';
  document.getElementById('missionBar').style.width = pct + '%';
}

function completeMission(idx, el) {
  if(missions[idx].done) return;
  missions[idx].done = true;
  addXP(missions[idx].xp);
  el.classList.add('done');
  el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>';
  el.nextElementSibling.classList.add('done-text');
  updateMissionProgress();
}

