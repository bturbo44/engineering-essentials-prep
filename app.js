// Interactive App Logic for Engineering Essentials Final Prep

const STORAGE_KEY = 'ee_final_prep_v1';

const state = {
  progress: {}, // { [questionId]: { correct: boolean } }
  knownCards: {}, // { [cardIndex]: boolean }
  theme: 'light',
  activeTab: 'dashboard',
  guideFilter: 'all',
  caliperShowAnswer: true,
  quiz: null,
  fc: {
    topic: 'all',
    deck: [],
    idx: 0,
    flipped: false
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.progress = parsed.progress || {};
      state.knownCards = parsed.knownCards || {};
      state.theme = parsed.theme || 'light';
    }
  } catch (_) {}
  applyTheme();
}

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        progress: state.progress,
        knownCards: state.knownCards,
        theme: state.theme
      })
    );
  } catch (_) {}
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const btn = document.getElementById('themeBtn');
  if (btn) btn.textContent = state.theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2400);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getTopicById(id) {
  return TOPICS.find((t) => t.id === id) || { name: id, shortName: id, badge: '' };
}

function getMissedQuestions() {
  return QUESTIONS.filter((q) => state.progress[q.id] && !state.progress[q.id].correct);
}

// ================= NAVIGATION =================
function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    const active = btn.dataset.tab === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  document.getElementById(`view-${tab}`).classList.add('active');

  if (tab === 'dashboard') renderDashboard();
  if (tab === 'guide') renderGuide();
  if (tab === 'flashcards') renderFlashcard();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ================= DASHBOARD =================
function renderDashboard() {
  const totalQ = QUESTIONS.length;
  const answeredIds = Object.keys(state.progress);
  const correctCount = answeredIds.filter((id) => state.progress[id].correct).length;
  const missedCount = answeredIds.length - correctCount;
  const accuracy = answeredIds.length ? Math.round((correctCount / answeredIds.length) * 100) : 0;

  let masteredTopics = 0;
  TOPICS.forEach((t) => {
    const qs = QUESTIONS.filter((q) => q.topic === t.id);
    const cor = qs.filter((q) => state.progress[q.id]?.correct).length;
    if (cor / qs.length >= 0.75) masteredTopics++;
  });

  document.getElementById('heroStats').innerHTML = `
    <div class="stat-pill"><div class="num">${answeredIds.length}/${totalQ}</div><div class="lbl">Practiced</div></div>
    <div class="stat-pill"><div class="num">${accuracy}%</div><div class="lbl">Accuracy</div></div>
    <div class="stat-pill"><div class="num">${masteredTopics}/${TOPICS.length}</div><div class="lbl">Topics >=75%</div></div>
  `;

  const missedBtn = document.getElementById('missedBtn');
  missedBtn.textContent = `Review Missed (${missedCount})`;
  missedBtn.disabled = missedCount === 0;

  const grid = document.getElementById('topicGrid');
  grid.innerHTML = TOPICS.map((t) => {
    const qs = QUESTIONS.filter((q) => q.topic === t.id);
    const done = qs.filter((q) => state.progress[q.id]).length;
    const cor = qs.filter((q) => state.progress[q.id]?.correct).length;
    const pct = Math.round((cor / qs.length) * 100);
    return `
      <div class="topic-card">
        <div class="topic-head">
          <h3>${t.name}</h3>
          <span class="topic-badge">${t.badge}</span>
        </div>
        <p>${t.summary}</p>
        <div>
          <div class="progress-meta">
            <span>Mastery: ${cor}/${qs.length} correct</span>
            <span>${done}/${qs.length} tried</span>
          </div>
          <div class="progress-track" style="margin-top:5px;">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        <div class="topic-actions">
          <button class="btn btn-primary btn-sm" type="button" onclick="launchTopicQuiz('${t.id}')">Practice ${qs.length} Qs</button>
          <button class="btn btn-secondary btn-sm" type="button" onclick="openTopicGuide('${t.id}')">Study Guide</button>
        </div>
      </div>
    `;
  }).join('');
}

function launchTopicQuiz(topicId) {
  switchTab('quiz');
  document.getElementById('quizTopicSelect').value = topicId;
  document.getElementById('quizCountSelect').value = '999';
  document.getElementById('quizModeSelect').value = 'study';
  startQuiz();
}

function openTopicGuide(topicId) {
  state.guideFilter = topicId;
  switchTab('guide');
}

// ================= PRACTICE QUIZ =================
function populateTopicSelects() {
  const quizSel = document.getElementById('quizTopicSelect');
  quizSel.innerHTML = `
    <option value="all">All 9 Topics (72 Questions)</option>
    <option value="missed">Missed Questions Only</option>
    ${TOPICS.map((t) => `<option value="${t.id}">${t.name} (8 Qs)</option>`).join('')}
  `;

  const fcSel = document.getElementById('fcTopicSelect');
  fcSel.innerHTML = `
    <option value="all">All 9 Topics (${FLASHCARDS.length} cards)</option>
    ${TOPICS.map((t) => `<option value="${t.id}">${t.shortName}</option>`).join('')}
  `;
}

function startQuiz(overrideCfg) {
  const topicVal = overrideCfg?.topic || document.getElementById('quizTopicSelect').value;
  const countVal = Number(overrideCfg?.count || document.getElementById('quizCountSelect').value);
  const modeVal = overrideCfg?.mode || document.getElementById('quizModeSelect').value;
  const shuffleVal = overrideCfg?.shuffle !== undefined ? overrideCfg.shuffle : document.getElementById('quizShuffleSelect').value === 'yes';

  let pool = [];
  if (topicVal === 'all') {
    pool = [...QUESTIONS];
  } else if (topicVal === 'missed') {
    pool = getMissedQuestions();
    if (!pool.length) {
      showToast('No missed questions right now — great job!');
      return;
    }
  } else {
    pool = QUESTIONS.filter((q) => q.topic === topicVal);
  }

  if (shuffleVal) pool = shuffleArray(pool);
  pool = pool.slice(0, Math.min(countVal, pool.length));

  if (state.quiz?.timerId) clearInterval(state.quiz.timerId);

  state.quiz = {
    questions: pool,
    mode: modeVal,
    idx: 0,
    answers: {}, // { [idx]: choiceIdx }
    flagged: {},
    elapsedSec: 0,
    timerId: null
  };

  if (modeVal === 'exam') {
    state.quiz.timerId = setInterval(() => {
      if (!state.quiz) return;
      state.quiz.elapsedSec++;
      const tEl = document.getElementById('quizTimerPill');
      if (tEl) tEl.textContent = formatTime(state.quiz.elapsedSec);
    }, 1000);
  }

  document.getElementById('quizSetupCard').style.display = 'none';
  document.getElementById('quizSummaryCard').style.display = 'none';
  document.getElementById('quizActiveCard').style.display = 'block';
  renderQuizQuestion();
}

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function renderQuizQuestion() {
  const qz = state.quiz;
  if (!qz) return;
  const q = qz.questions[qz.idx];
  const topic = getTopicById(q.topic);
  const chosen = qz.answers[qz.idx];
  const isAnswered = chosen !== undefined;
  const showFeedback = qz.mode === 'study' && isAnswered;
  const keys = ['A', 'B', 'C', 'D'];
  const pct = Math.round(((qz.idx + 1) / qz.questions.length) * 100);

  const diagramHtml = q.diagram ? `<div class="diagram-box">${renderDiagram(q.diagram)}</div>` : '';

  const choicesHtml = q.choices
    .map((choice, cIdx) => {
      let cls = 'choice-btn';
      if (showFeedback) {
        if (cIdx === q.answer) cls += ' correct';
        else if (cIdx === chosen) cls += ' wrong';
      } else if (chosen === cIdx) {
        cls += ' selected';
      }
      const disabled = showFeedback ? 'disabled' : '';
      return `
        <button class="${cls}" type="button" ${disabled} onclick="selectQuizChoice(${cIdx})">
          <span class="choice-key">${keys[cIdx]}</span>
          <span>${choice}</span>
        </button>
      `;
    })
    .join('');

  let expHtml = '';
  if (showFeedback) {
    const isRight = chosen === q.answer;
    expHtml = `
      <div class="explanation-box ${isRight ? 'is-correct' : 'is-wrong'}">
        <div class="explanation-title">${isRight ? 'Correct!' : `Not quite — Correct answer is ${keys[q.answer]}.`}</div>
        <div>${q.explanation}</div>
        ${q.formula ? `<div class="formula-chip">${q.formula}</div>` : ''}
      </div>
    `;
  }

  const isLast = qz.idx === qz.questions.length - 1;
  const nextLabel = isLast ? (qz.mode === 'exam' ? 'Submit Exam' : 'Finish & View Score') : 'Next Question ->';

  document.getElementById('quizActiveCard').innerHTML = `
    <div class="quiz-header">
      <div class="pill-row">
        <span class="pill accent">Q ${qz.idx + 1} of ${qz.questions.length}</span>
        <span class="pill">${topic.shortName}</span>
        <span class="pill ${q.difficulty === 'Challenge' ? 'warn' : ''}">${q.difficulty}</span>
        ${qz.mode === 'exam' ? `<span class="pill" id="quizTimerPill">${formatTime(qz.elapsedSec)}</span>` : ''}
      </div>
      <div class="pill-row">
        <button class="btn btn-secondary btn-sm" type="button" onclick="toggleFlagQuestion()">${qz.flagged[qz.idx] ? 'Flagged' : 'Flag'}</button>
        <button class="btn btn-secondary btn-sm" type="button" onclick="exitQuizToSetup()">Exit</button>
      </div>
    </div>

    <div class="progress-track">
      <div class="progress-fill" style="width:${pct}%"></div>
    </div>

    <div class="question-text">${q.question}</div>
    ${diagramHtml}
    <div class="choices">${choicesHtml}</div>
    ${expHtml}

    <div class="quiz-footer">
      <button class="btn btn-secondary" type="button" ${qz.idx === 0 ? 'disabled' : ''} onclick="stepQuiz(-1)">&larr; Previous</button>
      <span style="font-size:0.78rem;color:var(--muted);">Shortcuts: 1-4 to answer, Enter for next</span>
      <button class="btn btn-primary" type="button" onclick="${isLast ? 'finishQuiz()' : 'stepQuiz(1)'}">${nextLabel}</button>
    </div>
  `;
}

function selectQuizChoice(choiceIdx) {
  const qz = state.quiz;
  if (!qz) return;
  const q = qz.questions[qz.idx];
  if (qz.mode === 'study' && qz.answers[qz.idx] !== undefined) return;

  qz.answers[qz.idx] = choiceIdx;
  if (qz.mode === 'study') {
    state.progress[q.id] = { correct: choiceIdx === q.answer };
    saveState();
  }
  renderQuizQuestion();
}

function toggleFlagQuestion() {
  if (!state.quiz) return;
  state.quiz.flagged[state.quiz.idx] = !state.quiz.flagged[state.quiz.idx];
  renderQuizQuestion();
}

function stepQuiz(delta) {
  const qz = state.quiz;
  if (!qz) return;
  const next = qz.idx + delta;
  if (next >= 0 && next < qz.questions.length) {
    qz.idx = next;
    renderQuizQuestion();
  }
}

function finishQuiz() {
  const qz = state.quiz;
  if (!qz) return;
  if (qz.timerId) clearInterval(qz.timerId);

  let correct = 0;
  const byTopic = {};
  const keys = ['A', 'B', 'C', 'D'];

  qz.questions.forEach((q, idx) => {
    const chosen = qz.answers[idx];
    const isCorrect = chosen === q.answer;
    if (isCorrect) correct++;
    if (chosen !== undefined) {
      state.progress[q.id] = { correct: isCorrect };
    }
    if (!byTopic[q.topic]) byTopic[q.topic] = { total: 0, correct: 0 };
    byTopic[q.topic].total++;
    if (isCorrect) byTopic[q.topic].correct++;
  });
  saveState();

  const total = qz.questions.length;
  const pct = Math.round((correct / total) * 100);
  const verdict =
    pct >= 90 ? 'Exam Ready!' : pct >= 75 ? 'Solid — polish a few weak spots.' : 'Keep practicing — review the explanations below!';

  const topicBreakdownHtml = Object.entries(byTopic)
    .map(([tid, stats]) => {
      const t = getTopicById(tid);
      const tPct = Math.round((stats.correct / stats.total) * 100);
      return `<span class="pill ${tPct >= 75 ? 'accent' : 'warn'}">${t.shortName}: ${stats.correct}/${stats.total} (${tPct}%)</span>`;
    })
    .join('');

  const reviewHtml = qz.questions
    .map((q, idx) => {
      const chosen = qz.answers[idx];
      const isRight = chosen === q.answer;
      const chosenText = chosen !== undefined ? `${keys[chosen]}. ${q.choices[chosen]}` : 'Unanswered';
      return `
        <div class="review-item ${isRight ? 'correct' : 'wrong'}">
          <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong>Q${idx + 1}. ${q.question}</strong>
            <span class="pill">${getTopicById(q.topic).shortName}</span>
          </div>
          <div style="font-size:0.88rem;margin-bottom:6px;">
            <div>Your answer: <strong>${chosenText}</strong></div>
            ${!isRight ? `<div>Correct answer: <strong style="color:var(--success);">${keys[q.answer]}. ${q.choices[q.answer]}</strong></div>` : ''}
          </div>
          <div style="font-size:0.86rem;color:var(--muted);">${q.explanation}</div>
          ${q.formula ? `<div class="formula-chip">${q.formula}</div>` : ''}
        </div>
      `;
    })
    .join('');

  document.getElementById('quizActiveCard').style.display = 'none';
  const sumCard = document.getElementById('quizSummaryCard');
  sumCard.style.display = 'block';
  sumCard.innerHTML = `
    <div class="quiz-header">
      <div>
        <h2>Quiz Results: ${correct} / ${total} (${pct}%)</h2>
        <p style="color:var(--muted);margin-top:4px;">${verdict}${qz.mode === 'exam' ? ` &bull; Time: ${formatTime(qz.elapsedSec)}` : ''}</p>
      </div>
      <div class="pill-row">
        <button class="btn btn-primary" type="button" onclick="exitQuizToSetup()">New Quiz</button>
        <button class="btn btn-secondary" type="button" onclick="switchTab('dashboard')">Dashboard</button>
      </div>
    </div>
    <div class="pill-row" style="margin:14px 0 18px;">${topicBreakdownHtml}</div>
    <h3 style="margin-bottom:10px;">Full Question-by-Question Review</h3>
    ${reviewHtml}
  `;
}

function exitQuizToSetup() {
  if (state.quiz?.timerId) clearInterval(state.quiz.timerId);
  state.quiz = null;
  document.getElementById('quizActiveCard').style.display = 'none';
  document.getElementById('quizSummaryCard').style.display = 'none';
  document.getElementById('quizSetupCard').style.display = 'block';
}

// ================= STUDY GUIDE & LABS =================
function updateCaliperLab() {
  const slider = document.getElementById('caliperSlider');
  const val = Number(slider.value) / 1000;
  document.getElementById('caliperLabSvg').innerHTML = renderCaliperSVG(val, state.caliperShowAnswer);
  document.getElementById('caliperValueLabel').textContent = state.caliperShowAnswer ? `${val.toFixed(3)}"` : '?.???"';
  document.getElementById('caliperToggleAnsBtn').textContent = state.caliperShowAnswer ? 'Hide Answer' : 'Reveal Answer';
}

function updateCalculators() {
  // 1. Gear Ratio
  const nin = Math.max(1, Number(document.getElementById('calcNin').value) || 1);
  const nout = Math.max(1, Number(document.getElementById('calcNout').value) || 1);
  const rpm = Math.max(0, Number(document.getElementById('calcRpm').value) || 0);
  const tq = Math.max(0, Number(document.getElementById('calcTorque').value) || 0);
  const gr = nout / nin;
  const rpmOut = rpm / gr;
  const tqOut = tq * gr;
  document.getElementById('gearCalcOut').innerHTML =
    `GR = ${gr.toFixed(2)} : 1<br>Out Speed = ${rpmOut.toFixed(1)} RPM<br>Out Torque = ${tqOut.toFixed(2)} N-m`;

  // 2. Ohm's Law
  const v = Math.max(0, Number(document.getElementById('calcV').value) || 0);
  const r1 = Math.max(0.01, Number(document.getElementById('calcR1').value) || 1);
  const r2 = Math.max(0, Number(document.getElementById('calcR2').value) || 0);
  const wiring = document.getElementById('calcWiring').value;
  let rt = r1;
  if (r2 > 0) {
    rt = wiring === 'series' ? r1 + r2 : (r1 * r2) / (r1 + r2);
  }
  const current = v / rt;
  const power = v * current;
  document.getElementById('ohmCalcOut').innerHTML =
    `R_total = ${rt.toFixed(2)} Ω<br>I = ${current.toFixed(3)} A (${(current * 1000).toFixed(1)} mA)<br>Power = ${power.toFixed(2)} W`;

  // 3. IMA / AMA / Efficiency
  const de = Math.max(0.01, Number(document.getElementById('calcDe').value) || 1);
  const dr = Math.max(0.01, Number(document.getElementById('calcDr').value) || 1);
  const fr = Math.max(0.01, Number(document.getElementById('calcFr').value) || 1);
  const fe = Math.max(0.01, Number(document.getElementById('calcFe').value) || 1);
  const ima = de / dr;
  const ama = fr / fe;
  const eff = (ama / ima) * 100;
  document.getElementById('maCalcOut').innerHTML =
    `IMA = ${ima.toFixed(2)}<br>AMA = ${ama.toFixed(2)}<br>Efficiency = ${eff.toFixed(1)}%`;
}

function renderGuide() {
  const bar = document.getElementById('guideFilterBar');
  bar.innerHTML = `
    <button class="chip-btn ${state.guideFilter === 'all' ? 'active' : ''}" type="button" onclick="setGuideFilter('all')">All 9 Topics</button>
    ${TOPICS.map(
      (t) => `<button class="chip-btn ${state.guideFilter === t.id ? 'active' : ''}" type="button" onclick="setGuideFilter('${t.id}')">${t.shortName}</button>`
    ).join('')}
  `;

  const list = state.guideFilter === 'all' ? TOPICS : TOPICS.filter((t) => t.id === state.guideFilter);
  document.getElementById('guideContent').innerHTML = list
    .map(
      (t) => `
      <div class="card guide-section">
        <div class="topic-head">
          <div>
            <h3>${t.name}</h3>
            <p style="font-size:0.86rem;color:var(--muted);">${t.summary}</p>
          </div>
          <button class="btn btn-primary btn-sm" type="button" onclick="launchTopicQuiz('${t.id}')">Quiz This Topic</button>
        </div>

        <div class="formula-grid">
          ${t.formulas.map((f) => `<div class="formula-card"><code>${f.expr}</code><span>${f.desc}</span></div>`).join('')}
        </div>

        <ul class="bullet-list">
          ${t.keyPoints.map((pt) => `<li>${pt}</li>`).join('')}
        </ul>

        <div class="tip-box">${t.examTrap}</div>
      </div>
    `
    )
    .join('');

  updateCaliperLab();
  updateCalculators();
}

function setGuideFilter(id) {
  state.guideFilter = id;
  renderGuide();
}

// ================= FLASHCARDS =================
function buildFlashcardDeck(shuffle = false) {
  const topic = document.getElementById('fcTopicSelect').value;
  let cards = FLASHCARDS.map((c, i) => ({ ...c, _id: i }));
  if (topic !== 'all') cards = cards.filter((c) => c.topic === topic);
  if (shuffle) cards = shuffleArray(cards);
  state.fc.topic = topic;
  state.fc.deck = cards;
  state.fc.idx = 0;
  state.fc.flipped = false;
  renderFlashcard();
}

function renderFlashcard() {
  if (!state.fc.deck.length) buildFlashcardDeck(false);
  const card = state.fc.deck[state.fc.idx];
  const box = document.getElementById('flashcardBox');
  box.classList.toggle('flipped', state.fc.flipped);

  document.getElementById('fcSideLabel').textContent = state.fc.flipped
    ? `ANSWER • ${getTopicById(card.topic).shortName}`
    : `QUESTION • ${getTopicById(card.topic).shortName}`;
  document.getElementById('fcText').textContent = state.fc.flipped ? card.back : card.front;
  document.getElementById('fcHint').textContent = state.fc.flipped
    ? 'Click or press Space to show question'
    : 'Click or press Space to reveal answer';
  document.getElementById('fcCounter').textContent = `${state.fc.idx + 1} / ${state.fc.deck.length}`;

  const known = !!state.knownCards[card._id];
  const knowBtn = document.getElementById('fcKnowBtn');
  knowBtn.textContent = known ? 'Known ✓' : 'Mark Known';
  knowBtn.className = known ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
}

// ================= EVENT WIRING =================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  populateTopicSelects();
  renderDashboard();
  buildFlashcardDeck(false);
  updateCaliperLab();
  updateCalculators();

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('themeBtn').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  document.getElementById('shareBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Site link copied! Send it to your friends.');
    } catch (_) {
      showToast('Copy the URL from your browser address bar to share!');
    }
  });

  document.getElementById('quickSprintBtn').addEventListener('click', () => {
    switchTab('quiz');
    startQuiz({ topic: 'all', count: 15, mode: 'study', shuffle: true });
  });

  document.getElementById('fullExamBtn').addEventListener('click', () => {
    switchTab('quiz');
    startQuiz({ topic: 'all', count: 999, mode: 'exam', shuffle: true });
  });

  document.getElementById('missedBtn').addEventListener('click', () => {
    switchTab('quiz');
    startQuiz({ topic: 'missed', count: 999, mode: 'study', shuffle: true });
  });

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    if (!confirm('Reset all saved quiz progress and flashcard checkmarks?')) return;
    state.progress = {};
    state.knownCards = {};
    saveState();
    renderDashboard();
    showToast('Progress reset.');
  });

  document.getElementById('startQuizBtn').addEventListener('click', () => startQuiz());

  // Caliper lab
  document.getElementById('caliperSlider').addEventListener('input', updateCaliperLab);
  document.getElementById('caliperToggleAnsBtn').addEventListener('click', () => {
    state.caliperShowAnswer = !state.caliperShowAnswer;
    updateCaliperLab();
  });
  document.getElementById('caliperRandomBtn').addEventListener('click', () => {
    const randVal = Math.floor(Math.random() * 2450) + 25;
    document.getElementById('caliperSlider').value = randVal;
    state.caliperShowAnswer = false;
    updateCaliperLab();
  });

  // Calculators
  ['calcNin', 'calcNout', 'calcRpm', 'calcTorque', 'calcV', 'calcR1', 'calcR2', 'calcWiring', 'calcDe', 'calcDr', 'calcFr', 'calcFe'].forEach((id) => {
    document.getElementById(id).addEventListener('input', updateCalculators);
    document.getElementById(id).addEventListener('change', updateCalculators);
  });
  document.getElementById('printGuideBtn').addEventListener('click', () => window.print());

  // Flashcards
  document.getElementById('fcTopicSelect').addEventListener('change', () => buildFlashcardDeck(false));
  document.getElementById('fcShuffleBtn').addEventListener('click', () => buildFlashcardDeck(true));
  document.getElementById('flashcardBox').addEventListener('click', () => {
    state.fc.flipped = !state.fc.flipped;
    renderFlashcard();
  });
  document.getElementById('fcPrevBtn').addEventListener('click', () => {
    state.fc.idx = (state.fc.idx - 1 + state.fc.deck.length) % state.fc.deck.length;
    state.fc.flipped = false;
    renderFlashcard();
  });
  document.getElementById('fcNextBtn').addEventListener('click', () => {
    state.fc.idx = (state.fc.idx + 1) % state.fc.deck.length;
    state.fc.flipped = false;
    renderFlashcard();
  });
  document.getElementById('fcKnowBtn').addEventListener('click', () => {
    const card = state.fc.deck[state.fc.idx];
    state.knownCards[card._id] = !state.knownCards[card._id];
    saveState();
    renderFlashcard();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    if (state.activeTab === 'quiz' && state.quiz) {
      if (['1', '2', '3', '4'].includes(e.key)) {
        selectQuizChoice(Number(e.key) - 1);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        if (state.quiz.idx === state.quiz.questions.length - 1) finishQuiz();
        else stepQuiz(1);
      } else if (e.key === 'ArrowLeft') {
        stepQuiz(-1);
      }
    } else if (state.activeTab === 'flashcards') {
      if (e.code === 'Space') {
        e.preventDefault();
        state.fc.flipped = !state.fc.flipped;
        renderFlashcard();
      } else if (e.key === 'ArrowRight') {
        document.getElementById('fcNextBtn').click();
      } else if (e.key === 'ArrowLeft') {
        document.getElementById('fcPrevBtn').click();
      }
    }
  });
});
