// Modul Resource Manager: daftar sumber belajar, filter kategori/tipe/status
// ===================== RESOURCES =====================
let resEditId = null;
let resStatusFilter = 'all';
let resTypeFilter = 'all';
let resCatFilter = 'all';
let resSearch = '';
const typeEmoji = { 'YouTube':'▶️', 'Artikel':'🔗', 'PDF':'📄', 'Ebook':'📚', 'Dokumentasi':'📱' };
const catBadgeColors = ['blue','green','purple','pink','amber','teal'];

function renderResources() {
  const statusColors = {'reading':'blue','completed':'green','not-started':'gray'};
  const statusLabels = {'reading':'Sedang Baca','completed':'Selesai','not-started':'Belum Mulai'};

  // Build category filter tabs dynamically from existing resource categories
  const cats = [...new Set(resources.map(r=>r.category).filter(Boolean))];
  const catTabsEl = document.getElementById('resCatTabs');
  if(catTabsEl) {
    catTabsEl.innerHTML = `<div class="filter-tab ${resCatFilter==='all'?'active':''}" onclick="filterResourcesCat('all',this)">📂 Semua Kategori</div>` +
      cats.map(c=>`<div class="filter-tab ${resCatFilter===c?'active':''}" onclick="filterResourcesCat('${c.replace(/'/g,"\\'")}',this)">${c}</div>`).join('');
  }
  const dl = document.getElementById('resCategoryOptions');
  if(dl) dl.innerHTML = cats.map(c=>`<option value="${c}">`).join('');

  let filtered = resources;
  if(resStatusFilter !== 'all') filtered = filtered.filter(r=>r.status===resStatusFilter);
  if(resTypeFilter !== 'all') filtered = filtered.filter(r=>r.type===resTypeFilter);
  if(resCatFilter !== 'all') filtered = filtered.filter(r=>r.category===resCatFilter);
  if(resSearch) filtered = filtered.filter(r=>r.name.toLowerCase().includes(resSearch)||r.url.toLowerCase().includes(resSearch));
  const list = document.getElementById('resourcesList');
  if(filtered.length===0) { list.innerHTML = '<div class="empty"><div class="empty-title">Tidak ada resource</div><div class="empty-sub">Coba ubah filter atau tambah resource baru</div></div>'; return; }

  const cardHTML = (r) => {
    const catIdx = cats.indexOf(r.category);
    const catColor = catIdx>=0 ? catBadgeColors[catIdx%catBadgeColors.length] : 'gray';
    return `<div class="resource-card">
    <div class="resource-icon" style="background:var(--bg);" onclick="editResource(${r.id})">${r.emoji}</div>
    <div class="resource-info" onclick="editResource(${r.id})">
      <div class="resource-name">${r.name}</div>
      <div class="resource-url">${r.url} · ${r.type}</div>
    </div>
    ${r.category && resCatFilter!=='all' ?`<span class="badge ${catColor}" style="font-size:10px;">${r.category}</span>`:''}
    <span class="badge ${statusColors[r.status]} resource-status-badge" title="Klik untuk ubah status" onclick="cycleResourceStatus(${r.id})">${statusLabels[r.status]}</span>
    <div class="resource-actions">
      <div class="action-btn" title="Edit" onclick="editResource(${r.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </div>
      <div class="action-btn" title="Hapus" onclick="quickDeleteResource(${r.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a2 2 0 012-2h0a2 2 0 012 2v2"/></svg>
      </div>
    </div>
  </div>`;
  };

  if(resCatFilter === 'all') {
    // Group by category so each language/topic has its own clearly separated section
    const groups = {};
    filtered.forEach(r => { const key = r.category || 'Tanpa Kategori'; if(!groups[key]) groups[key]=[]; groups[key].push(r); });
    list.innerHTML = Object.entries(groups).map(([cat, items]) => {
      const catIdx = cats.indexOf(cat);
      const catColor = catIdx>=0 ? catBadgeColors[catIdx%catBadgeColors.length] : 'gray';
      return `<div style="margin-bottom:18px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="badge ${catColor}" style="font-size:12px;">${cat}</span>
          <span style="font-size:11px;color:var(--text-muted);">${items.length} resource</span>
        </div>
        ${items.map(cardHTML).join('')}
      </div>`;
    }).join('');
  } else {
    list.innerHTML = filtered.map(cardHTML).join('');
  }
}

function filterResourcesSearch(val) { resSearch = val.toLowerCase(); renderResources(); }
function filterResourcesType(val) { resTypeFilter = val; renderResources(); }
function filterResourcesCat(val, el) { resCatFilter = val; renderResources(); }
function filterResourcesStatus(val, el) {
  resStatusFilter = val;
  document.querySelectorAll('#resFilterTabs .filter-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  renderResources();
}

function cycleResourceStatus(id) {
  const r = resources.find(r=>r.id===id);
  if(!r) return;
  const order = ['not-started','reading','completed'];
  const next = order[(order.indexOf(r.status)+1) % order.length];
  r.status = next;
  if(next === 'completed') { addXP(10); showToast(r.name + ' selesai dibaca! +10 XP', 'success'); }
  renderResources();
}

function openAddResource() {
  resEditId = null;
  document.getElementById('modalResourceTitle').textContent = '🔗 Tambah Resource';
  document.getElementById('resEmoji').value = '🔗';
  document.getElementById('resType').value = 'YouTube';
  document.getElementById('resName').value = '';
  document.getElementById('resUrl').value = '';
  document.getElementById('resCategory').value = '';
  document.getElementById('resStatus').value = 'not-started';
  document.getElementById('resDeleteBtn').style.display = 'none';
  openModal('modalResource');
}

function editResource(id) {
  const r = resources.find(r=>r.id===id);
  if(!r) return;
  resEditId = id;
  document.getElementById('modalResourceTitle').textContent = '✏️ Edit Resource';
  document.getElementById('resEmoji').value = r.emoji;
  document.getElementById('resType').value = r.type;
  document.getElementById('resName').value = r.name;
  document.getElementById('resUrl').value = r.url;
  document.getElementById('resCategory').value = r.category || '';
  document.getElementById('resStatus').value = r.status;
  document.getElementById('resDeleteBtn').style.display = 'inline-flex';
  openModal('modalResource');
}

function saveResource() {
  const name = document.getElementById('resName').value.trim();
  if(!name) { showToast('Nama resource tidak boleh kosong!', 'error'); return; }
  const type = document.getElementById('resType').value;
  const data = {
    name, type,
    url: document.getElementById('resUrl').value.trim() || '-',
    category: document.getElementById('resCategory').value.trim() || 'Umum',
    status: document.getElementById('resStatus').value,
    emoji: document.getElementById('resEmoji').value.trim() || typeEmoji[type] || '🔗',
  };
  if(resEditId) {
    const r = resources.find(r=>r.id===resEditId);
    if(r) Object.assign(r, data);
    showToast('Resource berhasil diperbarui!', 'success');
  } else {
    resources.unshift({ id:Date.now(), ...data });
    addXP(5);
    showToast('Resource berhasil ditambahkan! +5 XP', 'success');
  }
  closeModal('modalResource');
  renderResources();
}

function deleteResource() {
  if(!resEditId) return;
  if(!confirm('Hapus resource ini?')) return;
  resources = resources.filter(r=>r.id!==resEditId);
  closeModal('modalResource');
  renderResources();
  showToast('Resource dihapus', 'success');
}

function quickDeleteResource(id) {
  if(!confirm('Hapus resource ini?')) return;
  resources = resources.filter(r=>r.id!==id);
  renderResources();
  showToast('Resource dihapus', 'success');
}

