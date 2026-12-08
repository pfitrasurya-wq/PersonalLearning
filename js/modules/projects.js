// Modul Mini Projects: manajemen proyek mini, checklist, dan sinkronisasi ke portfolio
// ===================== PROJECTS =====================
let projEditId = null;

function updateProjectsSummary() {
  const active = projects.filter(p=>p.status!=='done').length;
  const done = projects.filter(p=>p.status==='done').length;
  const el = document.getElementById('projectsSummary');
  if(el) el.textContent = active + ' aktif · ' + done + ' selesai';
}

function renderProjects() {
  const statusColors = {inprogress:'blue',done:'green','not-started':'gray'};
  const statusLabels = {inprogress:'In Progress',done:'✓ Selesai','not-started':'Belum Mulai'};
  updateProjectsSummary();
  const list = document.getElementById('projectsList');
  if(projects.length === 0) { list.innerHTML = '<div class="empty"><div class="empty-title">Belum ada mini project</div><div class="empty-sub">Klik "Tambah Project" untuk memulai</div></div>'; return; }
  list.innerHTML = projects.map(p=>`<div class="card project-card" style="margin-bottom:12px;border-left:4px solid ${p.status==='done'?'var(--success)':p.status==='inprogress'?'var(--accent)':'var(--border)'};">
    <div class="project-actions">
      <div class="action-btn" title="Edit" onclick="editProject(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </div>
      <div class="action-btn" title="Hapus" onclick="quickDeleteProject(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a2 2 0 012-2h0a2 2 0 012 2v2"/></svg>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
      <div style="font-size:24px;">${p.emoji}</div>
      <div style="flex:1;">
        <div style="font-size:15px;font-weight:700;color:var(--text);">${p.name}</div>
        <div style="font-size:12px;color:var(--text-muted);">${p.tech}</div>
      </div>
      <span class="badge ${statusColors[p.status]}">${statusLabels[p.status]}</span>
    </div>
    <div style="display:flex;flex-direction:column;gap:2px;margin-bottom:10px;">${p.checklist.map((c,ci)=>`<div class="checklist-row" onclick="toggleProjectItem(${p.id},${ci})"><span class="material-check ${c.done?'done':''}">${c.done?'✓':''}</span><span style="${c.done?'text-decoration:line-through;color:var(--text-muted)':''}">${c.t}</span></div>`).join('')}</div>
    <div class="progress-bar"><div class="progress-fill ${statusColors[p.status]}" style="width:${p.progress}%"></div></div>
    <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);margin-top:4px;"><span>${p.progress}% selesai</span>${p.status==='done'?'<span style="color:var(--success);">✓ Masuk Portfolio!</span>':''}</div>
  </div>`).join('');
}

function toggleProjectItem(projId, itemIdx) {
  const p = projects.find(p=>p.id===projId);
  if(!p) return;
  p.checklist[itemIdx].done = !p.checklist[itemIdx].done;
  const doneCount = p.checklist.filter(c=>c.done).length;
  const wasDone = p.status === 'done';
  p.progress = Math.round((doneCount / p.checklist.length) * 100);
  p.status = p.progress === 100 ? 'done' : (doneCount > 0 ? 'inprogress' : 'not-started');
  if(p.status === 'done' && !wasDone) {
    addXP(25);
    showToast(p.name + ' selesai! +25 XP 🎉', 'success');
    syncProjectToPortfolio(p);
  }
  renderProjects();
}

function syncProjectToPortfolio(p) {
  if(portfolio.some(pf=>pf.fromProjectId === p.id)) return;
  const techArr = p.tech.split('·').map(t=>t.trim()).filter(Boolean);
  const colors = ['#dbeafe','#dcfce7','#ede9fe','#fef3c7','#fce7f3','#ccfbf1'];
  portfolio.push({ id:Date.now(), name:p.name, desc:'Mini project yang diselesaikan: ' + p.tech, tech:techArr, emoji:p.emoji, bg:colors[Math.floor(Math.random()*colors.length)], date:new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'}), repo:'', fromProjectId:p.id });
  renderPortfolio();
}

function openAddProject() {
  projEditId = null;
  document.getElementById('modalProjectTitle').textContent = '🚀 Tambah Mini Project';
  document.getElementById('projEmoji').value = '🚀';
  document.getElementById('projName').value = '';
  document.getElementById('projTech').value = '';
  document.getElementById('projChecklist').value = '';
  document.getElementById('projDeleteBtn').style.display = 'none';
  openModal('modalProject');
}

function editProject(id) {
  const p = projects.find(p=>p.id===id);
  if(!p) return;
  projEditId = id;
  document.getElementById('modalProjectTitle').textContent = '✏️ Edit Mini Project';
  document.getElementById('projEmoji').value = p.emoji;
  document.getElementById('projName').value = p.name;
  document.getElementById('projTech').value = p.tech;
  document.getElementById('projChecklist').value = p.checklist.map(c=>c.t).join('\n');
  document.getElementById('projDeleteBtn').style.display = 'inline-flex';
  openModal('modalProject');
}

function saveProject() {
  const name = document.getElementById('projName').value.trim();
  if(!name) { showToast('Nama project tidak boleh kosong!', 'error'); return; }
  const emoji = document.getElementById('projEmoji').value.trim() || '🚀';
  const tech = document.getElementById('projTech').value.trim() || 'Belum ditentukan';
  const items = document.getElementById('projChecklist').value.split('\n').map(t=>t.trim()).filter(Boolean);
  if(projEditId) {
    const p = projects.find(p=>p.id===projEditId);
    if(p) {
      p.name = name; p.emoji = emoji; p.tech = tech;
      const oldDone = {}; p.checklist.forEach(c=>oldDone[c.t]=c.done);
      p.checklist = (items.length?items:['Selesaikan project']).map(t=>({ t, done: oldDone[t]||false }));
      const doneCount = p.checklist.filter(c=>c.done).length;
      p.progress = Math.round((doneCount/p.checklist.length)*100);
      p.status = p.progress===100 ? 'done' : (doneCount>0 ? 'inprogress' : 'not-started');
      if(p.status==='done') syncProjectToPortfolio(p);
    }
    showToast('Project berhasil diperbarui!', 'success');
  } else {
    const checklist = (items.length?items:['Setup project','Implementasi fitur utama','Testing & finalisasi']).map(t=>({ t, done:false }));
    projects.unshift({ id:Date.now(), name, tech, status:'not-started', progress:0, checklist, emoji });
    showToast('Mini project berhasil ditambahkan!', 'success');
  }
  closeModal('modalProject');
  renderProjects();
}

function deleteProject() {
  if(!projEditId) return;
  if(!confirm('Hapus mini project ini?')) return;
  projects = projects.filter(p=>p.id!==projEditId);
  closeModal('modalProject');
  renderProjects();
  showToast('Project dihapus', 'success');
}

function quickDeleteProject(id) {
  if(!confirm('Hapus mini project ini?')) return;
  projects = projects.filter(p=>p.id!==id);
  renderProjects();
  showToast('Project dihapus', 'success');
}

