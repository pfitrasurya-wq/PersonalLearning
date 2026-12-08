// Modul Knowledge Base: manajemen catatan, filter, seleksi, dan ekspor PDF/Word/Excel
// ===================== KNOWLEDGE BASE =====================
let currentNoteFilter = 'all';
let currentNoteSearch = '';
let noteEditId = null;

const catColors = { kuliah:'blue', jp:'pink', en:'green', mobile:'purple', backend:'teal', pribadi:'gray' };
const catLabels = { kuliah:'📚 Kuliah', jp:'🌸 Bahasa Jepang', en:'🇬🇧 Inggris', mobile:'📱 Mobile Dev', backend:'⚙️ Backend', pribadi:'💭 Pribadi' };

let selectedNoteIds = new Set();

function renderNotes() {
  const grid = document.getElementById('notesGrid');
  let filtered = notes;
  if(currentNoteFilter !== 'all') filtered = filtered.filter(n => n.cat === currentNoteFilter);
  if(currentNoteSearch) filtered = filtered.filter(n => n.title.toLowerCase().includes(currentNoteSearch) || n.content.toLowerCase().includes(currentNoteSearch));
  document.getElementById('noteCountBadge').textContent = notes.length;
  document.getElementById('statNotes').textContent = notes.length;
  const selCountEl = document.getElementById('noteSelCount');
  if(selCountEl) selCountEl.textContent = selectedNoteIds.size > 0 ? selectedNoteIds.size + ' dipilih' : 'Pilih catatan untuk export';
  if(filtered.length === 0) { grid.innerHTML = '<div class="empty" style="grid-column:1/-1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg><div class="empty-title">Tidak ada catatan</div><div class="empty-sub">Buat catatan baru untuk memulai</div></div>'; return; }
  grid.innerHTML = filtered.map(n => `<div class="note-card ${selectedNoteIds.has(n.id)?'note-selected':''}" onclick="editNote(${n.id})">
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;">
      <div style="display:flex;align-items:center;gap:8px;">
        <input type="checkbox" onclick="event.stopPropagation();toggleNoteSelect(${n.id})" ${selectedNoteIds.has(n.id)?'checked':''} style="width:15px;height:15px;cursor:pointer;"/>
        <span class="badge ${catColors[n.cat]||'gray'}">${catLabels[n.cat]||n.cat}</span>
      </div>
      <div class="note-actions">
        <div class="action-btn" title="Generate Quiz dari catatan ini" onclick="event.stopPropagation();generateQuizFromNote(${n.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12" y2="17"/></svg>
        </div>
        <div class="action-btn" title="Export catatan ini" onclick="event.stopPropagation();exportSingleNoteMenu(${n.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        </div>
        <div class="action-btn" title="Hapus" onclick="event.stopPropagation();quickDeleteNote(${n.id})">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6m5 0V4a2 2 0 012-2h0a2 2 0 012 2v2"/></svg>
        </div>
      </div>
    </div>
    <div class="note-title">${n.title}</div>
    <div class="note-preview">${n.content}</div>
    <div class="note-meta">
      ${n.tags.slice(0,3).map(t=>`<span class="tag">#${t}</span>`).join('')}
      <span class="note-date">${n.date}</span>
    </div>
  </div>`).join('');
}

function toggleNoteSelect(id) {
  if(selectedNoteIds.has(id)) selectedNoteIds.delete(id); else selectedNoteIds.add(id);
  renderNotes();
}

function exportSingleNoteMenu(id) {
  selectedNoteIds = new Set([id]);
  renderNotes();
  showToast('1 catatan dipilih — klik tombol Export PDF/Word/Excel di atas', 'default');
}

function filterNotes(val) { currentNoteSearch = val.toLowerCase(); renderNotes(); }
function filterNotesCat(cat, el) {
  currentNoteFilter = cat;
  document.querySelectorAll('#noteFilterTabs .filter-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  renderNotes();
}

function openAddNote() {
  noteEditId = null;
  document.getElementById('modalNoteTitle').textContent = '📝 Tambah Catatan Baru';
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteCat').value = 'kuliah';
  document.getElementById('noteContent').value = '';
  document.getElementById('noteTags').value = '';
  document.getElementById('noteSemester').value = '';
  document.getElementById('noteDeleteBtn').style.display = 'none';
  openModal('modalNote');
}

function editNote(id) {
  const n = notes.find(n=>n.id===id);
  if(!n) return;
  noteEditId = id;
  document.getElementById('modalNoteTitle').textContent = '✏️ Edit Catatan';
  document.getElementById('noteTitle').value = n.title;
  document.getElementById('noteCat').value = n.cat;
  document.getElementById('noteContent').value = n.content;
  document.getElementById('noteTags').value = n.tags.join(', ');
  document.getElementById('noteSemester').value = n.semester || '';
  document.getElementById('noteDeleteBtn').style.display = 'inline-flex';
  openModal('modalNote');
}

function saveNote() {
  const title = document.getElementById('noteTitle').value.trim();
  const cat = document.getElementById('noteCat').value;
  const content = document.getElementById('noteContent').value.trim();
  const tags = document.getElementById('noteTags').value.split(',').map(t=>t.trim().replace('#','')).filter(Boolean);
  const semester = document.getElementById('noteSemester').value;
  if(!title) { showToast('Judul tidak boleh kosong!', 'error'); return; }
  if(noteEditId) {
    const n = notes.find(n=>n.id===noteEditId);
    if(n) { n.title=title; n.cat=cat; n.content=content; n.tags=tags; n.semester=semester; }
    showToast('Catatan berhasil diperbarui!', 'success');
  } else {
    notes.unshift({ id:Date.now(), title, cat, content, tags, semester, date:'Baru saja' });
    addXP(10);
    showToast('Catatan berhasil disimpan!', 'success');
  }
  closeModal('modalNote');
  renderNotes();
}

function deleteNote() {
  if(!noteEditId) return;
  if(!confirm('Hapus catatan ini?')) return;
  notes = notes.filter(n=>n.id!==noteEditId);
  closeModal('modalNote');
  renderNotes();
  showToast('Catatan dihapus', 'success');
}

function quickDeleteNote(id) {
  if(!confirm('Hapus catatan ini?')) return;
  notes = notes.filter(n=>n.id!==id);
  renderNotes();
  showToast('Catatan dihapus', 'success');
}

// ----- Knowledge Base Export -----
function selectAllNotes() {
  let filtered = notes;
  if(currentNoteFilter !== 'all') filtered = filtered.filter(n => n.cat === currentNoteFilter);
  filtered.forEach(n=>selectedNoteIds.add(n.id));
  renderNotes();
}
function clearNoteSelection() { selectedNoteIds.clear(); renderNotes(); }

function getNotesToExport() {
  if(selectedNoteIds.size > 0) return notes.filter(n=>selectedNoteIds.has(n.id));
  return null; // signal: nothing selected
}

function exportNotesPDF() {
  const toExport = getNotesToExport();
  if(!toExport) { showToast('Pilih dulu catatan yang mau di-export (centang minimal 1).', 'error'); return; }
  if(typeof window.jspdf === 'undefined') { showToast('Library PDF belum siap, coba lagi sebentar.', 'error'); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit:'pt', format:'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 50; let y = 70;
  doc.setFillColor(26,39,68); doc.rect(0,0,pageW,60,'F');
  doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(16);
  doc.text(toExport.length===1 ? '📚 ' + toExport[0].title : '📚 Knowledge Base — PLOS', margin, 38);
  doc.setTextColor(20,20,20);
  toExport.forEach((n,idx)=>{
    if(y > 740) { doc.addPage(); y = 50; }
    doc.setFillColor(243,244,246); doc.roundedRect(margin-8, y-16, pageW-margin*2+16, 22, 4, 4, 'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.setTextColor(79,126,248);
    doc.text(`${idx+1}. ${n.title}`, margin, y); y += 18;
    doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(110,110,110);
    doc.text(`Kategori: ${catLabels[n.cat]||n.cat}  ·  ${n.date}  ·  Tags: ${(n.tags||[]).join(', ')}`, margin, y); y += 16;
    doc.setTextColor(40,40,40); doc.setFontSize(10.5);
    const lines = doc.splitTextToSize(n.content, pageW-margin*2);
    doc.text(lines, margin, y); y += lines.length*13 + 20;
  });
  const fname = toExport.length===1 ? toExport[0].title.replace(/[^a-z0-9]+/gi,'_').slice(0,50) : 'knowledge_base_PLOS';
  doc.save(fname + '.pdf');
  showToast(toExport.length + ' catatan diekspor ke PDF! 📄', 'success');
}

function exportNotesWord() {
  const toExport = getNotesToExport();
  if(!toExport) { showToast('Pilih dulu catatan yang mau di-export (centang minimal 1).', 'error'); return; }
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Knowledge Base</title>
  <style>
    body{font-family:Calibri,Arial,sans-serif;color:#222;margin:40px;}
    h1{color:#1a2744;border-bottom:3px solid #4f7ef8;padding-bottom:10px;}
    .note{margin-bottom:22px;border-left:4px solid #4f7ef8;background:#f8faff;padding:12px 16px;border-radius:6px;}
    .note h2{font-size:15px;color:#4f7ef8;margin-bottom:2px;}
    .meta{font-size:11px;color:#777;margin-bottom:6px;}
    .tag{display:inline-block;background:#e8effe;color:#1d4ed8;border-radius:10px;padding:2px 9px;font-size:10px;margin-right:4px;}
    p{font-size:13px;line-height:1.6;}
  </style></head><body>
  <h1>📚 ${toExport.length===1 ? toExport[0].title : 'Knowledge Base — PLOS'}</h1>
  ${toExport.map((n,i)=>`<div class="note"><h2>${i+1}. ${n.title}</h2><div class="meta">Kategori: ${catLabels[n.cat]||n.cat} · ${n.date}</div><div>${(n.tags||[]).map(t=>`<span class="tag">#${t}</span>`).join('')}</div><p>${n.content}</p></div>`).join('')}
  </body></html>`;
  const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const fname = toExport.length===1 ? toExport[0].title.replace(/[^a-z0-9]+/gi,'_').slice(0,50) : 'knowledge_base_PLOS';
  a.href = url; a.download = fname + '.doc';
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(toExport.length + ' catatan diekspor ke Word! 📝', 'success');
}

function exportNotesExcel() {
  const toExport = getNotesToExport();
  if(!toExport) { showToast('Pilih dulu catatan yang mau di-export (centang minimal 1).', 'error'); return; }
  if(typeof XLSX === 'undefined') { showToast('Library Excel belum siap, coba lagi sebentar.', 'error'); return; }
  const rows = toExport.map(n => ({ Judul:n.title, Kategori: catLabels[n.cat]||n.cat, Isi:n.content, Tags:(n.tags||[]).join(', '), Tanggal:n.date }));
  const ws = XLSX.utils.json_to_sheet(rows);
  ws['!cols'] = [{wch:28},{wch:16},{wch:60},{wch:24},{wch:14}];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Knowledge Base');
  const fname = toExport.length===1 ? toExport[0].title.replace(/[^a-z0-9]+/gi,'_').slice(0,50) : 'knowledge_base_PLOS';
  XLSX.writeFile(wb, fname + '.xlsx');
  showToast(toExport.length + ' catatan diekspor ke Excel! 📊', 'success');
}

