// Modul Portfolio: etalase proyek selesai, link repo/demo, dan manajemen item
// ===================== PORTFOLIO =====================
let pfEditId = null;

function renderPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  const cards = portfolio.map(p=>`<div class="portfolio-card">
    <div class="portfolio-actions">
      <div class="action-btn" title="Edit" onclick="editPortfolio(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      </div>
      <div class="action-btn" title="Hapus" onclick="quickDeletePortfolio(${p.id})">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a2 2 0 012-2h0a2 2 0 012 2v2"/></svg>
      </div>
    </div>
    <div class="portfolio-thumb" style="background:${p.bg};">${p.emoji}</div>
    <div class="portfolio-body">
      <div class="portfolio-name">${p.name}</div>
      <div class="portfolio-desc">${p.desc}</div>
      <div class="portfolio-tech">${p.tech.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div style="font-size:11px;color:var(--text-muted);margin-bottom:10px;">📅 ${p.date}</div>
      <div class="portfolio-links">
        ${p.repo ? `<a href="https://${p.repo.replace(/^https?:\/\//,'')}" target="_blank" rel="noopener" class="btn-outline" style="font-size:12px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:13px;height:13px;"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>
          Buka Link
        </a>` : `<button class="btn-outline" style="font-size:12px;" onclick="editPortfolio(${p.id})">+ Tambah Link</button>`}
      </div>
    </div>
  </div>`).join('');
  grid.innerHTML = cards + `<div class="add-project-card" onclick="openAddPortfolio()">+ Tambah Project</div>`;
}

function openAddPortfolio() {
  pfEditId = null;
  document.getElementById('modalPortfolioTitle').textContent = '💼 Tambah Portfolio';
  document.getElementById('pfEmoji').value = '💼';
  document.getElementById('pfName').value = '';
  document.getElementById('pfDesc').value = '';
  document.getElementById('pfTech').value = '';
  document.getElementById('pfDate').value = new Date().toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
  document.getElementById('pfRepo').value = '';
  document.getElementById('pfDeleteBtn').style.display = 'none';
  openModal('modalPortfolio');
}

function editPortfolio(id) {
  const p = portfolio.find(p=>p.id===id);
  if(!p) return;
  pfEditId = id;
  document.getElementById('modalPortfolioTitle').textContent = '✏️ Edit Portfolio';
  document.getElementById('pfEmoji').value = p.emoji;
  document.getElementById('pfName').value = p.name;
  document.getElementById('pfDesc').value = p.desc;
  document.getElementById('pfTech').value = p.tech.join(', ');
  document.getElementById('pfDate').value = p.date;
  document.getElementById('pfRepo').value = p.repo || '';
  document.getElementById('pfDeleteBtn').style.display = 'inline-flex';
  openModal('modalPortfolio');
}

function savePortfolio() {
  const name = document.getElementById('pfName').value.trim();
  if(!name) { showToast('Nama project tidak boleh kosong!', 'error'); return; }
  const data = {
    name,
    emoji: document.getElementById('pfEmoji').value.trim() || '💼',
    desc: document.getElementById('pfDesc').value.trim(),
    tech: document.getElementById('pfTech').value.split(',').map(t=>t.trim()).filter(Boolean),
    date: document.getElementById('pfDate').value.trim() || 'Belum ditentukan',
    repo: document.getElementById('pfRepo').value.trim(),
  };
  if(pfEditId) {
    const p = portfolio.find(p=>p.id===pfEditId);
    if(p) Object.assign(p, data);
    showToast('Portfolio berhasil diperbarui!', 'success');
  } else {
    const colors = ['#dbeafe','#dcfce7','#ede9fe','#fef3c7','#fce7f3','#ccfbf1'];
    portfolio.unshift({ id:Date.now(), bg:colors[Math.floor(Math.random()*colors.length)], ...data });
    addXP(15);
    showToast('Portfolio berhasil ditambahkan! +15 XP', 'success');
  }
  closeModal('modalPortfolio');
  renderPortfolio();
}

function deletePortfolio() {
  if(!pfEditId) return;
  if(!confirm('Hapus item portfolio ini?')) return;
  portfolio = portfolio.filter(p=>p.id!==pfEditId);
  closeModal('modalPortfolio');
  renderPortfolio();
  showToast('Portfolio dihapus', 'success');
}

function quickDeletePortfolio(id) {
  if(!confirm('Hapus item portfolio ini?')) return;
  portfolio = portfolio.filter(p=>p.id!==id);
  renderPortfolio();
  showToast('Portfolio dihapus', 'success');
}

