/* QCM / Vrai-Faux - Le Réflexe Prépa */
(function () {
  'use strict';

  var CHAPTERS = (window.APP_CHAPTERS) || [
    { n: 1,  file: 'chapitre_1_maths.html',  title: 'Intégrales généralisées', domain: 'Analyse' },
    { n: 2,  file: 'chapitre_2_maths.html',  title: "Compléments d'Algèbre Linéaire", domain: 'Algèbre' },
    { n: 3,  file: 'chapitre_3_maths.html',  title: 'Réduction des endomorphismes', domain: 'Algèbre' },
    { n: 4,  file: 'chapitre_4_maths.html',  title: 'Structures algébriques', domain: 'Algèbre' },
    { n: 5,  file: 'chapitre_5_maths.html',  title: "Polynômes d'endomorphismes", domain: 'Algèbre' },
    { n: 6,  file: 'chapitre_6_maths.html',  title: 'Espaces vectoriels normés', domain: 'Analyse' },
    { n: 7,  file: 'chapitre_7_maths.html',  title: 'Continuité et compacité', domain: 'Analyse' },
    { n: 8,  file: 'chapitre_8_maths.html',  title: "Fonctions vectorielles d'une variable réelle", domain: 'Analyse' },
    { n: 9,  file: 'chapitre_9_maths.html',  title: 'Suites et séries de fonctions', domain: 'Analyse' },
    { n: 10, file: 'chapitre_10_maths.html', title: 'Intégrales à paramètres', domain: 'Analyse' },
    { n: 11, file: 'chapitre_11_maths.html', title: 'Ensembles dénombrables et familles sommables', domain: 'Analyse' },
    { n: 12, file: 'chapitre_12_maths.html', title: 'Algèbre bilinéaire', domain: 'Algèbre' },
    { n: 13, file: 'chapitre_13_maths.html', title: 'Séries entières', domain: 'Analyse' },
    { n: 14, file: 'chapitre_14_maths.html', title: 'Espaces probabilisés', domain: 'Probabilités' },
    { n: 15, file: 'chapitre_15_maths.html', title: 'Variables aléatoires discrètes', domain: 'Probabilités' },
    { n: 16, file: 'chapitre_16_maths.html', title: 'Équations différentielles linéaires', domain: 'Analyse' },
    { n: 17, file: 'chapitre_17_maths.html', title: 'Calcul différentiel', domain: 'Analyse' }
  ];

  var DATA = window.QCM_DATA || {};
  var params = new URLSearchParams(location.search);
  var chap = parseInt(params.get('chapitre') || params.get('chap') || '', 10);

  var hub = document.getElementById('qcm-hub');
  var player = document.getElementById('qcm-player');

  function escapeHtml(s) {
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function renderMath(root) {
    function doRender() {
      if (typeof renderMathInElement === 'function') {
        renderMathInElement(root, {
          delimiters: [
            {left: '$$', right: '$$', display: true},
            {left: '$', right: '$', display: false}
          ],
          throwOnError: false
        });
      }
    }
    if (typeof renderMathInElement === 'function') doRender();
    else window.addEventListener('load', doRender, { once: true });
  }

  function countQuestions(n) {
    return (DATA[n] && DATA[n].questions) ? DATA[n].questions.length : 0;
  }

  function renderHub() {
    if (!hub) return;
    hub.hidden = false;
    if (player) player.hidden = true;

    var grid = document.getElementById('qcm-chapter-grid');
    if (!grid) return;

    grid.innerHTML = CHAPTERS.map(function (c) {
      var count = countQuestions(c.n);
      var available = count > 0;
      var status = available
        ? '<span class="qcm-badge qcm-badge--ready">' + count + ' question' + (count > 1 ? 's' : '') + '</span>'
        : '<span class="qcm-badge qcm-badge--soon">Bientôt disponible</span>';
      var action = available
        ? '<a class="btn btn-navy btn-sm" href="qcm.html?chapitre=' + c.n + '">S\'entraîner</a>'
        : '<span class="btn btn-outline btn-sm is-disabled" aria-disabled="true">À venir</span>';
      return '<article class="qcm-chapter-card' + (available ? '' : ' is-soon') + '">' +
        '<div class="qcm-chapter-card__top">' +
          '<span class="chapitre-card__num">' + String(c.n).padStart(2,'0') + '</span>' +
          '<span class="chapitre-card__domain">' + escapeHtml(c.domain) + '</span>' +
        '</div>' +
        '<h3>' + escapeHtml(c.title) + '</h3>' +
        '<div class="qcm-chapter-card__foot">' + status + action + '</div>' +
      '</article>';
    }).join('');
  }

  function renderPlayer(n) {
    var chapter = CHAPTERS.find(function (c) { return c.n === n; });
    var pack = DATA[n];
    if (!hub || !player) return;

    if (!chapter || !pack || !pack.questions || !pack.questions.length) {
      hub.hidden = true;
      player.hidden = false;
      player.innerHTML =
        '<p class="back-row"><a href="qcm.html" class="back-link">← Tous les QCM</a></p>' +
        '<div class="exercise-standby">' +
          '<div class="exercise-standby__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" width="28" height="28"><circle cx="12" cy="12" r="8"/><path d="M9.5 9a2.5 2.5 0 1 1 4.2 1.8c-.9.8-1.7 1.3-1.7 2.7"/><circle cx="12" cy="16.5" r="0.8" fill="currentColor" stroke="none"/></svg></div>' +
          '<h3>QCM en préparation</h3>' +
          '<p>Les questions de ce chapitre arrivent bientôt. En attendant, tu peux réviser la fiche de cours.</p>' +
          '<div class="exercise-standby__actions">' +
            (chapter ? '<a href="' + chapter.file + '" class="btn btn-navy">Revoir le cours</a>' : '') +
            '<a href="qcm.html" class="btn btn-outline">Choisir un autre chapitre</a>' +
          '</div>' +
        '</div>';
      return;
    }

    hub.hidden = true;
    player.hidden = false;

    function shuffleArray(arr) {
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
      }
      return a;
    }

    function buildSessionQuestions() {
      var order = shuffleArray(pack.questions.map(function (_, i) { return i; }));
      return order.map(function (qi) {
        var q = pack.questions[qi];
        if (q.type === 'vf') {
          return { type: q.type, question: q.question, answer: q.answer, explanation: q.explanation };
        }
        var idxs = q.choices.map(function (_, i) { return i; });
        var shuffled = shuffleArray(idxs);
        var same = shuffled.every(function (v, i) { return v === i; });
        if (same && shuffled.length > 1) {
          shuffled.push(shuffled.shift());
        }
        return {
          type: q.type,
          question: q.question,
          choices: shuffled.map(function (i) { return q.choices[i]; }),
          answer: shuffled.indexOf(q.answer),
          explanation: q.explanation
        };
      });
    }

    var questions = buildSessionQuestions();
    var index = 0;
    var score = 0;
    var answered = false;
    var skipped = 0;

    player.innerHTML =
      '<p class="back-row"><a href="qcm.html" class="back-link">← Tous les QCM</a></p>' +
      '<div class="qcm-player">' +
        '<div class="qcm-player__head">' +
          '<div>' +
            '<p class="qcm-player__chapter">Chapitre ' + n + ' · ' + escapeHtml(chapter.domain) + '</p>' +
            '<h2 class="qcm-player__title">' + escapeHtml(pack.title) + '</h2>' +
            '<p class="qcm-player__hint">Choisis une réponse pour voir la correction. Tu peux aussi passer la question.</p>' +
          '</div>' +
          '<div class="qcm-score" aria-live="polite"><span class="qcm-score__label">Score</span><span class="qcm-score__value" id="qcm-score">0 / ' + questions.length + '</span></div>' +
        '</div>' +
        '<div class="qcm-progress" aria-label="Progression"><span class="qcm-progress__bar" id="qcm-progress-bar" style="width:0%"></span></div>' +
        '<p class="qcm-counter" id="qcm-counter">Question 1 sur ' + questions.length + '</p>' +
        '<div class="qcm-question-card" id="qcm-question-card"></div>' +
        '<div class="qcm-actions">' +
          '<button type="button" class="btn btn-outline" id="qcm-skip">Passer</button>' +
          '<button type="button" class="btn btn-navy" id="qcm-next" hidden>Question suivante →</button>' +
        '</div>' +
        '<div class="qcm-result" id="qcm-result" hidden></div>' +
      '</div>';

    var card = document.getElementById('qcm-question-card');
    var nextBtn = document.getElementById('qcm-next');
    var skipBtn = document.getElementById('qcm-skip');
    var counter = document.getElementById('qcm-counter');
    var progressBar = document.getElementById('qcm-progress-bar');
    var scoreEl = document.getElementById('qcm-score');
    var resultEl = document.getElementById('qcm-result');

    function updateProgress() {
      counter.textContent = 'Question ' + (index + 1) + ' sur ' + questions.length;
      var done = index + (answered ? 1 : 0);
      progressBar.style.width = ((done / questions.length) * 100) + '%';
      scoreEl.textContent = score + ' / ' + questions.length;
    }

    function renderQuestion() {
      answered = false;
      nextBtn.hidden = true;
      skipBtn.hidden = false;
      resultEl.hidden = true;
      resultEl.innerHTML = '';

      var q = questions[index];
      var typeLabel = q.type === 'vf' ? 'Vrai ou Faux' : 'QCM';
      var choicesHtml = '';

      if (q.type === 'vf') {
        choicesHtml =
          '<div class="qcm-choices" role="radiogroup" aria-label="Réponse vrai ou faux">' +
            '<button type="button" class="qcm-choice" data-choice="true"><span class="qcm-choice__letter">V</span><span class="qcm-choice__text">Vrai</span></button>' +
            '<button type="button" class="qcm-choice" data-choice="false"><span class="qcm-choice__letter">F</span><span class="qcm-choice__text">Faux</span></button>' +
          '</div>';
      } else {
        var letters = ['A','B','C','D','E','F'];
        choicesHtml = '<div class="qcm-choices" role="radiogroup" aria-label="Choix de réponse">' +
          q.choices.map(function (c, i) {
            return '<button type="button" class="qcm-choice" data-choice="' + i + '">' +
              '<span class="qcm-choice__letter">' + letters[i] + '</span>' +
              '<span class="qcm-choice__text">' + c + '</span>' +
            '</button>';
          }).join('') +
        '</div>';
      }

      card.innerHTML =
        '<div class="qcm-question-meta">' +
          '<span class="qcm-type">' + typeLabel + '</span>' +
          '<span class="qcm-num">Question ' + (index + 1) + '</span>' +
        '</div>' +
        '<p class="qcm-question-text">' + q.question + '</p>' +
        choicesHtml +
        '<p class="qcm-tip">Clique sur une réponse pour valider.</p>' +
        '<div class="qcm-feedback" id="qcm-feedback" aria-live="polite"></div>';

      card.querySelectorAll('.qcm-choice').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (answered) return;
          var raw = btn.getAttribute('data-choice');
          var selected = (q.type === 'vf') ? (raw === 'true') : parseInt(raw, 10);
          showFeedback(selected);
        });
      });

      updateProgress();
      renderMath(card);
    }

    function showFeedback(selected) {
      var q = questions[index];
      var isCorrect = selected === q.answer;
      if (isCorrect) score += 1;

      var buttons = card.querySelectorAll('.qcm-choice');
      buttons.forEach(function (btn) {
        btn.disabled = true;
        var raw = btn.getAttribute('data-choice');
        var val = (q.type === 'vf') ? (raw === 'true') : parseInt(raw, 10);
        if (val === q.answer) btn.classList.add('is-correct');
        if (val === selected && !isCorrect) btn.classList.add('is-wrong');
        if (val === selected) btn.classList.add('is-selected');
      });

      var fb = document.getElementById('qcm-feedback');
      fb.className = 'qcm-feedback ' + (isCorrect ? 'is-correct' : 'is-wrong');
      fb.innerHTML = '<p class="qcm-feedback__verdict">' + (isCorrect ? 'Bonne réponse.' : 'Mauvaise réponse.') + '</p>' +
        '<p class="qcm-feedback__explain">' + q.explanation + '</p>';
      renderMath(fb);

      answered = true;
      skipBtn.hidden = true;
      nextBtn.hidden = false;
      nextBtn.textContent = (index < questions.length - 1) ? 'Question suivante →' : 'Voir mon score';
      scoreEl.textContent = score + ' / ' + questions.length;

      var tip = card.querySelector('.qcm-tip');
      if (tip) tip.hidden = true;
    }

    function goNext() {
      if (index < questions.length - 1) {
        index += 1;
        renderQuestion();
      } else {
        showResult();
      }
    }

    function showResult() {
      card.innerHTML = '';
      nextBtn.hidden = true;
      skipBtn.hidden = true;
      counter.textContent = 'Terminé';
      progressBar.style.width = '100%';

      var pct = Math.round((score / questions.length) * 100);
      var message, tone;
      if (pct === 100 && skipped === 0) { message = "Parfait. Les points de cours sont solides."; tone = "great"; }
      else if (pct >= 70) { message = "Bon réflexe. Relis les points qui t'ont piégé puis refais le QCM."; tone = "good"; }
      else { message = "C'est l'occasion de revoir le cours. Reprends la fiche, puis retente le QCM."; tone = "retry"; }

      var skippedLine = skipped > 0 ? '<p class="qcm-result__skipped">' + skipped + ' question' + (skipped > 1 ? 's' : '') + ' passée' + (skipped > 1 ? 's' : '') + '</p>' : '';

      resultEl.hidden = false;
      resultEl.innerHTML =
        '<div class="qcm-result__card qcm-result__card--' + tone + '">' +
          '<p class="qcm-result__score">' + score + ' / ' + questions.length + '</p>' +
          '<p class="qcm-result__pct">' + pct + '% de bonnes réponses</p>' +
          skippedLine +
          '<p class="qcm-result__msg">' + message + '</p>' +
          '<div class="qcm-result__actions">' +
            '<button type="button" class="btn btn-navy" id="qcm-restart">Recommencer</button>' +
            '<a class="btn btn-outline" href="' + chapter.file + '">Revoir le cours</a>' +
            '<a class="btn btn-outline" href="qcm.html">Tous les QCM</a>' +
          '</div>' +
        '</div>';

      var restart = document.getElementById('qcm-restart');
      restart.addEventListener('click', function () {
        questions = buildSessionQuestions();
        index = 0; score = 0; answered = false; skipped = 0;
        card.hidden = false;
        resultEl.hidden = true;
        resultEl.innerHTML = '';
        renderQuestion();
      });
    }

    nextBtn.addEventListener('click', function () {
      if (!answered) return;
      goNext();
    });

    skipBtn.addEventListener('click', function () {
      if (answered) return;
      skipped += 1;
      goNext();
    });

    renderQuestion();
  }

  function init() {
    // expose chapters globally for potential reuse
    window.APP_CHAPTERS = CHAPTERS;

    if (!hub && !player) return; // not on qcm page

    if (chap && !isNaN(chap)) {
      // Update page title / hero if present
      var chapter = CHAPTERS.find(function (c) { return c.n === chap; });
      var heroTitle = document.getElementById('qcm-hero-title');
      var heroSub = document.getElementById('qcm-hero-sub');
      var breadcrumb = document.getElementById('qcm-breadcrumb-current');
      if (chapter) {
        if (heroTitle) heroTitle.textContent = 'QCM — Chapitre ' + chap;
        if (heroSub) heroSub.textContent = chapter.title + ' : vérifie les points clés du cours, avec une explication immédiate.';
        if (breadcrumb) breadcrumb.textContent = 'Chapitre ' + chap;
        document.title = 'QCM Chapitre ' + chap + ' - ' + chapter.title + ' | Le Réflexe Prépa';
      }
      renderPlayer(chap);
    } else {
      renderHub();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
