// Modul Goals: target belajar dan checklist milestone tiap goal
// ===================== GOALS =====================
function goalProgress(g) {
  if(g.milestones && g.milestones.length) {
    return Math.round((g.milestones.filter(m=>m.done).length / g.milestones.length) * 100);
  }
  return g.progress || 0;
}

function renderGoals() {
  const container = document.getElementById('goalsList');
  const progressColors = {blue:'blue',pink:'pink',green:'green',purple:'purple',amber:'amber'};
  container.innerHTML = goals.map(g=>{
    const pct = goalProgress(g);
    g.progress = pct;
    const statusLabel = pct>=100?'Selesai ✓':'In Progress';
    const statusColor = pct>=100?'green':'blue';
    return `<div class="goal-card ${g.color==='pink'?'jlpt':g.color==='green'?'internship':g.color==='purple'?'english':''}" onclick="openGoalDetail(${g.id})" style="cursor:pointer;">
    <div class="goal-header">
      <div class="goal-emoji">${g.emoji}</div>
      <div style="flex:1;">
        <div class="goal-name">${g.name}</div>
        <div class="goal-target">🎯 Target: ${g.target}</div>
      </div>
      <span class="badge ${statusColor}">${statusLabel}</span>
    </div>
    <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">${g.desc}</div>
    <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;"><span style="color:var(--text-muted)">Progress${g.milestones?` (${g.milestones.filter(m=>m.done).length}/${g.milestones.length} milestone)`:''}</span><strong>${pct}%</strong></div>
    <div class="progress-bar"><div class="progress-fill ${progressColors[g.color]||'blue'}" style="width:${pct}%"></div></div>
    <div style="font-size:11px;color:var(--accent);margin-top:8px;">👆 Klik untuk lihat detail & breakdown progress</div>
  </div>`;
  }).join('');
}

function openGoalDetail(id) {
  const g = goals.find(g=>g.id===id);
  if(!g) return;
  currentGoalDetailId = id;
  const pct = goalProgress(g);
  document.getElementById('goalDetailTitle').textContent = g.emoji + ' ' + g.name;
  document.getElementById('goalDetailDesc').textContent = g.desc + ' · 🎯 Target: ' + g.target;
  document.getElementById('goalDetailPct').textContent = pct + '%';
  document.getElementById('goalDetailBar').style.width = pct + '%';
  const ms = document.getElementById('goalDetailMilestones');
  if(g.milestones && g.milestones.length) {
    ms.innerHTML = g.milestones.map((m,i)=>`<div class="checklist-row" onclick="toggleGoalMilestone(${g.id},${i})"><span class="material-check ${m.done?'done':''}">${m.done?'✓':''}</span><span style="${m.done?'text-decoration:line-through;color:var(--text-muted)':''}">${m.text}</span></div>`).join('');
  } else {
    ms.innerHTML = '<div style="font-size:12px;color:var(--text-muted);">Belum ada milestone. Klik Edit Goal untuk menambahkan breakdown progress.</div>';
  }
  openModal('modalGoalDetail');
}

function toggleGoalMilestone(id, idx) {
  const g = goals.find(g=>g.id===id);
  if(!g || !g.milestones[idx]) return;
  g.milestones[idx].done = !g.milestones[idx].done;
  const wasFull = goalProgress(g) >= 100;
  openGoalDetail(id);
  renderGoals();
  if(wasFull) { addXP(25); showToast('Goal "'+g.name+'" tercapai 100%! +25 XP 🎉','success'); }
  else logActivity(1,3);
}

let goalEditId = null;
function openAddGoal() {
  goalEditId = null;
  document.getElementById('modalGoalTitle').textContent = '🎯 Tambah Goal';
  document.getElementById('goalName').value='';
  document.getElementById('goalDesc').value='';
  document.getElementById('goalDate').value='';
  document.getElementById('goalEmoji').value='';
  document.getElementById('goalMilestones').value='';
  document.getElementById('goalDeleteBtn').style.display='none';
  openModal('modalGoal');
}

function editGoal(id) {
  const g = goals.find(g=>g.id===id);
  if(!g) return;
  goalEditId = id;
  document.getElementById('modalGoalTitle').textContent = '✏️ Edit Goal';
  document.getElementById('goalName').value = g.name;
  document.getElementById('goalDesc').value = g.desc;
  document.getElementById('goalDate').value = g.target;
  document.getElementById('goalEmoji').value = g.emoji;
  document.getElementById('goalMilestones').value = (g.milestones||[]).map(m=>m.text).join('\n');
  document.getElementById('goalDeleteBtn').style.display='inline-flex';
  openModal('modalGoal');
}

function saveGoal() {
  const name = document.getElementById('goalName').value.trim();
  if(!name) { showToast('Nama goal tidak boleh kosong!', 'error'); return; }
  const milestoneLines = document.getElementById('goalMilestones').value.split('\n').map(l=>l.trim()).filter(Boolean);
  if(goalEditId) {
    const g = goals.find(g=>g.id===goalEditId);
    if(g) {
      g.name = name;
      g.desc = document.getElementById('goalDesc').value.trim();
      g.target = document.getElementById('goalDate').value || g.target;
      g.emoji = document.getElementById('goalEmoji').value || g.emoji;
      if(milestoneLines.length) {
        const oldDone = {};
        (g.milestones||[]).forEach(m=>oldDone[m.text]=m.done);
        g.milestones = milestoneLines.map(text=>({text, done: !!oldDone[text]}));
      }
    }
    showToast('Goal berhasil diperbarui!','success');
  } else {
    goals.unshift({ id:Date.now(), name, desc:document.getElementById('goalDesc').value.trim(), emoji:document.getElementById('goalEmoji').value||'🎯', target:document.getElementById('goalDate').value||'Belum ditentukan', status:'inprogress', progress:0, color:'blue', milestones: milestoneLines.map(text=>({text,done:false})) });
    logActivity(1,3);
    showToast('Goal berhasil ditambahkan!','success');
  }
  closeModal('modalGoal');
  renderGoals();
}

function deleteGoal() {
  if(!goalEditId) return;
  if(!confirm('Hapus goal ini?')) return;
  goals = goals.filter(g=>g.id!==goalEditId);
  closeModal('modalGoal');
  renderGoals();
  showToast('Goal dihapus','success');
}

function quickDeleteGoal(id) {
  if(!confirm('Hapus goal ini?')) return;
  goals = goals.filter(g=>g.id!==id);
  renderGoals();
  showToast('Goal dihapus','success');
}

