// Modul Roadmap Learning: skill tree, progres materi, checklist proyek, dan kelola roadmap
// ===================== ROADMAP =====================
const roadmapProjectNames = { mobile:['Calculator','Library System','Academic DB','Expense Tracker API','Todo App Android','Realtime Chat','Full Stack App'], backend:['Hello World API','Blog API','Todo API','Auth API','File Upload API','Microservice','Deploy to Cloud'], japanese:['Hiragana Chart','Katakana Chart','N5 Kanji Book','N4 Kanji Book','Grammar Workbook','JLPT Mock Test'] };
const roadmapChecklistTemplate = ['Setup project & environment','Implementasi struktur dasar','Tambah fitur utama','Testing & debug','Dokumentasi & finalisasi'];

function ensureSkillState(s) {
  if(!s.materialsDone || s.materialsDone.length !== s.materials.length) {
    s.materialsDone = s.materials.map((_,i)=> i < Math.round((s.prog/100)*s.materials.length));
  }
  if(s.projProg === undefined) s.projProg = s.prog;
  if(!s.projChecklistDone || s.projChecklistDone.length !== roadmapChecklistTemplate.length) {
    s.projChecklistDone = roadmapChecklistTemplate.map((_,i)=> i < Math.round((s.projProg/100)*roadmapChecklistTemplate.length));
  }
}

function recalcRoadmapProgress(rm) {
  rm.progress = Math.round(rm.skills.reduce((a,s)=>a+s.prog,0) / rm.skills.length);
}

function renderRoadmap(focusIdx) {
  // Keep dropdown in sync with available roadmaps (supports CRUD)
  const sel = document.getElementById('roadmapSelect');
  if(sel) {
    if(!roadmaps[currentRoadmap]) currentRoadmap = Object.keys(roadmaps)[0];
    sel.innerHTML = Object.entries(roadmaps).map(([key,r])=>`<option value="${key}" ${key===currentRoadmap?'selected':''}>${r.emoji||'🧭'} ${r.name}</option>`).join('');
  }
  const rm = roadmaps[currentRoadmap];
  if(!rm) return;
  recalcRoadmapProgress(rm);
  document.getElementById('roadmapProgress').textContent = rm.progress + '%';
  const tree = document.getElementById('skillTree');
  tree.innerHTML = '';
  rm.skills.forEach((s, i) => {
    if(i > 0) { const conn = document.createElement('div'); conn.className='skill-connector'; tree.appendChild(conn); }
    const node = document.createElement('div');
    node.className = 'skill-node ' + s.status;
    const statusLabels = {completed:'✓ Selesai', learning:'⟳ Dipelajari', available:'▷ Tersedia', locked:'🔒 Terkunci'};
    node.innerHTML = `<div class="skill-node-del" title="Hapus skill" onclick="event.stopPropagation();deleteSkill(${i})">✕</div><div class="skill-node-name">${s.name}</div><div class="skill-node-status">${statusLabels[s.status]}</div>${s.status!=='locked'?`<div class="skill-xp">+${s.xp} XP</div>`:''}`;
    node.onclick = () => showSkillDetail(i);
    tree.appendChild(node);
  });
  let idx = focusIdx;
  if(idx === undefined || !rm.skills[idx]) {
    idx = rm.skills.findIndex(s=>s.status==='learning');
    if(idx === -1) idx = 0;
  }
  showSkillDetail(idx);
}

function showSkillDetail(idx) {
  const rm = roadmaps[currentRoadmap];
  const s = rm.skills[idx];
  if(!s) return;
  ensureSkillState(s);
  currentSkillIdx = idx;
  document.getElementById('skillDetailName').textContent = s.name;
  const statusBadge = {completed:'green',learning:'blue',available:'gray',locked:'gray'};
  const statusLabel = {completed:'Selesai',learning:'Dipelajari',available:'Tersedia',locked:'Terkunci'};
  document.getElementById('skillDetailStatus').className = 'badge ' + statusBadge[s.status];
  document.getElementById('skillDetailStatus').textContent = statusLabel[s.status];
  document.getElementById('skillDetailDesc').textContent = (s.status==='locked' ? '🔒 Selesaikan skill sebelumnya untuk membuka. ' : '') + 'Pelajari ' + s.name + ' sebagai bagian dari jalur ' + rm.name + '.';
  document.getElementById('skillMaterials').innerHTML = s.materials.map((m,mi)=>`<div class="material-row" onclick="toggleMaterial(${idx},${mi})">
    <span class="material-check ${s.materialsDone[mi]?'done':''}">${s.materialsDone[mi]?'✓':''}</span>
    <span style="${s.materialsDone[mi]?'text-decoration:line-through;color:var(--text-muted)':''}">${m}</span>
  </div>`).join('');
  document.getElementById('skillProgressBar').style.width = s.prog + '%';
  document.getElementById('skillProgressText').textContent = s.prog + '% selesai · ' + s.materialsDone.filter(Boolean).length + '/' + s.materials.length + ' materi';

  // Mini project linked to current skill
  const pnames = roadmapProjectNames[currentRoadmap] || [];
  const pname = pnames[idx] || s.name + ' Project';
  document.getElementById('projectName').textContent = pname;
  document.getElementById('projectDesc').textContent = 'Mini project untuk mempraktikkan skill ' + s.name + '.';
  document.getElementById('projectProgressBar').style.width = s.projProg + '%';
  const doneCount = s.projChecklistDone.filter(Boolean).length;
  document.getElementById('projectProgressText').textContent = s.projProg + '% selesai · ' + doneCount + '/' + roadmapChecklistTemplate.length + ' checklist';
  document.getElementById('projectChecklist').innerHTML = roadmapChecklistTemplate.map((c,ci)=>`<div class="checklist-row" onclick="toggleProjectChecklist(${idx},${ci})">
    <span class="material-check ${s.projChecklistDone[ci]?'done':''}">${s.projChecklistDone[ci]?'✓':''}</span>
    <span style="${s.projChecklistDone[ci]?'text-decoration:line-through;color:var(--text-muted)':''}">${c}</span>
  </div>`).join('');
}

function toggleMaterial(skillIdx, matIdx) {
  const rm = roadmaps[currentRoadmap];
  const s = rm.skills[skillIdx];
  if(!s) return;
  if(s.status === 'locked') { showToast('Skill ini masih terkunci! Selesaikan skill sebelumnya dulu.', 'error'); return; }
  ensureSkillState(s);
  s.materialsDone[matIdx] = !s.materialsDone[matIdx];
  const doneCount = s.materialsDone.filter(Boolean).length;
  const newProg = Math.round((doneCount / s.materials.length) * 100);
  const wasCompleted = s.status === 'completed';
  s.prog = newProg;
  touchSkill(s.name);
  if(newProg === 100 && !wasCompleted) {
    s.status = 'completed';
    addXP(s.xp);
    showToast(s.name + ' selesai! +' + s.xp + ' XP 🎉', 'success');
    const nextLocked = rm.skills.find(sk=>sk.status==='locked');
    if(nextLocked) { nextLocked.status = 'available'; showToast('Skill baru terbuka: ' + nextLocked.name + '!', 'success'); }
  } else if(newProg < 100 && wasCompleted) {
    s.status = 'learning';
  } else if(newProg > 0 && s.status === 'available') {
    s.status = 'learning';
  }
  renderRoadmap(skillIdx);
}

function toggleProjectChecklist(skillIdx, itemIdx) {
  const rm = roadmaps[currentRoadmap];
  const s = rm.skills[skillIdx];
  if(!s) return;
  ensureSkillState(s);
  s.projChecklistDone[itemIdx] = !s.projChecklistDone[itemIdx];
  const doneCount = s.projChecklistDone.filter(Boolean).length;
  const wasDone = s.projProg === 100;
  s.projProg = Math.round((doneCount / roadmapChecklistTemplate.length) * 100);
  if(s.projProg === 100 && !wasDone) { addXP(15); showToast('Mini project selesai! +15 XP 🎉', 'success'); }
  showSkillDetail(skillIdx);
}

function deleteSkill(idx) {
  const rm = roadmaps[currentRoadmap];
  if(rm.skills.length <= 1) { showToast('Roadmap harus punya minimal 1 skill!', 'error'); return; }
  if(!confirm('Hapus skill "' + rm.skills[idx].name + '" dari roadmap ini?')) return;
  rm.skills.splice(idx, 1);
  renderRoadmap();
  showToast('Skill dihapus dari roadmap', 'success');
}

function saveSkill() {
  const name = document.getElementById('skillName').value.trim();
  if(!name) { showToast('Nama skill tidak boleh kosong!', 'error'); return; }
  const xp = parseInt(document.getElementById('skillXP').value) || 100;
  const status = document.getElementById('skillStatus').value;
  const materials = document.getElementById('skillMaterialsInput').value.split(',').map(m=>m.trim()).filter(Boolean);
  if(materials.length === 0) materials.push('Materi dasar');
  const rm = roadmaps[currentRoadmap];
  rm.skills.push({ name, status, xp, materials, prog:0 });
  touchSkill(name);
  document.getElementById('skillName').value=''; document.getElementById('skillXP').value='100'; document.getElementById('skillMaterialsInput').value='';
  closeModal('modalSkill');
  renderRoadmap(rm.skills.length-1);
  showToast('Skill baru ditambahkan ke roadmap!', 'success');
}

function switchRoadmap(val) { currentRoadmap = val; renderRoadmap(); }

// ----- Roadmap CRUD -----
let editRoadmapKey = null;

function openManageRoadmap() {
  renderRoadmapManageList();
  document.getElementById('newRoadmapName').value = '';
  document.getElementById('newRoadmapEmoji').value = '';
  document.getElementById('newRoadmapSkill').value = '';
  openModal('modalManageRoadmap');
}

function renderRoadmapManageList() {
  const list = document.getElementById('roadmapManageList');
  const totalRoadmaps = Object.keys(roadmaps).length;
  list.innerHTML = Object.entries(roadmaps).map(([key,r])=>`<div style="display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--border);border-radius:8px;">
    <span style="font-size:18px;">${r.emoji||'🧭'}</span>
    <span style="flex:1;font-size:13px;font-weight:600;color:var(--text);">${r.name}</span>
    <span style="font-size:11px;color:var(--text-muted);">${r.skills.length} skill · ${r.progress||0}%</span>
    <span style="cursor:pointer;color:var(--accent);font-size:12px;" onclick="openEditRoadmap('${key}')">✏️</span>
    <span style="cursor:pointer;color:var(--danger);font-size:12px;" onclick="deleteRoadmap('${key}')">🗑️</span>
  </div>`).join('');
}

function openEditRoadmap(key) {
  const r = roadmaps[key];
  if(!r) return;
  editRoadmapKey = key;
  document.getElementById('editRoadmapName').value = r.name;
  document.getElementById('editRoadmapEmoji').value = r.emoji || '🧭';
  openModal('modalEditRoadmap');
}

function saveEditRoadmap() {
  if(!editRoadmapKey || !roadmaps[editRoadmapKey]) return;
  const name = document.getElementById('editRoadmapName').value.trim();
  if(!name) { showToast('Nama roadmap tidak boleh kosong!', 'error'); return; }
  roadmaps[editRoadmapKey].name = name;
  roadmaps[editRoadmapKey].emoji = document.getElementById('editRoadmapEmoji').value.trim() || '🧭';
  closeModal('modalEditRoadmap');
  renderRoadmapManageList();
  renderRoadmap();
  showToast('Roadmap berhasil diperbarui!', 'success');
}

function deleteRoadmap(key) {
  if(Object.keys(roadmaps).length <= 1) { showToast('Minimal harus ada 1 roadmap!', 'error'); return; }
  if(!confirm('Hapus roadmap "' + roadmaps[key].name + '" beserta semua skill di dalamnya?')) return;
  delete roadmaps[key];
  if(currentRoadmap === key) currentRoadmap = Object.keys(roadmaps)[0];
  renderRoadmapManageList();
  renderRoadmap();
  showToast('Roadmap dihapus', 'success');
}

function addRoadmap() {
  const name = document.getElementById('newRoadmapName').value.trim();
  if(!name) { showToast('Nama roadmap tidak boleh kosong!', 'error'); return; }
  const emoji = document.getElementById('newRoadmapEmoji').value.trim() || '🧭';
  const firstSkill = document.getElementById('newRoadmapSkill').value.trim() || 'Dasar-dasar';
  const key = 'rm_' + Date.now();
  roadmaps[key] = {
    name, emoji, progress: 0,
    skills: [ { name:firstSkill, status:'available', xp:100, materials:['Materi dasar'], prog:0 } ]
  };
  currentRoadmap = key;
  document.getElementById('newRoadmapName').value = '';
  document.getElementById('newRoadmapEmoji').value = '';
  document.getElementById('newRoadmapSkill').value = '';
  renderRoadmapManageList();
  renderRoadmap();
  closeModal('modalManageRoadmap');
  showToast('Roadmap "' + name + '" berhasil ditambahkan!', 'success');
}

