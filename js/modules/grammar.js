// Modul Grammar Practice: kuis tata bahasa Inggris dan Jepang per level/era
// ===================== GRAMMAR =====================
function shuffleArr(arr) {
  const a = [...arr];
  for(let i=a.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}

let currentQuizSet = [];
const QUIZ_LENGTH = 8;

function getCurrentGrammarKey() {
  return currentGrammarLang === 'jp' ? currentGrammarJPLevel : currentGrammarEra;
}

function renderEraTabs() {
  const container = document.getElementById('grammarEraTabs');
  if(currentGrammarLang === 'jp') {
    const levels = [{k:'n5',label:'🔰 N5 (Dasar)'},{k:'n4',label:'📘 N4 (Menengah Awal)'},{k:'n3',label:'📗 N3 (Menengah)'}];
    container.innerHTML = levels.map(l=>`<div class="filter-tab ${l.k===currentGrammarJPLevel?'active':''}" onclick="switchGrammarEra('${l.k}',this)">${l.label}</div>`).join('');
  } else {
    const eras = [{k:'classic',label:'📖 Soal Klasik (zaman dulu)'},{k:'modern',label:'⚡ Soal Kekinian (zaman sekarang)'}];
    container.innerHTML = eras.map(e=>`<div class="filter-tab ${e.k===currentGrammarEra?'active':''}" onclick="switchGrammarEra('${e.k}',this)">${e.label}</div>`).join('');
  }
}

function initGrammar() {
  currentGrammarQ=0; grammarCorrect=0; grammarWrong=0;
  renderEraTabs();
  const pool = grammarQuestions[currentGrammarLang][getCurrentGrammarKey()];
  const picked = shuffleArr(pool).slice(0, Math.min(QUIZ_LENGTH, pool.length));
  currentQuizSet = picked.map(q => {
    const order = shuffleArr(q.opts.map((_,idx)=>idx));
    return { q:q.q, opts: order.map(idx=>q.opts[idx]), correct: order.indexOf(q.correct), explain:q.explain };
  });
  renderGrammarQ();
}
function switchGrammarLang(lang, el) {
  currentGrammarLang=lang;
  document.querySelectorAll('#page-grammar .filter-tabs')[0].querySelectorAll('.filter-tab').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  initGrammar();
}
function switchGrammarEra(key, el) {
  if(currentGrammarLang === 'jp') currentGrammarJPLevel = key; else currentGrammarEra = key;
  initGrammar();
  const msg = currentGrammarLang === 'jp' ? `Tingkat diganti ke ${key.toUpperCase()} 🌸` : (key==='modern' ? 'Soal disesuaikan dengan gaya bahasa kekinian ⚡' : 'Soal disesuaikan dengan gaya bahasa klasik 📖');
  showToast(msg, 'default');
}

function renderGrammarQ() {
  const qs = currentQuizSet;
  if(currentGrammarQ >= qs.length) {
    const acc = Math.round((grammarCorrect/qs.length)*100);
    document.getElementById('grammarQuestion').textContent = `Selesai! Akurasi kamu: ${acc}%`;
    document.getElementById('grammarOptions').innerHTML = `<button class="btn-primary" onclick="initGrammar()">Soal Baru (Acak Lagi)</button>`;
    document.getElementById('grammarNextBtn').style.display='none';
    addXP(grammarCorrect * 5);
    return;
  }
  const q = qs[currentGrammarQ];
  document.getElementById('grammarQ').textContent = `Pertanyaan ${currentGrammarQ+1} / ${qs.length}`;
  document.getElementById('grammarBar').style.width = ((currentGrammarQ/qs.length)*100) + '%';
  document.getElementById('grammarScore').textContent = 'Skor: ' + grammarCorrect;
  document.getElementById('grammarQuestion').textContent = q.q;
  document.getElementById('grammarExplain').style.display='none';
  document.getElementById('grammarNextBtn').style.display='none';
  const abc = ['a','b','c','d','e'];
  document.getElementById('grammarOptions').innerHTML = q.opts.map((o,i)=>`<button class="quiz-opt" onclick="answerGrammar(${i},${q.correct})">${abc[i]}) ${o}</button>`).join('');
  document.getElementById('grammarCorrectCount').textContent=grammarCorrect;
  document.getElementById('grammarWrongCount').textContent=grammarWrong;
  document.getElementById('grammarAccuracy').textContent=currentGrammarQ>0?Math.round((grammarCorrect/currentGrammarQ)*100)+'%':'0%';
}

function answerGrammar(idx, correct) {
  const btns = document.querySelectorAll('#grammarOptions .quiz-opt');
  btns.forEach(b=>b.disabled=true);
  btns[correct].classList.add('correct');
  grammarTotalAnswered++;
  if(!grammarStatsByLang[currentGrammarLang]) grammarStatsByLang[currentGrammarLang] = {correct:0,total:0};
  grammarStatsByLang[currentGrammarLang].total++;
  if(idx===correct){grammarCorrect++;grammarTotalCorrect++;grammarStatsByLang[currentGrammarLang].correct++;}else{btns[idx].classList.add('wrong');grammarWrong++;logActivity(1,1);}
  const q=currentQuizSet[currentGrammarQ];
  document.getElementById('grammarExplain').textContent='💡 '+q.explain;
  document.getElementById('grammarExplain').style.display='block';
  document.getElementById('grammarNextBtn').style.display='block';
  document.getElementById('grammarCorrectCount').textContent=grammarCorrect;
  document.getElementById('grammarWrongCount').textContent=grammarWrong;
  document.getElementById('grammarAccuracy').textContent=Math.round((grammarCorrect/(currentGrammarQ+1))*100)+'%';
}

function nextGrammar() { currentGrammarQ++; renderGrammarQ(); }

