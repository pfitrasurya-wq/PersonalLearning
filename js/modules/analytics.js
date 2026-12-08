// Modul Analytics: metrik belajar, akurasi kuis, dan progres skill per roadmap
// ===================== ANALYTICS =====================
function renderAnalytics() {
  // Stat cards driven by real data
  document.getElementById('anJamBelajar').textContent = Math.round(totalMinutesSpent/60*10)/10;
  document.getElementById('anQuiz').textContent = grammarTotalAnswered;
  document.getElementById('anVocab').textContent = vocab.length;
  document.getElementById('anStudyCases').textContent = studyCases.length;

  // Skill progress: same roadmap-level data as Dashboard, so both pages stay in sync
  Object.values(roadmaps).forEach(r=>recalcRoadmapProgress(r));
  const colorCycle = ['blue','green','pink','purple','amber','teal'];
  const skillRows = Object.values(roadmaps).map((r,i)=>
    `<div class="skill-progress-row"><div class="skill-progress-name">${r.emoji||'🧭'} ${r.name}</div><div class="skill-progress-bar"><div class="progress-fill ${colorCycle[i%colorCycle.length]}" style="width:${r.progress}%"></div></div><div class="skill-progress-val">${r.progress}%</div></div>`
  ).join('');
  document.getElementById('analyticsSkillProgress').innerHTML = skillRows || '<div style="font-size:12px;color:var(--text-muted);">Belum ada roadmap. Tambah roadmap di halaman Roadmap.</div>';

  // 30-day activity chart driven by activityLog (real actions performed in this session)
  const container = document.getElementById('analytics30days');
  if(!container) return;
  container.innerHTML = '';
  const maxVal = Math.max(1, ...Array.from({length:30},(_,i)=>activityLog[todayKey(29-i)]||0));
  for(let i=29;i>=0;i--) {
    const val = activityLog[todayKey(i)] || 0;
    const h = Math.max(4, Math.round((val/maxVal)*100));
    const bar=document.createElement('div');
    bar.style.cssText=`flex:1;border-radius:2px 2px 0 0;min-height:4px;height:${h}%;background:${i===0?'#4f7ef8':'#93c5fd'};cursor:pointer;`;
    bar.title=`${todayKey(i)}: ${val} aktivitas`;
    container.appendChild(bar);
  }
}

