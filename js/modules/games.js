// Modul Language Games: Flashcard, Speed Quiz, Match, Typing, dan Memory
// ===================== GAMES =====================
let gameState = {};

function startGame(type) {
  document.getElementById('gameMenu').style.display = 'none';
  document.getElementById('gameArea').style.display = 'block';
  if(vocab.length === 0) {
    document.getElementById('gameArea').innerHTML = gameHeader('Vocabulary Kosong') + `<div class="game-area" style="text-align:center;padding:30px 0;">
      <div style="font-size:40px;margin-bottom:10px;">📭</div>
      <div style="font-size:14px;color:var(--text-muted);">Vocabulary kamu masih kosong, jadi game ini belum bisa dimainkan.</div>
      <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Tambah beberapa kata dulu di halaman Vocabulary.</div>
      <button class="btn-primary" style="margin-top:16px;" onclick="backToGameMenu();showPage('vocabulary')">+ Tambah Vocabulary</button>
    </div>`;
    return;
  }
  if(type==='flashcard') startFlashcard();
  else if(type==='speed') startSpeedQuiz();
  else if(type==='match') startMatch();
  else if(type==='typing') startTyping();
  else if(type==='memory') startMemory();
}

function backToGameMenu() {
  document.getElementById('gameMenu').style.display = 'block';
  document.getElementById('gameArea').style.display = 'none';
  if(gameState.timer) clearInterval(gameState.timer);
}

function gameHeader(title) {
  return `<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
    <button onclick="backToGameMenu()" class="btn-outline" style="font-size:12px;">← Kembali</button>
    <span style="font-size:15px;font-weight:700;color:var(--text);">${title}</span>
    <span style="margin-left:auto;font-size:12px;color:var(--text-muted);" id="gameScore">Benar: 0 | Salah: 0</span>
  </div>`;
}

function startFlashcard() {
  gameState = { type:'flashcard', cards:[...vocab].sort(()=>Math.random()-0.5), idx:0, correct:0, wrong:0 };
  renderFlashcard();
}

function renderFlashcard() {
  const area = document.getElementById('gameArea');
  const card = gameState.cards[gameState.idx % gameState.cards.length];
  area.innerHTML = gameHeader('Flashcard 🃏') + `<div class="game-area">
    <div class="flashcard" onclick="revealFC()" id="fcCard">
      <div class="fc-word">${card.word}</div>
      <div class="fc-romaji">${card.romaji} · Klik untuk lihat arti</div>
      <div class="fc-answer" id="fcAnswer">${card.meaning}</div>
    </div>
    <div class="fc-btns" id="fcBtns">
      <button class="btn-correct" onclick="nextFC(true)">✓ Tahu</button>
      <button class="btn-wrong" onclick="nextFC(false)">✗ Tidak Tahu</button>
    </div>
    <div style="font-size:12px;color:var(--text-muted);text-align:center;margin-top:8px;">${gameState.idx+1} / ${gameState.cards.length}</div>
  </div>`;
}

function revealFC() { document.getElementById('fcAnswer').style.display='block'; document.getElementById('fcBtns').style.display='flex'; }
function nextFC(correct) {
  if(correct) gameState.correct++; else gameState.wrong++;
  gameState.idx++;
  if(gameState.idx >= gameState.cards.length) { document.getElementById('gameArea').innerHTML = gameHeader('Flashcard 🃏') + `<div class="game-area"><div style="font-size:18px;font-weight:700;margin-bottom:10px;">🎉 Selesai!</div><div style="font-size:14px;color:var(--text-muted);">Benar: ${gameState.correct} | Salah: ${gameState.wrong}</div><div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Akurasi: ${Math.round((gameState.correct/gameState.cards.length)*100)}%</div><button class="btn-primary" style="margin-top:16px;" onclick="startFlashcard()">Ulangi</button></div>`; addXP(gameState.correct * 2); return; }
  renderFlashcard();
}

function startSpeedQuiz() {
  gameState = { type:'speed', cards:[...vocab].sort(()=>Math.random()-0.5), idx:0, score:0, timeLeft:60, timer:null };
  renderSpeedQuiz();
  gameState.timer = setInterval(() => {
    gameState.timeLeft--;
    const el = document.getElementById('speedTimer');
    if(el) el.textContent = gameState.timeLeft + 's';
    if(gameState.timeLeft <= 0) {
      clearInterval(gameState.timer);
      document.getElementById('gameArea').innerHTML = gameHeader('Speed Quiz ⚡') + `<div class="game-area"><div style="font-size:22px;font-weight:700;margin-bottom:8px;">⏰ Waktu Habis!</div><div style="font-size:16px;font-weight:600;color:var(--accent);">Skor: ${gameState.score}</div><button class="btn-primary" style="margin-top:14px;" onclick="startSpeedQuiz()">Main Lagi</button></div>`;
      addXP(gameState.score * 3);
    }
  }, 1000);
}

function renderSpeedQuiz() {
  const card = gameState.cards[gameState.idx % gameState.cards.length];
  const opts = [card];
  while(opts.length < 4) { const r = vocab[Math.floor(Math.random()*vocab.length)]; if(!opts.find(o=>o.id===r.id)) opts.push(r); }
  opts.sort(()=>Math.random()-0.5);
  document.getElementById('gameArea').innerHTML = gameHeader('Speed Quiz ⚡') + `<div class="game-area">
    <div style="display:flex;justify-content:space-between;margin-bottom:14px;">
      <span style="font-size:20px;font-weight:700;color:var(--text);">Skor: <span id="speedScore">${gameState.score}</span></span>
      <span style="font-size:20px;font-weight:700;color:${gameState.timeLeft<=10?'var(--danger)':'var(--accent)'};" id="speedTimer">${gameState.timeLeft}s</span>
    </div>
    <div style="font-size:28px;font-weight:700;text-align:center;margin:20px 0;color:var(--text);">${card.word}</div>
    <div>${opts.map((o,i)=>`<button class="quiz-opt" onclick="answerSpeed(${o.id===card.id})">${o.meaning}</button>`).join('')}</div>
  </div>`;
}

function answerSpeed(correct) {
  if(correct) { gameState.score++; gameState.idx++; renderSpeedQuiz(); }
  else { const btns = document.querySelectorAll('.quiz-opt'); btns.forEach(b=>{b.disabled=true;if(b.textContent===gameState.cards[gameState.idx%gameState.cards.length].meaning)b.classList.add('correct');else b.classList.add('wrong');}); setTimeout(()=>{gameState.idx++;renderSpeedQuiz();},800); }
}

function startMatch() {
  const cards = vocab.slice(0,6);
  gameState = { type:'match', cards, selected:[], matched:[], score:0 };
  const all = [...cards.map(c=>({id:c.id,text:c.word,type:'word',match:c.id})),...cards.map(c=>({id:c.id+'m',text:c.meaning,type:'meaning',match:c.id}))].sort(()=>Math.random()-0.5);
  gameState.all = all;
  renderMatch();
}

function renderMatch() {
  const area = document.getElementById('gameArea');
  area.innerHTML = gameHeader('Vocabulary Match 🔗') + `<div class="game-area">
    <div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">Pilih kata lalu pilih artinya. Pasangkan semua kata!</div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${gameState.all.map(c=>`<button onclick="selectMatch('${c.id}')" id="match_${c.id}" class="quiz-opt" style="padding:8px;font-size:12px;min-height:48px;${gameState.matched.includes(c.match)?'opacity:0.3;pointer-events:none;':''}${gameState.selected[0]&&gameState.selected[0].id===c.id?'border-color:var(--accent);background:var(--accent-light);':''}">${c.text}</button>`).join('')}</div>
    <div style="font-size:14px;font-weight:600;color:var(--accent);margin-top:12px;">✓ ${gameState.matched.length/2} / ${gameState.cards.length} pasang</div>
  </div>`;
}

function selectMatch(id) {
  const item = gameState.all.find(c=>c.id===id);
  if(!item) return;
  if(gameState.selected.length===0) { gameState.selected=[item]; renderMatch(); return; }
  const first = gameState.selected[0];
  if(first.id===id) { gameState.selected=[]; renderMatch(); return; }
  if(first.match===item.match && first.type!==item.type) {
    gameState.matched.push(item.match);
    gameState.selected=[];
    addXP(10);
    if(gameState.matched.length===gameState.cards.length) { setTimeout(()=>{ document.getElementById('gameArea').innerHTML=gameHeader('Vocabulary Match 🔗')+`<div class="game-area"><div style="font-size:22px;font-weight:700;">🎉 Semua pasangan ditemukan!</div><button class="btn-primary" style="margin-top:14px;" onclick="startMatch()">Main Lagi</button></div>`;},300); return; }
  } else { gameState.selected=[]; }
  renderMatch();
}

function startTyping() {
  gameState = { type:'typing', cards:[...vocab].sort(()=>Math.random()-0.5), idx:0, correct:0, wrong:0 };
  renderTyping();
}

function renderTyping() {
  const card = gameState.cards[gameState.idx % gameState.cards.length];
  document.getElementById('gameArea').innerHTML = gameHeader('Typing Challenge ⌨️') + `<div class="game-area">
    <div style="font-size:32px;font-weight:700;text-align:center;margin:20px 0;color:var(--text);">${card.word}</div>
    <div style="font-size:13px;color:var(--text-muted);text-align:center;margin-bottom:16px;">${card.romaji}</div>
    <input type="text" id="typingInput" class="form-input" placeholder="Ketik artinya..." style="text-align:center;font-size:15px;" onkeydown="if(event.key==='Enter')checkTyping('${card.meaning.toLowerCase()}')"/>
    <div style="text-align:center;margin-top:10px;"><button class="btn-primary" onclick="checkTyping('${card.meaning.toLowerCase()}')">Cek Jawaban</button></div>
    <div style="font-size:12px;color:var(--text-muted);text-align:center;margin-top:10px;">${gameState.idx+1}/${gameState.cards.length}</div>
  </div>`;
  setTimeout(()=>{const el=document.getElementById('typingInput');if(el)el.focus();},100);
}

function checkTyping(answer) {
  const input = document.getElementById('typingInput');
  if(!input) return;
  const val = input.value.trim().toLowerCase();
  const correct = answer.split('/').some(a => val.includes(a.trim().toLowerCase()) || a.trim().toLowerCase().includes(val));
  if(correct) { gameState.correct++; addXP(3); showToast('Benar! +3 XP ✓','success'); } else { gameState.wrong++; showToast('Salah. Jawaban: ' + answer,'error'); }
  gameState.idx++;
  if(gameState.idx >= gameState.cards.length) { document.getElementById('gameArea').innerHTML=gameHeader('Typing Challenge ⌨️')+`<div class="game-area"><div style="font-size:18px;font-weight:700;">Selesai!</div><div>Benar: ${gameState.correct} | Salah: ${gameState.wrong}</div><button class="btn-primary" style="margin-top:14px;" onclick="startTyping()">Ulangi</button></div>`; return; }
  setTimeout(renderTyping, 1500);
}

function startMemory() {
  const base = vocab.slice(0, 6);
  const cards = [...base.map(c=>({id:'w'+c.id,text:c.word,pair:c.id})),...base.map(c=>({id:'m'+c.id,text:c.meaning,pair:c.id}))].sort(()=>Math.random()-0.5);
  gameState = { type:'memory', cards, flipped:[], matched:[], moves:0 };
  renderMemory();
}

function renderMemory() {
  document.getElementById('gameArea').innerHTML = gameHeader('Memory Card 🧠') + `<div class="game-area">
    <div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">Langkah: <strong>${gameState.moves}</strong> | Pasangan: <strong>${gameState.matched.length/2}/${gameState.cards.length/2}</strong></div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;">${gameState.cards.map(c=>{
      const isFlipped=gameState.flipped.includes(c.id)||gameState.matched.includes(c.pair);
      const isMatched=gameState.matched.includes(c.pair);
      return `<div onclick="flipMemory('${c.id}')" style="height:60px;border-radius:8px;border:1.5px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:11px;font-weight:600;padding:6px;text-align:center;background:${isMatched?'#dcfce7':isFlipped?'var(--accent-light)':'var(--bg)'};color:${isMatched?'#166534':isFlipped?'var(--accent)':'var(--bg)'};pointer-events:${isMatched?'none':'auto'};transition:all 0.2s;">${isFlipped||isMatched?c.text:'?'}</div>`;
    }).join('')}</div>
    ${gameState.matched.length===gameState.cards.length?`<div style="text-align:center;margin-top:16px;"><div style="font-size:20px;font-weight:700;">🎉 Semua pasangan ditemukan!</div><div style="font-size:13px;color:var(--text-muted);">Total langkah: ${gameState.moves}</div><button class="btn-primary" style="margin-top:10px;" onclick="startMemory()">Main Lagi</button></div>`:''}
  </div>`;
}

function flipMemory(id) {
  if(gameState.flipped.length===2) return;
  if(gameState.flipped.includes(id)) return;
  gameState.flipped.push(id);
  renderMemory();
  if(gameState.flipped.length===2) {
    gameState.moves++;
    const [a,b] = gameState.flipped.map(fid=>gameState.cards.find(c=>c.id===fid));
    if(a&&b&&a.pair===b.pair) { gameState.matched.push(a.pair); gameState.flipped=[]; addXP(10); }
    else { setTimeout(()=>{ gameState.flipped=[]; renderMemory(); },800); }
  }
}

