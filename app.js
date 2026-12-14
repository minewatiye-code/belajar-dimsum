const DAILY_TOPICS = [
  { title: "Aljabar & Vieta Polinomial", desc: "Substitusi akar aritmetika & teorema faktor tanpa kertas coretan." },
  { title: "Teori Bilangan & Modulo", desc: "Pola siklus pangkat & Teorema Kecil Fermat." },
  { title: "Kinematika & Hukum Newton", desc: "Analisis gerak jatuh bebas dan gaya gesek kelas 10." },
  { title: "Stoikiometri & Konsep Mol", desc: "Perhitungan massa molar dan volume gas STP." },
  { title: "Kombinatorika & Peluang", desc: "Stars and bars, permutasi siklis, dan prinsip sarang merpati." },
  { title: "Eksponen, Logaritma & Deret", desc: "Deret geometri tak hingga dan manipulasi basis logaritma." },
  { title: "Geometri Segitiga & Lingkaran", desc: "Inradius (L/s), circumradius, dan Power of a Point." }
];

let store = JSON.parse(localStorage.getItem('lyceumx_v1')) || {
  streak: 1, xp: 0, dailyXP: 0, lastDate: '',
  history: [72, 76, 80, 78, 85, 88], apiKey: '', aiQuestions: []
};

function saveStore() {
  localStorage.setItem('lyceumx_v1', JSON.stringify(store));
  syncHeader();
}

function playSound(isCorrect) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const audio = new AudioCtx();
    const o = audio.createOscillator(), g = audio.createGain();
    o.connect(g); g.connect(audio.destination);
    o.type = isCorrect ? 'sine' : 'triangle';
    o.frequency.setValueAtTime(isCorrect ? 620 : 160, audio.currentTime);
    if (isCorrect) o.frequency.setValueAtTime(880, audio.currentTime + 0.08);
    g.gain.setValueAtTime(0.12, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.25);
    o.start(); o.stop(audio.currentTime + 0.25);
  } catch (e) {}
}

function safeGenerateQuestions(seedVal) {
  if (typeof buildProceduralSet === 'function') {
    return buildProceduralSet(seedVal);
  }
  const r = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const mid = r(2, 6), b = -3 * mid, c = 3 * mid * mid - 1, d = -mid * (mid * mid - 1);
  return [
    { sub: "Olimpiade • Vieta", q: `Akar x³ ${b}x² + ${c}x ${d} = 0 membentuk aritmetika. Salah satu akarnya?`, opts: [`${mid}`, `${mid + 2}`, `${mid + 4}`, `${mid - 3}`], ans: 0, exp: `Akar tengah = -b/3 = ${-b}/3 = ${mid}.` },
    { sub: "Matematika X", q: `Nilai dari ²log 16 + ³log 27 adalah...`, opts: ["5", "6", "7", "8"], ans: 2, exp: "4 + 3 = 7." },
    { sub: "Olimpiade • Modulo", q: `Sisa pembagian 2^2026 oleh 7 adalah...`, opts: ["1", "2", "4", "6"], ans: 1, exp: "2³ ≡ 1 (mod 7), 2026 = 3(675) + 1 → sisa 2¹ = 2." },
    { sub: "Fisika X", q: `Benda jatuh bebas dari 20 m (g=10). Waktu sampai tanah?`, opts: ["1 s", "2 s", "3 s", "4 s"], ans: 1, exp: "t = √(2h/g) = √4 = 2 s." },
    { sub: "Kombinatorika", q: `Solusi bulat non-negatif x + y + z = 5 adalah...`, opts: ["15", "21", "28", "36"], ans: 1, exp: "C(5+3-1, 2) = C(7,2) = 21." }
  ];
}

let currentSet = [], qIndex = 0, qScore = 0, qTimer = null, secLeft = 20, chartInstance = null;

window.addEventListener('DOMContentLoaded', () => {
  const now = new Date();
  const todayKey = now.toDateString();
  const dateEl = document.getElementById('today-date-label');
  if (dateEl) dateEl.innerText = now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });

  if (store.lastDate !== todayKey) {
    store.dailyXP = 0; store.lastDate = todayKey; saveStore();
  }

  const topic = DAILY_TOPICS[now.getDay()];
  document.getElementById('daily-topic-title').innerText = topic.title;
  document.getElementById('daily-topic-desc').innerText = topic.desc;
  if (store.apiKey) document.getElementById('gemini-key-input').value = store.apiKey;

  currentSet = (store.aiQuestions && store.aiQuestions.length) ? store.aiQuestions : safeGenerateQuestions();
  renderSubjects();
  renderCheats();
  initFlashcardDropdown();
  initChart();
  syncHeader();
  switchTab('home');
});

function syncHeader() {
  document.getElementById('ui-streak').innerText = store.streak;
  document.getElementById('ui-xp').innerText = store.xp;
  document.getElementById('daily-xp-lbl').innerText = `${store.dailyXP} / 100 XP`;
  document.getElementById('daily-xp-bar').style.width = `${Math.min(100, store.dailyXP)}%`;
}

window.switchTab = function(tabId) {
  document.querySelectorAll('.pane').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(`pane-${tabId}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach(b => {
    const active = b.dataset.tab === tabId;
    b.classList.toggle('bg-indigo-600', active);
    b.classList.toggle('text-white', active);
  });
  document.querySelectorAll('.m-tab').forEach(b => {
    b.classList.toggle('text-indigo-400', b.dataset.tab === tabId);
  });
};

function restoreQuizLayout() {
  document.getElementById('quiz-box').innerHTML = `
    <div class="flex items-center justify-between border-b border-slate-200 dark:border-line pb-4">
      <div>
        <span id="q-badge" class="text-[11px] font-bold uppercase tracking-wider text-indigo-400">Daily Challenge</span>
        <h2 class="font-display font-bold text-base">Pertanyaan <span id="q-num">1</span> dari <span id="q-total">5</span></h2>
      </div>
      <div class="flex items-center gap-3">
        <span id="q-timer" class="px-3 py-1.5 rounded-xl bg-rose-500/10 text-rose-400 font-mono font-bold text-xs">⏱️ 20s</span>
        <button onclick="closeQuiz()" class="text-xs text-slate-400 hover:text-rose-400">Tutup</button>
      </div>
    </div>
    <p id="q-prompt" class="font-display font-bold text-lg sm:text-xl leading-relaxed"></p>
    <div id="q-choices" class="grid grid-cols-1 sm:grid-cols-2 gap-3"></div>
    <div id="q-feedback" class="hidden p-4 rounded-2xl bg-slate-100 dark:bg-ink border border-slate-200 dark:border-line text-xs space-y-2"></div>
  `;
}

window.generateFreshDaily = function() {
  currentSet = safeGenerateQuestions(Math.floor(Math.random() * 999999));
  startDailySet();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.startDailySet = function() {
  if (!currentSet || !currentSet.length) currentSet = safeGenerateQuestions();
  qIndex = 0; qScore = 0;
  restoreQuizLayout();
  document.getElementById('quiz-box').classList.remove('hidden');
  renderQuestion();
};

window.startOlympiadDrill = function() {
  switchTab('home');
  generateFreshDaily();
};

window.closeQuiz = function() {
  clearInterval(qTimer);
  document.getElementById('quiz-box').classList.add('hidden');
};

window.renderQuestion = function() {
  clearInterval(qTimer);
  if (qIndex >= currentSet.length) {
    const finalPct = Math.round((qScore / currentSet.length) * 100);
    store.history.push(finalPct);
    if (store.history.length > 8) store.history.shift();
    saveStore();
    if (chartInstance) { chartInstance.data.datasets[0].data = store.history; chartInstance.update(); }
    if (typeof confetti === 'function') confetti({ particleCount: 75, spread: 65 });
    document.getElementById('quiz-box').innerHTML = `
      <div class="text-center py-6 space-y-3">
        <div class="text-4xl">🎯</div>
        <h3 class="font-display font-bold text-xl">Set Selesai! Skor: ${finalPct}</h3>
        <p class="text-xs text-slate-400">Benar ${qScore} dari ${currentSet.length} soal • Total XP: ${store.xp}</p>
        <button onclick="generateFreshDaily()" class="mt-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">🔄 Latihan Set Baru Lagi</button>
      </div>
    `;
    return;
  }

  const item = currentSet[qIndex];
  secLeft = 20;
  document.getElementById('q-badge').innerText = item.sub;
  document.getElementById('q-num').innerText = qIndex + 1;
  document.getElementById('q-total').innerText = currentSet.length;
  document.getElementById('q-prompt').innerText = item.q;
  document.getElementById('q-timer').innerText = `⏱️ ${secLeft}s`;
  document.getElementById('q-feedback').classList.add('hidden');

  document.getElementById('q-choices').innerHTML = item.opts.map((opt, idx) => `
    <button onclick="submitChoice(${idx})" class="choice-btn text-left p-4 rounded-2xl bg-slate-100 dark:bg-ink border border-slate-200 dark:border-line hover:border-indigo-500 font-semibold text-xs sm:text-sm transition">
      ${opt}
    </button>
  `).join('');

  qTimer = setInterval(() => {
    secLeft--;
    const tEl = document.getElementById('q-timer');
    if (tEl) tEl.innerText = `⏱️ ${secLeft}s`;
    if (secLeft <= 0) submitChoice(-1);
  }, 1000);
};

window.submitChoice = function(idx) {
  clearInterval(qTimer);
  const item = currentSet[qIndex];
  const isRight = idx === item.ans;
  playSound(isRight);

  if (isRight) {
    qScore++; store.xp += 20; store.dailyXP += 20; saveStore();
  }

  document.querySelectorAll('.choice-btn').forEach((b, i) => {
    b.disabled = true;
    if (i === item.ans) b.classList.add('border-emerald-500', 'bg-emerald-500/15', 'text-emerald-400');
    else if (i === idx) b.classList.add('border-rose-500', 'bg-rose-500/15', 'text-rose-400');
  });

  const fb = document.getElementById('q-feedback');
  fb.classList.remove('hidden');
  fb.innerHTML = `
    <div class="font-bold ${isRight ? 'text-emerald-400' : 'text-rose-400'}">${isRight ? '✅ Tepat! (+20 XP)' : '❌ Kurang tepat'}</div>
    <p class="text-slate-400">${item.exp}</p>
    <button onclick="qIndex++; renderQuestion()" class="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold">Lanjut →</button>
  `;
};

let selectedSub = 'Matematika';
function renderSubjects() {
  if (typeof CURRICULUM_10 === 'undefined') return;
  const filter = document.getElementById('subject-filter');
  filter.innerHTML = Object.keys(CURRICULUM_10).map(sub => `
    <button onclick="selectedSub='${sub}'; renderSubjects()" class="px-3 py-1.5 rounded-xl text-xs font-bold transition ${sub === selectedSub ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-panel border border-slate-200 dark:border-line'}">${sub}</button>
  `).join('');

  document.getElementById('lessons-container').innerHTML = CURRICULUM_10[selectedSub].map(les => `
    <div class="bg-white dark:bg-panel border border-slate-200 dark:border-line p-6 rounded-3xl space-y-3">
      <span class="text-[10px] font-bold uppercase text-indigo-400">${selectedSub}</span>
      <h3 class="font-display font-bold text-lg">${les.title}</h3>
      <div class="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/25 font-mono text-xs font-bold text-indigo-300">${les.formula}</div>
      <p class="text-xs text-slate-400 leading-relaxed">${les.summary}</p>
      <div class="pt-3 border-t border-slate-200 dark:border-line text-xs space-y-1">
        <p class="font-bold">Contoh: ${les.sampleQ}</p>
        <p class="text-emerald-400 font-semibold">Jawab: ${les.sampleA}</p>
      </div>
    </div>
  `).join('');
}

function renderCheats() {
  if (typeof OLYMPIAD_CHEATS === 'undefined') return;
  document.getElementById('cheat-sheets').innerHTML = OLYMPIAD_CHEATS.map(c => `
    <div class="bg-white dark:bg-panel border border-slate-200 dark:border-line p-5 rounded-3xl space-y-2">
      <span class="text-[10px] font-bold uppercase text-amber-400">${c.tag}</span>
      <h3 class="font-display font-bold text-base">${c.title}</h3>
      <p class="text-xs text-slate-400 whitespace-pre-line leading-relaxed">${c.body}</p>
    </div>
  `).join('');
}

let activeDeck = [], masteredCount = 0;
function initFlashcardDropdown() {
  if (typeof CURRICULUM_10 === 'undefined') return;
  const sel = document.getElementById('fc-mapel-select');
  sel.innerHTML = Object.keys(CURRICULUM_10).map(s => `<option value="${s}">${s}</option>`).join('');
  loadDeck('Matematika');
}

window.loadDeck = function(sub) {
  activeDeck = CURRICULUM_10[sub].map(item => ({ front: `${item.title}\n(${item.sampleQ})`, back: `${item.formula}\n\nJawab: ${item.sampleA}` }));
  masteredCount = 0;
  drawCard();
};

function drawCard() {
  document.getElementById('card-3d').classList.remove('rotate-y-180');
  document.getElementById('fc-left').innerText = `Antrian: ${activeDeck.length}`;
  document.getElementById('fc-done').innerText = `Hafal: ${masteredCount}`;
  if (!activeDeck.length) {
    document.getElementById('card-front').innerText = "🎉 Semua kartu dek ini sudah hafal!";
    document.getElementById('card-back').innerText = "Pilih mapel lain di kanan atas.";
    return;
  }
  document.getElementById('card-front').innerText = activeDeck[0].front;
  document.getElementById('card-back').innerText = activeDeck[0].back;
}

window.answerCard = function(known) {
  if (!activeDeck.length) return;
  const cur = activeDeck.shift();
  playSound(known);
  if (known) { masteredCount++; store.xp += 15; store.dailyXP += 15; saveStore(); }
  else { activeDeck.push(cur); }
  drawCard();
};

function initChart() {
  const ctx = document.getElementById('progressChart');
  if (!ctx || typeof Chart === 'undefined') return;
  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Hari Ini'],
      datasets: [{ label: 'Skor (%)', data: store.history, borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.15)', fill: true, tension: 0.4 }]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } } }
  });
}

window.saveApiKey = function() {
  store.apiKey = document.getElementById('gemini-key-input').value.trim();
  saveStore();
  document.getElementById('ai-status').innerText = "✅ API Key tersimpan di browser.";
};

window.fetchAISQuestions = async function() {
  if (!store.apiKey) {
    document.getElementById('ai-status').innerText = "⚠️ Masukkan Gemini API Key dulu ya bre.";
    return;
  }
  const btn = document.getElementById('btn-ai-gen');
  btn.disabled = true; btn.innerText = "⏳ Generating...";
  try {
    const prompt = `Buatkan 5 soal pilihan ganda tingkat SMA Kelas 10 Kurikulum Merdeka dan Olimpiade Matematika (campuran Matematika, Fisika, Biologi, Sosiologi, Ekonomi) dalam format JSON array murni tanpa markdown: [{"sub":"Nama Mapel","q":"Pertanyaan","opts":["A","B","C","D"],"ans":0,"exp":"Pembahasan singkat"}]`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${store.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const raw = data.candidates[0].content.parts[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      store.aiQuestions = parsed; currentSet = parsed; saveStore();
      document.getElementById('ai-status').innerText = "✅ 5 soal baru dari Gemini AI berhasil dibuat!";
    }
  } catch (err) {
    document.getElementById('ai-status').innerText = "❌ Gagal memanggil API. Cek kembali API Key kamu.";
  } finally {
    btn.disabled = false; btn.innerText = "✨ Generate Soal AI Sekarang";
  }
};
 initFlashcardDropdown() {
  const sel = document.getElementById('fc-mapel-select');
  sel.innerHTML = Object.keys(CURRICULUM_10).map(s => `<option value="${s}">${s}</option>`).join('');
  loadDeck('Matematika');
}

function loadDeck(sub) {
  activeDeck = CURRICULUM_10[sub].map(item => ({ front: `${item.title}\n(${item.sampleQ})`, back: `${item.formula}\n\nJawab: ${item.sampleA}` }));
  masteredCount = 0;
  drawCard();
}

function drawCard() {
  document.getElementById('card-3d').classList.remove('rotate-y-180');
  document.getElementById('fc-left').innerText = `Antrian: ${activeDeck.length}`;
  document.getElementById('fc-done').innerText = `Hafal: ${masteredCount}`;
  if (!activeDeck.length) {
    document.getElementById('card-front').innerText = "🎉 Semua kartu dek ini sudah hafal!";
    document.getElementById('card-back').innerText = "Pilih mapel lain di kanan atas.";
    return;
  }
  document.getElementById('card-front').innerText = activeDeck[0].front;
  document.getElementById('card-back').innerText = activeDeck[0].back;
}

function answerCard(known) {
  if (!activeDeck.length) return;
  const cur = activeDeck.shift();
  playSound(known);
  if (known) {
    masteredCount++;
    store.xp += 15; store.dailyXP += 15; saveStore();
  } else {
    activeDeck.push(cur);
  }
  drawCard();
}

// --- CHART & GEMINI API ---
function initChart() {
  chartInstance = new Chart(document.getElementById('progressChart'), {
    type: 'line',
    data: {
      labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Hari Ini'],
      datasets: [{ label: 'Skor (%)', data: store.history, borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.15)', fill: true, tension: 0.4 }]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } } }
  });
}

function saveApiKey() {
  store.apiKey = document.getElementById('gemini-key-input').value.trim();
  saveStore();
  document.getElementById('ai-status').innerText = "✅ API Key tersimpan di browser.";
}

async function fetchAISQuestions() {
  if (!store.apiKey) {
    document.getElementById('ai-status').innerText = "⚠️ Masukkan Gemini API Key dulu ya bre.";
    return;
  }
  const btn = document.getElementById('btn-ai-gen');
  btn.disabled = true; btn.innerText = "⏳ Generating...";
  try {
    const prompt = `Buatkan 5 soal pilihan ganda tingkat SMA Kelas 10 Kurikulum Merdeka dan Olimpiade Matematika (campuran Matematika, Fisika, Biologi, Sosiologi, Ekonomi) dalam format JSON array murni tanpa markdown: [{"sub":"Nama Mapel","q":"Pertanyaan","opts":["A","B","C","D"],"ans":0,"exp":"Pembahasan singkat"}]`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${store.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const raw = data.candidates[0].content.parts[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      store.aiQuestions = parsed;
      currentSet = parsed;
      saveStore();
      document.getElementById('ai-status').innerText = "✅ 5 soal baru dari Gemini AI berhasil dibuat! Klik 'Mulai Daily Set' di tab Daily.";
    }
  } catch (err) {
    document.getElementById('ai-status').innerText = "❌ Gagal memanggil API. Cek kembali API Key kamu.";
  } finally {
    btn.disabled = false; btn.innerText = "✨ Generate Soal AI Sekarang";
  }
}
 initFlashcardDropdown() {
  const sel = document.getElementById('fc-mapel-select');
  sel.innerHTML = Object.keys(CURRICULUM_10).map(s => `<option value="${s}">${s}</option>`).join('');
  loadDeck('Matematika');
}

function loadDeck(sub) {
  activeDeck = CURRICULUM_10[sub].map(item => ({ front: `${item.title}\n(${item.sampleQ})`, back: `${item.formula}\n\nJawab: ${item.sampleA}` }));
  masteredCount = 0;
  drawCard();
}

function drawCard() {
  document.getElementById('card-3d').classList.remove('rotate-y-180');
  document.getElementById('fc-left').innerText = `Antrian: ${activeDeck.length}`;
  document.getElementById('fc-done').innerText = `Hafal: ${masteredCount}`;
  if (!activeDeck.length) {
    document.getElementById('card-front').innerText = "🎉 Semua kartu dek ini sudah hafal!";
    document.getElementById('card-back').innerText = "Pilih mapel lain di kanan atas.";
    return;
  }
  document.getElementById('card-front').innerText = activeDeck[0].front;
  document.getElementById('card-back').innerText = activeDeck[0].back;
}

function answerCard(known) {
  if (!activeDeck.length) return;
  const cur = activeDeck.shift();
  playSound(known);
  if (known) {
    masteredCount++;
    store.xp += 15; store.dailyXP += 15; saveStore();
  } else {
    activeDeck.push(cur);
  }
  drawCard();
}

// --- CHART & GEMINI API ---
function initChart() {
  chartInstance = new Chart(document.getElementById('progressChart'), {
    type: 'line',
    data: {
      labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Hari Ini'],
      datasets: [{ label: 'Skor (%)', data: store.history, borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.15)', fill: true, tension: 0.4 }]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } } }
  });
}

function saveApiKey() {
  store.apiKey = document.getElementById('gemini-key-input').value.trim();
  saveStore();
  document.getElementById('ai-status').innerText = "✅ API Key tersimpan di browser.";
}

async function fetchAISQuestions() {
  if (!store.apiKey) {
    document.getElementById('ai-status').innerText = "⚠️ Masukkan Gemini API Key dulu ya bre.";
    return;
  }
  const btn = document.getElementById('btn-ai-gen');
  btn.disabled = true; btn.innerText = "⏳ Generating...";
  try {
    const prompt = `Buatkan 5 soal pilihan ganda tingkat SMA Kelas 10 Kurikulum Merdeka dan Olimpiade Matematika (campuran Matematika, Fisika, Biologi, Sosiologi, Ekonomi) dalam format JSON array murni tanpa markdown: [{"sub":"Nama Mapel","q":"Pertanyaan","opts":["A","B","C","D"],"ans":0,"exp":"Pembahasan singkat"}]`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${store.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const raw = data.candidates[0].content.parts[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      store.aiQuestions = parsed;
      currentSet = parsed;
      saveStore();
      document.getElementById('ai-status').innerText = "✅ 5 soal baru dari Gemini AI berhasil dibuat! Klik 'Mulai Daily Set' di tab Daily.";
    }
  } catch (err) {
    document.getElementById('ai-status').innerText = "❌ Gagal memanggil API. Cek kembali API Key kamu.";
  } finally {
    btn.disabled = false; btn.innerText = "✨ Generate Soal AI Sekarang";
  }
}
veDeck[0].back;
}

function answerCard(known) {
  if (!activeDeck.length) return;
  const cur = activeDeck.shift();
  playSound(known);
  if (known) {
    masteredCount++;
    store.xp += 15; store.dailyXP += 15; saveStore();
  } else {
    activeDeck.push(cur);
  }
  drawCard();
}

// --- CHART & GEMINI API ---
function initChart() {
  chartInstance = new Chart(document.getElementById('progressChart'), {
    type: 'line',
    data: {
      labels: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'Hari Ini'],
      datasets: [{ label: 'Skor (%)', data: store.history, borderColor: '#6366F1', backgroundColor: 'rgba(99,102,241,0.15)', fill: true, tension: 0.4 }]
    },
    options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 100 } } }
  });
}

function saveApiKey() {
  store.apiKey = document.getElementById('gemini-key-input').value.trim();
  saveStore();
  document.getElementById('ai-status').innerText = "✅ API Key tersimpan di browser.";
}

async function fetchAISQuestions() {
  if (!store.apiKey) {
    document.getElementById('ai-status').innerText = "⚠️ Masukkan Gemini API Key dulu ya bre.";
    return;
  }
  const btn = document.getElementById('btn-ai-gen');
  btn.disabled = true; btn.innerText = "⏳ Generating...";
  try {
    const prompt = `Buatkan 5 soal pilihan ganda tingkat SMA Kelas 10 Kurikulum Merdeka dan Olimpiade Matematika (campuran Matematika, Fisika, Biologi, Sosiologi, Ekonomi) dalam format JSON array murni tanpa markdown: [{"sub":"Nama Mapel","q":"Pertanyaan","opts":["A","B","C","D"],"ans":0,"exp":"Pembahasan singkat"}]`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${store.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const raw = data.candidates[0].content.parts[0].text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      store.aiQuestions = parsed;
      currentSet = parsed;
      saveStore();
      document.getElementById('ai-status').innerText = "✅ 5 soal baru dari Gemini AI berhasil dibuat! Klik 'Mulai Daily Set' di tab Daily.";
    }
  } catch (err) {
    document.getElementById('ai-status').innerText = "❌ Gagal memanggil API. Cek kembali API Key kamu.";
  } finally {
    btn.disabled = false; btn.innerText = "✨ Generate Soal AI Sekarang";
  }
}
