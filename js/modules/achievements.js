// Modul Achievements: kalkulasi otomatis lencana pencapaian dan lencana kustom
// ===================== ACHIEVEMENTS =====================
let achEditId = null;

function getSkillProg(name) {
  for(const key in roadmaps) {
    const s = roadmaps[key].skills.find(s=>s.name===name);
    if(s) return s.prog;
  }
  return null;
}

function recalcAchievements() {
  let streakCount = 0;
  for(let i=0;i<365;i++){ if(activityLog[todayKey(i)] > 0) streakCount++; else break; }
  const metrics = {
    1: Math.min(100, Math.round(notes.length/50*100)),
    2: Math.min(100, Math.round(vocab.filter(v=>v.lang==='jp').length/100*100)),
    3: Math.min(100, Math.round(streakCount/30*100)),
    4: getSkillProg('Java Basics') ?? getSkillProg('Java Core') ?? 0,
    5: getSkillProg('Database & SQL') ?? getSkillProg('Database JPA') ?? 0,
    6: getSkillProg('Android Basics') ?? 0,
    7: getSkillProg('OOP') ?? 0,
    8: Math.min(100, Math.round(vocab.filter(v=>v.lang==='en').length/100*100)),
    9: Math.min(100, projects.filter(p=>p.status==='done').length*100),
    10: Math.min(100, Math.round(grammarTotalAnswered/50*100)),
    11: Math.min(100, Math.round(notes.length/100*100)),
    12: grammarTotalAnswered>0 ? Math.round((grammarTotalCorrect/grammarTotalAnswered)*100) : 0,
    13: Math.max(0, ...Object.values(roadmaps).map(r=>{ recalcRoadmapProgress(r); return r.progress; })),
    14: Math.max(0, ...goals.map(g=>goalProgress(g)), 0),
    15: Math.min(100, Math.round(scGenCount/10*100)),
    16: Math.min(100, Math.round(portfolio.length/3*100)),
  };
  achievements.forEach(a=>{
    if(a.manual) return;
    if(metrics[a.id] !== undefined) {
      a.progress = metrics[a.id];
      a.done = a.progress >= 100;
    }
  });
}

function renderAchievements() {
  recalcAchievements();
  const unlocked = achievements.filter(a=>a.done).length;
  document.getElementById('achSubtitle').textContent = unlocked + ' dari ' + achievements.length + ' achievement terbuka 🎉';
  const cards = achievements.map(a=>`<div class="ach-card ${a.done?'unlocked':'locked'}" onclick="openAchievementDetail(${a.id})">
    <div class="ach-actions">
      <div class="action-btn" title="Edit" onclick="event.stopPropagation();editAchievement(${a.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </div>
      <div class="action-btn" title="Hapus" onclick="event.stopPropagation();quickDeleteAchievement(${a.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a2 2 0 012-2h0a2 2 0 012 2v2"/></svg>
      </div>
    </div>
    <div class="ach-icon">${a.emoji}</div>
    <div class="ach-name">${a.name}</div>
    <div class="ach-desc">${a.desc}</div>
    <div class="ach-prog"><div class="ach-prog-fill ${a.done?'done':''}" style="width:${a.progress}%"></div></div>
    ${a.done?'<div style="font-size:10px;color:var(--success);margin-top:4px;font-weight:600;">✓ Terbuka!</div>':'<div style="font-size:10px;color:var(--text-muted);margin-top:4px;">'+a.progress+'%'+(a.manual?' · manual':' · auto-tracked')+'</div>'}
  </div>`).join('');
  document.getElementById('achGrid').innerHTML = cards + `<div class="add-ach-card" onclick="openAddAchievement()"><div style="font-size:28px;">+</div><div>Tambah Achievement</div></div>`;
}

function openAchievementDetail(id) {
  const a = achievements.find(a=>a.id===id);
  if(!a) return;
  editAchievement(id);
}

function openAddAchievement() {
  achEditId = null;
  document.getElementById('modalAchTitle').textContent = '🏆 Tambah Achievement';
  document.getElementById('achEmoji').value = '🏆';
  document.getElementById('achProgress').value = '0';
  document.getElementById('achName').value = '';
  document.getElementById('achDesc').value = '';
  document.getElementById('achDeleteBtn').style.display = 'none';
  openModal('modalAchievement');
}

function editAchievement(id) {
  const a = achievements.find(a=>a.id===id);
  if(!a) return;
  achEditId = id;
  document.getElementById('modalAchTitle').textContent = (a.custom?'✏️ Edit Achievement':'✏️ Edit Achievement (perbaiki progress jika salah)');
  document.getElementById('achEmoji').value = a.emoji;
  document.getElementById('achProgress').value = a.progress;
  document.getElementById('achName').value = a.name;
  document.getElementById('achDesc').value = a.desc;
  document.getElementById('achDeleteBtn').style.display = 'inline-flex';
  openModal('modalAchievement');
}

function saveAchievement() {
  const name = document.getElementById('achName').value.trim();
  if(!name) { showToast('Nama achievement tidak boleh kosong!', 'error'); return; }
  let progress = parseInt(document.getElementById('achProgress').value);
  if(isNaN(progress)) progress = 0;
  progress = Math.max(0, Math.min(100, progress));
  const data = {
    name,
    emoji: document.getElementById('achEmoji').value.trim() || '🏆',
    desc: document.getElementById('achDesc').value.trim(),
    progress,
    done: progress >= 100,
  };
  if(achEditId) {
    const a = achievements.find(a=>a.id===achEditId);
    const wasDone = a ? a.done : false;
    if(a) { Object.assign(a, data); a.manual = true; }
    if(data.done && !wasDone) addXP(20);
    showToast('Achievement berhasil diperbarui! (progress dikunci manual, tidak akan dihitung ulang otomatis)', 'success');
  } else {
    achievements.push({ id:Date.now(), custom:true, manual:true, ...data });
    showToast('Achievement custom berhasil ditambahkan!', 'success');
  }
  closeModal('modalAchievement');
  renderAchievements();
}

function deleteAchievement() {
  if(!achEditId) return;
  if(!confirm('Hapus achievement ini?')) return;
  achievements = achievements.filter(a=>a.id!==achEditId);
  closeModal('modalAchievement');
  renderAchievements();
  showToast('Achievement dihapus', 'success');
}

function quickDeleteAchievement(id) {
  if(!confirm('Hapus achievement ini?')) return;
  achievements = achievements.filter(a=>a.id!==id);
  renderAchievements();
  showToast('Achievement dihapus', 'success');
}

