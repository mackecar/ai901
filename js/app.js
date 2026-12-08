
// =========================================================================
// STANJE APLIKACIJE (STATE)
// =========================================================================
let selectedMode = 'exam'; // 'exam' | 'all' | 'short' | 'category' | 'missed' | 'unseen'
const QUIZ_MODES = ['exam', 'all', 'short', 'category', 'missed', 'unseen'];
const EXAM_LENGTH = 50;
let activeQuestions = [];
let currentIndex = 0;
// userAnswers[i] čuva odgovor korisnika za pitanje i (index, niz indeksa, ili niz boolean-a)
let userAnswers = [];
// checkedStatus[i] čuva null (nije provereno), true (tačno), ili false (netačno)
let checkedStatus = [];

// =========================================================================
// NAVIGACIJA IZMEĐU DOKUMENTACIJE I TESTA
// =========================================================================
function switchView(viewName) {
    const docsView = document.getElementById('view-docs');
    const quizView = document.getElementById('view-quiz');
    const navDocs = document.getElementById('nav-docs');
    const navQuiz = document.getElementById('nav-quiz');

    if (viewName === 'docs') {
        docsView.classList.remove('hidden');
        quizView.classList.add('hidden');

        navDocs.className = "flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all bg-white text-azure-900 shadow-sm";
        navQuiz.className = "flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all text-azure-100 hover:text-white";
    } else {
        docsView.classList.add('hidden');
        quizView.classList.remove('hidden');

        navQuiz.className = "flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all bg-white text-azure-900 shadow-sm";
        navDocs.className = "flex-1 sm:flex-initial flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all text-azure-100 hover:text-white";
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =========================================================================
// PODEŠAVANJE I POKRETANJE TESTA
// =========================================================================
function selectQuizMode(mode) {
    selectedMode = mode;
    document.getElementById('mode-empty-msg').classList.add('hidden');
    QUIZ_MODES.forEach(m => {
        const el = document.getElementById(`mode-${m}`);
        if (m === mode) {
            el.className = "mode-card text-left p-4 rounded-xl border-2 border-azure-500 bg-azure-50 transition";
            el.querySelector('div:first-child').classList.add('text-azure-900');
        } else {
            el.className = "mode-card text-left p-4 rounded-xl border-2 border-gray-200 hover:border-azure-300 bg-white transition";
            el.querySelector('div:first-child').classList.remove('text-azure-900');
        }
    });

    const catBox = document.getElementById('category-selector-box');
    if (mode === 'category') {
        catBox.classList.remove('hidden');
    } else {
        catBox.classList.add('hidden');
    }
}

function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Vraća kopiju pitanja sa izmešanim opcijama i preračunatim tačnim indeksima.
 * Pitanja tipa matrix ostaju ista (tvrdnje se ne mešaju).
 */
function shuffleOptions(q) {
    if (q.type !== 'single' && q.type !== 'multi') return q;
    const order = shuffleArray(q.options.map((_, i) => i));   // order[novi] = stari
    const newIndexOf = old => order.indexOf(old);
    return {
        ...q,
        options: order.map(i => q.options[i]),
        correct: q.type === 'single' ? newIndexOf(q.correct) : q.correct.map(newIndexOf)
    };
}

function startQuiz(customQuestionList = null) {
    const shouldShuffle = document.getElementById('shuffle-questions').checked;

    const orderOrShuffle = list => shouldShuffle ? shuffleArray(list) : [...list];

    if (customQuestionList) {
        activeQuestions = [...customQuestionList];
    } else if (selectedMode === 'exam') {
        activeQuestions = buildExamQuestions();
    } else if (selectedMode === 'all') {
        activeQuestions = orderOrShuffle(QUESTIONS_DB);
    } else if (selectedMode === 'short') {
        activeQuestions = shuffleArray(QUESTIONS_DB).slice(0, 15);
    } else if (selectedMode === 'category') {
        const catId = parseInt(document.getElementById('category-select').value, 10);
        activeQuestions = orderOrShuffle(QUESTIONS_DB.filter(q => q.category === catId));
    } else if (selectedMode === 'missed') {
        const progress = loadProgress();
        activeQuestions = orderOrShuffle(QUESTIONS_DB.filter(q => progress[q.id] && progress[q.id].c === false));
    } else if (selectedMode === 'unseen') {
        const progress = loadProgress();
        activeQuestions = orderOrShuffle(QUESTIONS_DB.filter(q => !progress[q.id]));
    }

    if (activeQuestions.length === 0) {
        const msg = document.getElementById('mode-empty-msg');
        msg.textContent = selectedMode === 'missed'
            ? 'Trenutno nemaš pogrešnih pitanja. Odradi neki test pa se vrati ovde.'
            : 'Odgovorio/la si na sva pitanja bar jednom. Izaberi drugi režim.';
        msg.classList.remove('hidden');
        return;
    }

    // Mešanje ponuđenih odgovora, da tačan odgovor ne bi uvek bio na istom mestu
    if (!customQuestionList) {
        activeQuestions = activeQuestions.map(shuffleOptions);
    }

    currentIndex = 0;
    userAnswers = new Array(activeQuestions.length).fill(null);
    checkedStatus = new Array(activeQuestions.length).fill(null);

    document.getElementById('quiz-setup').classList.add('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-active').classList.remove('hidden');

    updateScoreBoard();
    renderQuestion();
}

/**
 * Simulacija ispita: nasumična pitanja raspoređena po grupama
 * prema zvaničnim težinama (GROUPS[...].weight).
 */
function buildExamQuestions() {
    const total = Math.min(EXAM_LENGTH, QUESTIONS_DB.length);
    const groupIds = Object.keys(GROUPS).map(Number);
    const picked = [];
    groupIds.forEach((g, i) => {
        const pool = shuffleArray(QUESTIONS_DB.filter(q => CATEGORY_INFO[q.category].group === g));
        const count = i === groupIds.length - 1
            ? total - picked.length
            : Math.round(total * GROUPS[g].weight);
        picked.push(...pool.slice(0, count));
    });
    return shuffleArray(picked);
}

function resetToSetup() {
    renderSetupInfo();
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-setup').classList.remove('hidden');
}

function abortQuiz() {
    resetToSetup();
}

// =========================================================================
// RENDEROVANJE TRENUTNOG PITANJA
// =========================================================================
function renderQuestion() {
    const q = activeQuestions[currentIndex];
    const isChecked = checkedStatus[currentIndex] !== null;

    // Sakrij poruku validacije
    document.getElementById('validation-msg').classList.add('hidden');

    // Zaglavlje pitanja
    document.getElementById('question-counter').textContent = `Pitanje ${currentIndex + 1} od ${activeQuestions.length}`;
    document.getElementById('question-category-badge').textContent = CATEGORIES[q.category];
    document.getElementById('question-text').textContent = `${q.id}. ${q.question}`;

    // Oznaka tipa pitanja
    const typeHint = document.getElementById('question-type-hint');
    if (q.type === 'single') {
        typeHint.textContent = "Jedan tačan odgovor";
        typeHint.className = "inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-azure-50 text-azure-800 border border-azure-200";
    } else if (q.type === 'multi') {
        typeHint.textContent = `Višestruki izbor — Izaberi tačno ${q.requiredCount} odgovora`;
        typeHint.className = "inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-indigo-50 text-indigo-800 border border-indigo-200";
    } else if (q.type === 'matrix') {
        typeHint.textContent = "Procena tvrdnji (Da / Ne za svaku stavku)";
        typeHint.className = "inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded bg-purple-50 text-purple-800 border border-purple-200";
    }

    // Progress bar
    const answeredCount = checkedStatus.filter(s => s !== null).length;
    const pct = Math.round((answeredCount / activeQuestions.length) * 100);
    document.getElementById('progress-bar').style.width = `${pct}%`;

    // Renderovanje opcija u zavisnosti od tipa pitanja
    const container = document.getElementById('options-container');
    container.innerHTML = '';

    if (q.type === 'single') {
        q.options.forEach((opt, idx) => {
            const isSelected = userAnswers[currentIndex] === idx;
            let btnStyle = "border-gray-200 bg-white text-gray-800";
            let badge = `<span class="w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 ${isSelected ? 'border-azure-500 bg-azure-500 text-white' : 'border-gray-300 text-gray-500'}">${String.fromCharCode(65 + idx)}</span>`;

            if (isChecked) {
                if (idx === q.correct) {
                    btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-medium";
                    badge = `<span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">✓</span>`;
                } else if (isSelected && idx !== q.correct) {
                    btnStyle = "border-rose-500 bg-rose-50 text-rose-950";
                    badge = `<span class="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-bold shrink-0">✕</span>`;
                } else {
                    btnStyle = "border-gray-200 bg-gray-50 text-gray-400";
                }
            } else if (isSelected) {
                btnStyle = "border-azure-500 bg-azure-50 text-azure-950 font-medium ring-1 ring-azure-500";
            }

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.disabled = isChecked;
            btn.className = `option-btn w-full text-left p-4 rounded-xl border-2 flex items-center space-x-3.5 ${btnStyle}`;
            btn.innerHTML = `${badge}<span class="text-sm sm:text-base">${escapeHtml(opt)}</span>`;
            btn.onclick = () => {
                userAnswers[currentIndex] = idx;
                renderQuestion();
            };
            container.appendChild(btn);
        });
    } else if (q.type === 'multi') {
        const selectedArr = Array.isArray(userAnswers[currentIndex]) ? userAnswers[currentIndex] : [];

        q.options.forEach((opt, idx) => {
            const isSelected = selectedArr.includes(idx);
            const isCorrectOpt = q.correct.includes(idx);

            let btnStyle = "border-gray-200 bg-white text-gray-800";
            let checkboxHtml = `<span class="w-5 h-5 rounded border flex items-center justify-center text-xs font-bold shrink-0 ${isSelected ? 'border-azure-500 bg-azure-500 text-white' : 'border-gray-300 bg-white'}">${isSelected ? '✓' : ''}</span>`;

            if (isChecked) {
                if (isCorrectOpt) {
                    btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-950 font-medium";
                    checkboxHtml = `<span class="w-5 h-5 rounded bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">✓</span>`;
                } else if (isSelected && !isCorrectOpt) {
                    btnStyle = "border-rose-500 bg-rose-50 text-rose-950";
                    checkboxHtml = `<span class="w-5 h-5 rounded bg-rose-600 text-white flex items-center justify-center text-xs font-bold shrink-0">✕</span>`;
                } else {
                    btnStyle = "border-gray-200 bg-gray-50 text-gray-400";
                }
            } else if (isSelected) {
                btnStyle = "border-azure-500 bg-azure-50 text-azure-950 font-medium ring-1 ring-azure-500";
            }

            const btn = document.createElement('button');
            btn.type = 'button';
            btn.disabled = isChecked;
            btn.className = `option-btn w-full text-left p-4 rounded-xl border-2 flex items-center space-x-3.5 ${btnStyle}`;
            btn.innerHTML = `${checkboxHtml}<span class="text-sm sm:text-base">${escapeHtml(opt)}</span>`;
            btn.onclick = () => {
                let current = Array.isArray(userAnswers[currentIndex]) ? [...userAnswers[currentIndex]] : [];
                if (current.includes(idx)) {
                    current = current.filter(item => item !== idx);
                } else {
                    current.push(idx);
                }
                userAnswers[currentIndex] = current;
                renderQuestion();
            };
            container.appendChild(btn);
        });
    } else if (q.type === 'matrix') {
        // Inicijalizuj niz odgovora ako ne postoji
        if (!Array.isArray(userAnswers[currentIndex])) {
            userAnswers[currentIndex] = new Array(q.statements.length).fill(null);
        }
        const ansArr = userAnswers[currentIndex];

        const table = document.createElement('div');
        table.className = "border border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-200";

        q.statements.forEach((stmt, idx) => {
            const row = document.createElement('div');
            let rowBg = "bg-white";
            if (isChecked) {
                rowBg = ansArr[idx] === q.correct[idx] ? "bg-emerald-50/70" : "bg-rose-50/70";
            }
            row.className = `p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${rowBg}`;

            const yesSelected = ansArr[idx] === true;
            const noSelected = ansArr[idx] === false;

            let yesClass = yesSelected ? "bg-azure-500 text-white border-azure-500" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";
            let noClass = noSelected ? "bg-azure-500 text-white border-azure-500" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";

            if (isChecked) {
                if (q.correct[idx] === true) {
                    yesClass = "bg-emerald-600 text-white border-emerald-600 font-bold";
                    noClass = noSelected ? "bg-rose-600 text-white border-rose-600" : "bg-gray-100 text-gray-400 border-gray-200";
                } else {
                    noClass = "bg-emerald-600 text-white border-emerald-600 font-bold";
                    yesClass = yesSelected ? "bg-rose-600 text-white border-rose-600" : "bg-gray-100 text-gray-400 border-gray-200";
                }
            }

            row.innerHTML = `
                <div class="text-sm sm:text-base text-gray-800 flex-1 pr-2">
                    <span class="font-semibold text-gray-500 mr-1.5">${idx + 1}.</span>${escapeHtml(stmt)}
                </div>
                <div class="flex items-center space-x-2 shrink-0">
                    <button type="button" ${isChecked ? 'disabled' : ''} onclick="setMatrixAnswer(${idx}, true)" class="px-4 py-1.5 rounded-lg border text-sm font-medium transition ${yesClass}">Da</button>
                    <button type="button" ${isChecked ? 'disabled' : ''} onclick="setMatrixAnswer(${idx}, false)" class="px-4 py-1.5 rounded-lg border text-sm font-medium transition ${noClass}">Ne</button>
                </div>
            `;
            table.appendChild(row);
        });
        container.appendChild(table);
    }

    // Prikaz povratne informacije ako je pitanje već provereno
    const feedbackBox = document.getElementById('feedback-box');
    const btnCheck = document.getElementById('btn-check');
    const btnNext = document.getElementById('btn-next');

    if (isChecked) {
        const isCorrect = checkedStatus[currentIndex];
        feedbackBox.classList.remove('hidden');
        if (isCorrect) {
            feedbackBox.className = "rounded-xl p-5 border border-emerald-300 bg-emerald-50 text-emerald-950 space-y-1.5";
            document.getElementById('feedback-icon').innerHTML = `<span class="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">✓</span>`;
            document.getElementById('feedback-title').textContent = "Tačan odgovor!";
        } else {
            feedbackBox.className = "rounded-xl p-5 border border-rose-300 bg-rose-50 text-rose-950 space-y-1.5";
            document.getElementById('feedback-icon').innerHTML = `<span class="w-6 h-6 rounded-full bg-rose-600 text-white flex items-center justify-center text-xs font-bold">✕</span>`;
            document.getElementById('feedback-title').textContent = "Netačan odgovor";
        }
        document.getElementById('feedback-explanation').textContent = q.explanation;

        btnCheck.classList.add('hidden');
        btnNext.classList.remove('hidden');
        btnNext.textContent = currentIndex === activeQuestions.length - 1 ? "Završi i prikaži rezultat →" : "Sledeće pitanje →";
    } else {
        feedbackBox.classList.add('hidden');
        btnCheck.classList.remove('hidden');
        btnNext.classList.add('hidden');
    }

    // Dugme prethodno
    document.getElementById('btn-prev').disabled = currentIndex === 0;
}

function setMatrixAnswer(statementIdx, boolVal) {
    if (!Array.isArray(userAnswers[currentIndex])) {
        userAnswers[currentIndex] = new Array(activeQuestions[currentIndex].statements.length).fill(null);
    }
    userAnswers[currentIndex][statementIdx] = boolVal;
    renderQuestion();
}

// =========================================================================
// PROVERA ODGOVORA I NAVIGACIJA KROZ PITANJA
// =========================================================================
function checkCurrentAnswer() {
    const q = activeQuestions[currentIndex];
    const ans = userAnswers[currentIndex];
    const valMsg = document.getElementById('validation-msg');

    // Validacija da li je korisnik uneo odgovor
    if (q.type === 'single') {
        if (ans === null || ans === undefined) {
            valMsg.textContent = "Molimo te da izabereš jedan ponuđeni odgovor pre provere.";
            valMsg.classList.remove('hidden');
            return;
        }
        checkedStatus[currentIndex] = (ans === q.correct);
    } else if (q.type === 'multi') {
        if (!Array.isArray(ans) || ans.length !== q.requiredCount) {
            valMsg.textContent = `Za ovo pitanje je potrebno da izabereš tačno ${q.requiredCount} odgovora (trenutno izabrano: ${Array.isArray(ans) ? ans.length : 0}).`;
            valMsg.classList.remove('hidden');
            return;
        }
        const sortedUser = [...ans].sort((a, b) => a - b);
        const sortedCorrect = [...q.correct].sort((a, b) => a - b);
        checkedStatus[currentIndex] = JSON.stringify(sortedUser) === JSON.stringify(sortedCorrect);
    } else if (q.type === 'matrix') {
        if (!Array.isArray(ans) || ans.includes(null)) {
            valMsg.textContent = "Molimo te da označiš 'Da' ili 'Ne' za svaku tvrdnju pre provere.";
            valMsg.classList.remove('hidden');
            return;
        }
        checkedStatus[currentIndex] = JSON.stringify(ans) === JSON.stringify(q.correct);
    }

    valMsg.classList.add('hidden');
    recordAnswer(q.id, checkedStatus[currentIndex]);
    updateScoreBoard();
    renderQuestion();
}

function updateScoreBoard() {
    const correctCount = checkedStatus.filter(s => s === true).length;
    const wrongCount = checkedStatus.filter(s => s === false).length;
    document.getElementById('score-correct').textContent = correctCount;
    document.getElementById('score-wrong').textContent = wrongCount;
}

function prevQuestion() {
    if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
    }
}

function nextQuestion() {
    if (currentIndex < activeQuestions.length - 1) {
        currentIndex++;
        renderQuestion();
    } else {
        showResults();
    }
}

// =========================================================================
// PRIKAZ KONAČNIH REZULTATA I PONAVLJANJE NETAČNIH PITANJA
// =========================================================================
function showResults() {
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');

    const total = activeQuestions.length;
    const correctCount = checkedStatus.filter(s => s === true).length;
    const wrongCount = checkedStatus.filter(s => s === false).length;
    const percentage = Math.round((correctCount / total) * 100);
    const scaledScore = Math.round((correctCount / total) * 1000);
    const passed = scaledScore >= 700;

    const badge = document.getElementById('result-badge');
    const subtitle = document.getElementById('result-subtitle');

    if (passed) {
        badge.textContent = "POLOŽENO (PASS) • ≥ 700 POENA";
        badge.className = "inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-emerald-100 text-emerald-800 border border-emerald-300";
        subtitle.textContent = "Čestitamo! Ostvario/la si rezultat iznad Microsoft praga prolaznosti od 700 poena (70%).";
    } else {
        badge.textContent = "NIJE POLOŽENO • POTREBNO ≥ 700 POENA";
        badge.className = "inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold bg-rose-100 text-rose-800 border border-rose-300";
        subtitle.textContent = "Za prolazak na zvaničnom AI-901 ispitu potrebno je najmanje 700/1000 poena (70%). Ponovi netačna pitanja ili prođi kroz vodič.";
    }

    document.getElementById('res-scaled-score').textContent = `${scaledScore} / 1000`;
    document.getElementById('res-percentage').textContent = `${percentage}% tačnih odgovora`;
    document.getElementById('res-correct').textContent = correctCount;
    document.getElementById('res-wrong').textContent = wrongCount;

    // Dugme za ponavljanje samo netačnih pitanja
    const retryBtn = document.getElementById('btn-retry-wrong');
    if (wrongCount > 0) {
        retryBtn.classList.remove('hidden');
        document.getElementById('retry-count').textContent = wrongCount;
    } else {
        retryBtn.classList.add('hidden');
    }

    renderCategoryBars(
        document.getElementById('results-by-category'),
        cat => {
            const idxs = activeQuestions.map((q, i) => q.category === cat ? i : -1).filter(i => i >= 0);
            return { total: idxs.length, correct: idxs.filter(i => checkedStatus[i] === true).length };
        },
        true
    );

    // Detaljan spisak svih pitanja sa rezultatima
    const breakdown = document.getElementById('results-breakdown');
    breakdown.innerHTML = '';

    activeQuestions.forEach((q, idx) => {
        const isOk = checkedStatus[idx] === true;
        const item = document.createElement('div');
        item.className = `p-4 rounded-xl border ${isOk ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40'} space-y-2`;

        let correctText = '';
        if (q.type === 'single') {
            correctText = q.options[q.correct];
        } else if (q.type === 'multi') {
            correctText = q.correct.map(i => q.options[i]).join(' | ');
        } else if (q.type === 'matrix') {
            correctText = q.correct.map((b, i) => `${i + 1}) ${b ? 'Da' : 'Ne'}`).join(', ');
        }

        item.innerHTML = `
            <div class="flex items-start justify-between gap-2">
                <div class="font-semibold text-sm text-gray-900">
                    <span class="${isOk ? 'text-emerald-700' : 'text-rose-700'} font-bold mr-1.5">[${isOk ? 'TAČNO' : 'NETAČNO'}]</span>
                    ${q.id}. ${escapeHtml(q.question)}
                </div>
                <span class="text-xs text-gray-500 shrink-0">${CATEGORIES[q.category]}</span>
            </div>
            <div class="text-xs text-gray-800 bg-white/80 p-2.5 rounded-lg border border-gray-200">
                <span class="font-semibold text-emerald-800">Tačan odgovor:</span> ${escapeHtml(correctText)}
            </div>
            <p class="text-xs text-gray-600">${escapeHtml(q.explanation)}</p>
        `;
        breakdown.appendChild(item);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function retryWrongQuestions() {
    const wrongList = activeQuestions.filter((_, idx) => checkedStatus[idx] === false);
    if (wrongList.length > 0) {
        startQuiz(wrongList);
    }
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// =========================================================================
// NAPREDAK (localStorage) I INICIJALIZACIJA
// =========================================================================
const PROGRESS_KEY = 'ai901-progress-v1';

// Oblik: { [questionId]: { c: true|false (poslednji odgovor tačan), n: broj pokušaja } }
function loadProgress() {
    try {
        return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    } catch (e) {
        return {};
    }
}

function saveProgress(progress) {
    try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch (e) {
        // Privatni režim ili blokiran storage: napredak se jednostavno ne pamti.
    }
}

function recordAnswer(questionId, isCorrect) {
    const progress = loadProgress();
    const prev = progress[questionId] || { n: 0 };
    progress[questionId] = { c: isCorrect, n: prev.n + 1 };
    saveProgress(progress);
}

function resetProgress() {
    if (!confirm('Da li sigurno želiš da obrišeš ceo zapamćeni napredak?')) return;
    try { localStorage.removeItem(PROGRESS_KEY); } catch (e) { /* ignoriši */ }
    renderSetupInfo();
}

/**
 * Crta trake po oblastima. statsFor(cat) vraća { total, correct }.
 * Kada je onlyPresent true, preskaču se oblasti bez pitanja.
 */
function renderCategoryBars(container, statsFor, onlyPresent) {
    container.innerHTML = '';
    Object.keys(CATEGORY_INFO).map(Number).forEach(cat => {
        const { total, correct, label } = statsFor(cat);
        if (onlyPresent && total === 0) return;
        const pct = total ? Math.round((correct / total) * 100) : 0;
        const color = pct >= 70 ? '#059669' : (pct >= 40 ? '#d97706' : '#e11d48');
        const row = document.createElement('div');
        row.className = 'space-y-1';
        row.innerHTML = `
            <div class="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span class="text-gray-800 font-medium truncate">${escapeHtml(CATEGORIES[cat])}</span>
                <span class="text-gray-500 shrink-0">${label || `${correct}/${total} • ${pct}%`}</span>
            </div>
            <div class="progress-track"><div class="progress-fill" style="width:${pct}%;background:${color}"></div></div>
        `;
        container.appendChild(row);
    });
}

function renderSetupInfo() {
    const progress = loadProgress();
    const missed = QUESTIONS_DB.filter(q => progress[q.id] && progress[q.id].c === false).length;
    const unseen = QUESTIONS_DB.filter(q => !progress[q.id]).length;
    document.getElementById('missed-count').textContent = missed;
    document.getElementById('unseen-count').textContent = unseen;

    renderCategoryBars(document.getElementById('progress-overview'), cat => {
        const qs = QUESTIONS_DB.filter(q => q.category === cat);
        const answered = qs.filter(q => progress[q.id]);
        const correct = answered.filter(q => progress[q.id].c).length;
        return {
            total: qs.length,
            correct,
            label: `${correct}/${qs.length} tačno (${answered.length} odg.)`
        };
    });
}

function initApp() {
    document.querySelectorAll('[data-qtotal]').forEach(el => { el.textContent = QUESTIONS_DB.length; });
    document.querySelectorAll('[data-qcount]').forEach(el => {
        const cat = Number(el.dataset.qcount);
        el.textContent = `${QUESTIONS_DB.filter(q => q.category === cat).length} pitanja za vežbu`;
    });

    const select = document.getElementById('category-select');
    select.innerHTML = '';
    Object.keys(GROUPS).map(Number).forEach(g => {
        const optgroup = document.createElement('optgroup');
        optgroup.label = `Grupa ${g}: ${GROUPS[g].name}`;
        Object.entries(CATEGORY_INFO).filter(([, c]) => c.group === g).forEach(([id]) => {
            const opt = document.createElement('option');
            opt.value = id;
            opt.textContent = `${CATEGORIES[id]} (${QUESTIONS_DB.filter(q => q.category === Number(id)).length} pitanja)`;
            optgroup.appendChild(opt);
        });
        select.appendChild(optgroup);
    });

    renderSetupInfo();
}

initApp();
