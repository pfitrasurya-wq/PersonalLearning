// Modul Vocabulary Manager: daftar kosakata JP/EN, filter, dan favorit
// ===================== VOCABULARY =====================
let vocabFilter = 'all';
let vocabSearch = '';

const wordTypeLabels = { noun:'Noun', verb:'Verb', adjective:'Adjective', adverb:'Adverb', particle:'Particle', phrase:'Phrase', other:'Lainnya' };
const wordTypeColors = { noun:'blue', verb:'green', adjective:'purple', adverb:'amber', particle:'pink', phrase:'teal', other:'gray' };
let vocabTypeFilter = 'all';

function renderVocab() {
  let filtered = vocab;
  if(vocabFilter !== 'all') filtered = filtered.filter(v=>v.lang===vocabFilter);
  if(vocabTypeFilter !== 'all') filtered = filtered.filter(v=>(v.wordType||'other')===vocabTypeFilter);
  if(vocabSearch) filtered = filtered.filter(v=>v.word.includes(vocabSearch)||v.meaning.toLowerCase().includes(vocabSearch)||v.romaji.toLowerCase().includes(vocabSearch));
  const jpCount = vocab.filter(v=>v.lang==='jp').length;
  const enCount = vocab.filter(v=>v.lang==='en').length;
  document.getElementById('vocabTotal').textContent = vocab.length;
  document.getElementById('vocabJP').textContent = jpCount;
  document.getElementById('vocabEN').textContent = enCount;
  document.getElementById('vocabCountBadge').textContent = vocab.length;
  document.getElementById('statVocab').textContent = vocab.length;
  // Word-type filter tabs, built dynamically based on types actually in use
  const typeTabsEl = document.getElementById('vocabTypeTabs');
  if(typeTabsEl) {
    const usedTypes = [...new Set(vocab.map(v=>v.wordType||'other'))];
    typeTabsEl.innerHTML = `<div class="filter-tab ${vocabTypeFilter==='all'?'active':''}" onclick="filterVocabType('all',this)">Semua Jenis</div>` +
      usedTypes.map(t=>`<div class="filter-tab ${vocabTypeFilter===t?'active':''}" onclick="filterVocabType('${t}',this)">${wordTypeLabels[t]||t}</div>`).join('');
  }
  const list = document.getElementById('vocabList');
  if(filtered.length===0){list.innerHTML='<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 5h12M9 3v2m1.048 3.938A13.153 13.153 0 019 15a13.153 13.153 0 01-6-2.938"/><path d="M17 21l4-4-4-4"/><path d="M21 17H9"/></svg><div class="empty-title">Tidak ada kosakata</div><div class="empty-sub">Tambahkan kosakata baru</div></div>';return;}
  list.innerHTML = filtered.map(v=>`<div class="vocab-item">
    <div style="min-width:100px;">
      <div class="vocab-word">${v.word}</div>
      <div class="vocab-romaji">${v.romaji}</div>
    </div>
    <div style="flex:1;">
      <div class="vocab-meaning">${v.meaning}</div>
      ${v.example?`<div class="vocab-example">${v.example}</div>`:''}
    </div>
    <span class="badge ${wordTypeColors[v.wordType||'other']}" style="font-size:10px;">${wordTypeLabels[v.wordType||'other']}</span>
    <span class="badge ${v.lang==='jp'?'pink':'blue'}">${v.lang==='jp'?'🌸 Jepang':'🇬🇧 Inggris'}</span>
    <div class="vocab-star ${v.starred?'active':''}" onclick="toggleStar(${v.id})">
      <svg viewBox="0 0 24 24" fill="${v.starred?'currentColor':'none'}" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
    </div>
    <div class="action-btn" title="Edit" onclick="event.stopPropagation();editVocab(${v.id})" style="cursor:pointer;color:var(--text-muted);">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px;height:15px;"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
    </div>
    <div class="action-btn" title="Hapus" onclick="event.stopPropagation();quickDeleteVocab(${v.id})" style="cursor:pointer;color:var(--danger);">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:15px;height:15px;"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a2 2 0 012-2h0a2 2 0 012 2v2"/></svg>
    </div>
  </div>`).join('');
}

function toggleStar(id) { const v = vocab.find(v=>v.id===id); if(v) { v.starred=!v.starred; renderVocab(); } }
function filterVocab(val) { vocabSearch = val; renderVocab(); }
function filterVocabLang(val) { vocabFilter = val; renderVocab(); }
function filterVocabType(val, el) { vocabTypeFilter = val; renderVocab(); }

let vocabEditId = null;
function openAddVocab() {
  vocabEditId = null;
  document.getElementById('modalVocabTitle').textContent = '📚 Tambah Kosakata';
  document.getElementById('vocabLang').value='jp';
  document.getElementById('vocabWord').value='';
  document.getElementById('vocabRomaji').value='';
  document.getElementById('vocabType').value='noun';
  document.getElementById('vocabMeaning').value='';
  document.getElementById('vocabExample').value='';
  document.getElementById('vocabDeleteBtn').style.display='none';
  openModal('modalVocab');
}

function editVocab(id) {
  const v = vocab.find(v=>v.id===id);
  if(!v) return;
  vocabEditId = id;
  document.getElementById('modalVocabTitle').textContent = '✏️ Edit Kosakata';
  document.getElementById('vocabLang').value = v.lang;
  document.getElementById('vocabWord').value = v.word;
  document.getElementById('vocabRomaji').value = v.romaji;
  document.getElementById('vocabType').value = v.wordType || 'noun';
  document.getElementById('vocabMeaning').value = v.meaning;
  document.getElementById('vocabExample').value = v.example;
  document.getElementById('vocabDeleteBtn').style.display='inline-flex';
  openModal('modalVocab');
}

function saveVocab() {
  const word = document.getElementById('vocabWord').value.trim();
  const meaning = document.getElementById('vocabMeaning').value.trim();
  if(!word||!meaning) { showToast('Kata dan arti wajib diisi!','error'); return; }
  const data = { lang:document.getElementById('vocabLang').value, word, romaji:document.getElementById('vocabRomaji').value.trim(), wordType:document.getElementById('vocabType').value, meaning, example:document.getElementById('vocabExample').value.trim() };
  if(vocabEditId) {
    const v = vocab.find(v=>v.id===vocabEditId);
    if(v) Object.assign(v, data);
    showToast('Kosakata berhasil diperbarui!','success');
  } else {
    vocab.unshift({ id:Date.now(), starred:false, ...data });
    addXP(5);
    vocabAddedDates[todayKey(0)] = (vocabAddedDates[todayKey(0)]||0) + 1;
    updateVocabTargetStatusText();
    showToast('Kosakata berhasil ditambahkan! +5 XP','success');
  }
  closeModal('modalVocab');
  renderVocab();
}

function deleteVocab() {
  if(!vocabEditId) return;
  if(!confirm('Hapus kosakata ini?')) return;
  vocab = vocab.filter(v=>v.id!==vocabEditId);
  closeModal('modalVocab');
  renderVocab();
  showToast('Kosakata dihapus','success');
}

function quickDeleteVocab(id) {
  if(!confirm('Hapus kosakata ini?')) return;
  vocab = vocab.filter(v=>v.id!==id);
  renderVocab();
  showToast('Kosakata dihapus','success');
}

