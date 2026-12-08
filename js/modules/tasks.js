// Modul Task Management: papan Kanban (Todo, In Progress, Done) dan filter tugas
// ===================== TASKS =====================
function renderTasks(filterPriority='all') {
  const cols = {todo:'colTodo', inprogress:'colProgress', done:'colDone'};
  const priorities = {high:'🔴',medium:'🟡',low:'🟢'};
  const priorityColors = {high:'danger',medium:'warning',low:'success'};
  const statusLabels = {todo:'Belum',inprogress:'Progress',done:'Selesai'};
  Object.values(cols).forEach(c => document.getElementById(c).innerHTML = '');
  let filtered = tasks;
  if(filterPriority !== 'all') filtered = filtered.filter(t=>t.priority===filterPriority);
  if(taskSemesterFilter !== 'all') filtered = filtered.filter(t=>(t.semester||'')===taskSemesterFilter);
  if(taskSearchQuery) filtered = filtered.filter(t=>t.title.toLowerCase().includes(taskSearchQuery)||(t.desc||'').toLowerCase().includes(taskSearchQuery));
  let counts = {todo:0,inprogress:0,done:0};
  filtered.forEach(t => {
    counts[t.status]++;
    const deadlineStr = t.deadline ? formatDeadline(t.deadline) : '';
    const statusBtns = ['todo','inprogress','done'].map(s=>`<button class="badge ${s===t.status?(s==='done'?'green':s==='inprogress'?'blue':'gray'):'gray'}" style="font-size:9px;border:none;cursor:pointer;${s===t.status?'opacity:1;font-weight:700;':'opacity:.55;'}" onclick="event.stopPropagation();setTaskStatus(${t.id},'${s}')">${statusLabels[s]}</button>`).join('');
    const card = `<div class="task-card">
      <div class="task-card-title">${t.title}</div>
      ${t.desc?`<div class="task-card-desc">${t.desc}</div>`:''}
      <div class="task-card-footer">
        <div class="priority-dot ${t.priority}"></div>
        <span class="badge ${priorityColors[t.priority]}" style="font-size:10px;">${priorities[t.priority]} ${t.priority.charAt(0).toUpperCase()+t.priority.slice(1)}</span>
        ${t.semester?`<span class="badge teal" style="font-size:10px;">🎓 Semester ${t.semester}</span>`:''}
        ${deadlineStr?`<span class="deadline-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${deadlineStr}</span>`:''}
      </div>
      <div style="display:flex;gap:5px;margin-top:8px;flex-wrap:wrap;">${statusBtns}</div>
      <div style="display:flex;gap:10px;margin-top:8px;border-top:1px solid var(--border);padding-top:7px;">
        <span style="font-size:11px;color:var(--accent);cursor:pointer;" onclick="event.stopPropagation();editTask(${t.id})">✏️ Edit</span>
        <span style="font-size:11px;color:var(--danger);cursor:pointer;" onclick="event.stopPropagation();quickDeleteTask(${t.id})">🗑️ Hapus</span>
      </div>
    </div>`;
    const colKey = t.status === 'inprogress' ? 'inprogress' : t.status;
    const colEl = document.getElementById(cols[colKey]);
    if(colEl) colEl.innerHTML += card;
  });
  document.getElementById('todoCount').textContent = counts.todo;
  document.getElementById('progressCount').textContent = counts.inprogress;
  document.getElementById('doneCount').textContent = counts.done;
  document.getElementById('statTasks').textContent = filtered.filter(t=>t.status!=='done').length;
}

function setTaskStatus(id, status) {
  const t = tasks.find(t=>t.id===id);
  if(!t) return;
  const wasDone = t.status === 'done';
  t.status = status;
  if(status === 'done' && !wasDone) { addXP(20); showToast('Tugas selesai! +20 XP 🎉', 'success'); }
  else { logActivity(1,3); showToast('Status tugas diubah ke "'+({todo:'Belum',inprogress:'Progress',done:'Selesai'}[status])+'"', 'default'); }
  renderTasks();
}

let taskSemesterFilter = 'all';
let taskSearchQuery = '';
function filterTaskPriority(val) { renderTasks(val); }
function filterTaskSemester(val) { taskSemesterFilter = val; renderTasks(); }
function filterTaskSearch(val) { taskSearchQuery = val.toLowerCase(); renderTasks(); }

let taskEditId = null;
function openAddTask() {
  taskEditId = null;
  document.getElementById('modalTaskTitle').textContent = '✅ Tambah Tugas Baru';
  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDesc').value = '';
  document.getElementById('taskPriority').value = 'medium';
  document.getElementById('taskDeadline').value = '';
  document.getElementById('taskSemester').value = '';
  document.getElementById('taskStatus').value = 'todo';
  document.getElementById('taskDeleteBtn').style.display = 'none';
  openModal('modalTask');
}

function editTask(id) {
  const t = tasks.find(t=>t.id===id);
  if(!t) return;
  taskEditId = id;
  document.getElementById('modalTaskTitle').textContent = '✏️ Edit Tugas';
  document.getElementById('taskTitle').value = t.title;
  document.getElementById('taskDesc').value = t.desc;
  document.getElementById('taskPriority').value = t.priority;
  document.getElementById('taskDeadline').value = t.deadline;
  document.getElementById('taskSemester').value = t.semester || '';
  document.getElementById('taskStatus').value = t.status;
  document.getElementById('taskDeleteBtn').style.display = 'inline-flex';
  openModal('modalTask');
}

function saveTask() {
  const title = document.getElementById('taskTitle').value.trim();
  if(!title) { showToast('Judul tugas tidak boleh kosong!', 'error'); return; }
  const data = { title, desc:document.getElementById('taskDesc').value.trim(), priority:document.getElementById('taskPriority').value, deadline:document.getElementById('taskDeadline').value, semester:document.getElementById('taskSemester').value, status:document.getElementById('taskStatus').value };
  if(taskEditId) {
    const t = tasks.find(t=>t.id===taskEditId);
    const wasDone = t ? t.status==='done' : false;
    if(t) Object.assign(t, data);
    if(data.status==='done' && !wasDone) addXP(20); else logActivity(1,3);
    showToast('Tugas berhasil diperbarui!', 'success');
  } else {
    tasks.unshift({ id:Date.now(), ...data });
    logActivity(1,3);
    showToast('Tugas berhasil ditambahkan!', 'success');
  }
  closeModal('modalTask');
  renderTasks();
}

function deleteTask() {
  if(!taskEditId) return;
  if(!confirm('Hapus tugas ini?')) return;
  tasks = tasks.filter(t=>t.id!==taskEditId);
  closeModal('modalTask');
  renderTasks();
  showToast('Tugas dihapus', 'success');
}

function quickDeleteTask(id) {
  if(!confirm('Hapus tugas ini?')) return;
  tasks = tasks.filter(t=>t.id!==id);
  renderTasks();
  showToast('Tugas dihapus', 'success');
}

