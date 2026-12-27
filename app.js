/* ============================================================
   Le Réflexe Prépa — Ergonomie de révision
   Recherche globale · sommaire automatique · filtres d'encadrés
   thèmes de lecture · suivi de progression · navigation
   ============================================================ */
(function () {
    'use strict';

    /* ---------- RENDU KaTeX (initialisé ici, sans script inline) ---------- */
    if (typeof renderMathInElement === 'function') {
        renderMathInElement(document.body, {
            delimiters: [
                { left: '$$', right: '$$', display: true },
                { left: '$', right: '$', display: false },
                { left: '\\(', right: '\\)', display: false },
                { left: '\\[', right: '\\]', display: true }
            ],
            throwOnError: false
        });
    }

    /* ---------- PROTECTION ANTI-IFRAME (fallback : GitHub Pages n'envoie pas X-Frame-Options) ---------- */
    if (window.top !== window.self) {
        document.documentElement.style.display = 'none';
    }

    /* ---------- Paid simulation (sans gestionnaire inline) ---------- */
    document.addEventListener('click', e => {
        const payBtn = e.target.closest('[data-simulate-payment]');
        if (!payBtn) return;
        e.preventDefault();
        if (confirm('Simulation : accès abonnement Premium (aucun paiement réel). Continuer ?')) {
            const paywall = document.getElementById('paywall');
            const correction = document.getElementById('correction-globale');
            if (paywall) paywall.classList.add('hidden');
            if (correction) correction.classList.add('visible');
        }
    });

    const CHAPTERS = [
        { n: 1,  file: 'chapitre_1_maths.html',  title: 'Intégrales généralisées',                       domain: 'Analyse',       desc: 'Convergence, critères de comparaison, intégrabilité et fonctions définies par une intégrale.' },
        { n: 2,  file: 'chapitre_2_maths.html',  title: "Compléments d'Algèbre Linéaire",                domain: 'Algèbre',       desc: 'Somme de sous-espaces, sous-espaces stables et matrices par blocs.' },
        { n: 3,  file: 'chapitre_3_maths.html',  title: 'Réduction des endomorphismes',                  domain: 'Algèbre',       desc: 'Valeurs propres, vecteurs propres, diagonalisation et trigonalisation.' },
        { n: 4,  file: 'chapitre_4_maths.html',  title: 'Structures algébriques',                        domain: 'Algèbre',       desc: 'Groupes, anneaux, corps, idéaux, arithmétique et algèbres.' },
        { n: 5,  file: 'chapitre_5_maths.html',  title: "Polynômes d'endomorphismes",                    domain: 'Algèbre',       desc: 'Idéaux annulateurs, polynômes minimaux et lemme de décomposition des noyaux.' },
        { n: 6,  file: 'chapitre_6_maths.html',  title: 'Espaces vectoriels normés',                     domain: 'Analyse',       desc: 'Normes, distances, topologies des EVN, suites vectorielles et équivalence en dimension finie.' },
        { n: 7,  file: 'chapitre_7_maths.html',  title: 'Continuité et compacité',                       domain: 'Analyse',       desc: 'Fonctions vectorielles, limites, continuité ponctuelle, homéomorphismes et propriétés des compacts.' },
        { n: 8,  file: 'chapitre_8_maths.html',  title: "Fonctions vectorielles d'une variable réelle",  domain: 'Analyse',       desc: 'Dérivation ponctuelle, opérations, intégration sur un segment, théorèmes fondamentaux et formules de Taylor.' },
        { n: 9,  file: 'chapitre_9_maths.html',  title: 'Suites et séries de fonctions',                 domain: 'Analyse',       desc: 'Convergence simple, uniforme et normale. Théorèmes d’interversion, continuité, dérivation et intégration.' },
        { n: 10, file: 'chapitre_10_maths.html', title: 'Intégrales à paramètres',                      domain: 'Analyse',       desc: 'Interversion limite-intégrale, continuité et dérivation (simple et multiple) sous le signe intégrale.' },
        { n: 11, file: 'chapitre_11_maths.html', title: 'Ensembles dénombrables et familles sommables',  domain: 'Analyse',       desc: 'Ensembles dénombrables, familles sommables, sommation par paquets et sommes doubles.' },
        { n: 12, file: 'chapitre_12_maths.html', title: 'Algèbre bilinéaire',                            domain: 'Algèbre',       desc: 'Espaces préhilbertiens, matrices orthogonales, adjoints, isométries et endomorphismes autoadjoints.' },
        { n: 13, file: 'chapitre_13_maths.html', title: 'Séries entières',                               domain: 'Analyse',       desc: 'Règle de d’Alembert, rayon de convergence, propriétés de la somme et développements usuels.' },
        { n: 14, file: 'chapitre_14_maths.html', title: 'Espaces probabilisés',                          domain: 'Probabilités',  desc: 'Tribus, espaces probabilisables et probabilisés, probabilités discrètes, conditionnelles et indépendance.' },
        { n: 15, file: 'chapitre_15_maths.html', title: 'Variables aléatoires discrètes',                 domain: 'Probabilités',  desc: 'Lois discrètes, couples, vecteurs aléatoires, espérance, variance, covariance et fonctions génératrices.' },
        { n: 16, file: 'chapitre_16_maths.html', title: 'Équations différentielles linéaires',            domain: 'Analyse',       desc: 'Ordre 1, systèmes linéaires, exponentielle d’endomorphisme et équations scalaires d’ordre n.' },
        { n: 17, file: 'chapitre_17_maths.html', title: 'Calcul différentiel',                           domain: 'Analyse',       desc: 'Dérivées partielles, différentielles, matrices jacobiennes, gradients, optimisation et EDDP.' }
    ];

    const STORE = {
        get(key, fallback) {
            try {
                const v = localStorage.getItem(key);
                return v === null ? fallback : JSON.parse(v);
            } catch (_) { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) { /* stockage indisponible */ }
            if (key === 'lr_progress' && window.LRPAuth) window.LRPAuth.saveProgress(value);
        }
    };

    const isPlainObject = v => !!v && typeof v === 'object' && !Array.isArray(v);
    const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
    const SAFE_FILES = new Set(CHAPTERS.map(c => c.file));
    const BOX_FILTERS = new Set(['all', 'express', 'definition', 'proposition', 'theoreme', 'corollaire']);
    const DOMAINS = new Set(['all', ...new Set(CHAPTERS.map(c => c.domain))]);
    const STATUSES = new Set(['all', 'todo', 'mastered']);

    const $ = (sel, root) => (root || document).querySelector(sel);
    const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
    const currentFile = location.pathname.split('/').pop() || 'index.html';
    const normalize = s => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    /* ---------- PRÉFÉRENCES DE LECTURE ---------- */
    const THEMES = ['light', 'dark', 'sepia'];
    let theme = STORE.get('lr_theme', 'sepia');
    let fontScale = STORE.get('lr_font', 1);
    let focusMode = STORE.get('lr_focus', false) === true;
    if (!THEMES.includes(theme)) theme = 'sepia';
    if (typeof fontScale !== 'number' || fontScale < 0.85 || fontScale > 1.3) fontScale = 1;

    function applyTheme() {
        document.documentElement.dataset.theme = theme;
        $$('[data-theme-toggle]').forEach(btn => {
            const label = theme === 'light' ? 'Clair' : theme === 'dark' ? 'Sombre' : 'Sépia';
            btn.setAttribute('title', 'Thème de lecture : ' + label + ' (cliquer pour changer)');
            btn.setAttribute('aria-label', 'Thème de lecture : ' + label);
            const icon = $('[data-theme-icon]', btn);
            if (icon) icon.textContent = theme === 'light' ? '☀' : theme === 'dark' ? '☾' : '❧';
        });
    }
    function applyFontScale() {
        document.documentElement.style.setProperty('--font-scale', String(fontScale));
    }
    function applyFocus() {
        document.body.classList.toggle('focus-mode', !!focusMode);
        $$('[data-focus-toggle]').forEach(btn => {
            btn.setAttribute('aria-pressed', String(!!focusMode));
            btn.textContent = focusMode ? '✕ Quitter le mode concentration' : '◎ Mode concentration';
        });
    }
    applyTheme(); applyFontScale(); applyFocus();

    document.addEventListener('click', e => {
        const themeBtn = e.target.closest('[data-theme-toggle]');
        if (themeBtn) {
            theme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
            STORE.set('lr_theme', theme); applyTheme(); return;
        }
        const sizeBtn = e.target.closest('[data-size]');
        if (sizeBtn) {
            fontScale = Math.min(1.3, Math.max(0.85, Math.round((fontScale + (sizeBtn.dataset.size === 'up' ? 0.05 : -0.05)) * 100) / 100));
            STORE.set('lr_font', fontScale); applyFontScale(); return;
        }
        const focusBtn = e.target.closest('[data-focus-toggle]');
        if (focusBtn) {
            focusMode = !focusMode; STORE.set('lr_focus', focusMode); applyFocus(); return;
        }
    });

    /* ---------- SUIVI DE PROGRESSION ---------- */
    function progress() { const p = STORE.get('lr_progress', {}); return isPlainObject(p) ? p : {}; }
    function getStatus(file) { return (progress()[file] || {}).status || 'todo'; }
    function setStatus(file, status) {
        const p = progress();
        p[file] = Object.assign({}, p[file], { status, updated: Date.now() });
        STORE.set('lr_progress', p);
        document.dispatchEvent(new CustomEvent('lr:progress', { detail: { file, status } }));
    }
    function markVisit(file) {
        const p = progress();
        p[file] = Object.assign({}, p[file], { lastVisit: Date.now() });
        STORE.set('lr_progress', p);
    }
    function lastVisited() {
        const p = progress();
        const entries = Object.entries(p).filter(([, v]) => v && v.lastVisit).sort((a, b) => b[1].lastVisit - a[1].lastVisit);
        return entries.length ? CHAPTERS.find(c => c.file === entries[0][0]) || null : null;
    }

    /* ---------- FUSION PROGRESSION LOCALE / DISTANTE ---------- */
    function sanitizeProgress(obj) {
        const out = {};
        if (!isPlainObject(obj)) return out;
        Object.entries(obj).forEach(([file, v]) => {
            if (!SAFE_FILES.has(file) || !isPlainObject(v)) return;
            const entry = {};
            if (v.status === 'mastered' || v.status === 'todo') entry.status = v.status;
            if (typeof v.updated === 'number' && Number.isFinite(v.updated) && v.updated > 0) entry.updated = v.updated;
            if (typeof v.lastVisit === 'number' && Number.isFinite(v.lastVisit) && v.lastVisit > 0) entry.lastVisit = v.lastVisit;
            if (Object.keys(entry).length) out[file] = entry;
        });
        return out;
    }
    function mergeProgress(local, remote) {
        const a = sanitizeProgress(local), b = sanitizeProgress(remote);
        const merged = {};
        new Set([...Object.keys(a), ...Object.keys(b)]).forEach(file => {
            const x = a[file] || {}, y = b[file] || {};
            const newer = (x.updated || 0) >= (y.updated || 0) ? x : y;
            const older = newer === x ? y : x;
            const entry = { status: newer.status || older.status || 'todo' };
            if (x.updated || y.updated) entry.updated = Math.max(x.updated || 0, y.updated || 0);
            if (x.lastVisit || y.lastVisit) entry.lastVisit = Math.max(x.lastVisit || 0, y.lastVisit || 0);
            merged[file] = entry;
        });
        return merged;
    }
    if (window.LRPAuth && typeof window.LRPAuth.onRemoteProgress === 'function') {
        window.LRPAuth.onRemoteProgress(remote => {
            STORE.set('lr_progress', mergeProgress(progress(), remote));
            document.dispatchEvent(new CustomEvent('lr:progress', { detail: { remote: true } }));
        });
    }

    /* ---------- PALETTE DE RECHERCHE GLOBALE ---------- */
    function buildSearch() {
        if ($('#global-search')) return $('#global-search');
        const overlay = document.createElement('div');
        overlay.id = 'global-search';
        overlay.className = 'search-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Rechercher un chapitre');
        overlay.innerHTML = `
            <div class="search-dialog">
                <div class="search-dialog__bar">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                        <circle cx="10.8" cy="10.8" r="6.8"></circle><line x1="16" y1="16" x2="21" y2="21"></line>
                    </svg>
                    <input class="search-dialog__input" type="search" placeholder="Chercher un chapitre, un thème, un mot-clé…"
                           aria-label="Rechercher un chapitre" autocomplete="off" />
                    <button class="search-dialog__esc" type="button" aria-label="Fermer">Échap</button>
                </div>
                <ul class="search-dialog__results" role="listbox"></ul>
                <div class="search-dialog__foot"><span>↑ ↓ pour naviguer · Entrée pour ouvrir</span><span>17 chapitres de mathématiques</span></div>
            </div>`;
        document.body.appendChild(overlay);
        const input = $('.search-dialog__input', overlay);
        const list = $('.search-dialog__results', overlay);
        let matches = [];
        let selected = 0;

        function render() {
            const q = normalize(input.value.trim());
            matches = CHAPTERS.filter(c => !q || normalize(c.title + ' ' + c.desc + ' ' + c.domain + ' ' + c.n).includes(q));
            selected = 0;
            list.innerHTML = matches.length
                ? matches.map((c, i) => `<li role="option" aria-selected="${i === 0}">
                    <a href="${c.file}">
                        <span class="search-result__num">${String(c.n).padStart(2, '0')}</span>
                        <span class="search-result__body">
                            <span class="search-result__title">${escapeHtml(c.title)}</span>
                            <span class="search-result__desc">${escapeHtml(c.domain)} · ${escapeHtml(c.desc)}</span>
                        </span>
                    </a></li>`).join('')
                : '<li class="empty-state" style="padding:28px"><strong>Aucun chapitre trouvé</strong>Essaie un autre mot-clé comme « intégrale », « matrice » ou « probabilité ».</li>';
            highlight();
        }
        function highlight() {
            $$('li a', list).forEach((a, i) => a.setAttribute('aria-selected', String(i === selected)));
            const active = $$('li a', list)[selected];
            if (active) active.scrollIntoView({ block: 'nearest' });
        }
        function open() {
            overlay.dataset.open = 'true';
            input.value = ''; render(); setTimeout(() => input.focus(), 20);
        }
        function close() { overlay.dataset.open = 'false'; }

        input.addEventListener('input', render);
        input.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown' && matches.length) { e.preventDefault(); selected = (selected + 1) % matches.length; highlight(); }
            else if (e.key === 'ArrowUp' && matches.length) { e.preventDefault(); selected = (selected - 1 + matches.length) % matches.length; highlight(); }
            else if (e.key === 'Enter' && matches[selected]) { e.preventDefault(); if (matches[selected] && SAFE_FILES.has(matches[selected].file)) location.href = matches[selected].file; }
            else if (e.key === 'Escape') close();
        });
        overlay.addEventListener('click', e => {
            if (e.target === overlay || e.target.closest('.search-dialog__esc')) close();
        });
        document.addEventListener('click', e => {
            if (e.target.closest('[data-search-open]')) { e.preventDefault(); open(); }
        });
        document.addEventListener('keydown', e => {
            const openNow = overlay.dataset.open === 'true';
            if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !openNow && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName))) {
                e.preventDefault(); open();
            } else if (e.key === 'Escape' && openNow) close();
        });
        return overlay;
    }
    buildSearch();

    /* ---------- RETOUR EN HAUT & BARRE DE PROGRESSION ---------- */
    const toTop = document.createElement('button');
    toTop.className = 'to-top';
    toTop.type = 'button';
    toTop.setAttribute('aria-label', 'Revenir en haut de la page');
    toTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    document.body.appendChild(toTop);
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const progressBar = $('.reading-progress__bar');
    let scrollSpyFn = function () {};
    let scrollTicking = false;
    function onScroll() {
        if (scrollTicking) return;
        scrollTicking = true;
        requestAnimationFrame(() => {
            const y = window.scrollY;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            if (progressBar) progressBar.style.width = (max > 0 ? Math.min(100, (y / max) * 100) : 0) + '%';
            toTop.dataset.visible = String(y > 420);
            scrollSpyFn();
            scrollTicking = false;
        });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- NAV ACTIVE ---------- */
    $$('.topbar-nav a').forEach(a => {
        const href = a.getAttribute('href');
        const isChapter = /^(chapitre_|exercices_|exo_)/.test(currentFile);
        if ((href === 'maths.html' && (currentFile === 'maths.html' || isChapter)) ||
            (href === currentFile)) a.classList.add('active');
    });

    /* ---------- ACCUEIL : REPRENDRE LA RÉVISION ---------- */
    const resume = $('[data-resume]');
    if (resume) {
        function refreshResume() {
            const last = lastVisited() || CHAPTERS[0];
            const isReturning = !!lastVisited();
            $('[data-resume-label]', resume).textContent = isReturning ? 'Reprendre ta révision' : 'Par où commencer ?';
            $('[data-resume-title]', resume).textContent = `Chapitre ${last.n} · ${last.title}`;
            $('[data-resume-meta]', resume).textContent = isReturning
                ? 'Retrouve ta dernière fiche consultée et continue sur ta lancée.'
                : 'Le premier chapitre : intégrales généralisées, convergence et critères.';
            if (SAFE_FILES.has(last.file)) $('[data-resume-link]', resume).setAttribute('href', last.file);
        }
        refreshResume();
        document.addEventListener('lr:progress', refreshResume);
    }

    /* ---------- PAGE CHAPITRES : FILTRES + SUIVI ---------- */
    const chapterGrid = $('.chapitres-grid');
    if (chapterGrid && $('[data-dashboard-count]')) {
        const cards = $$('.card-matiere[data-chapter]', chapterGrid);
        const searchInput = $('[data-inline-search]');
        const clearBtn = $('[data-inline-clear]');
        const resultsLine = $('[data-results-line]');
        const empty = $('[data-empty-state]');
        let activeDomain = 'all';
        let activeStatus = 'all';

        function statusLabel(file) {
            return getStatus(file) === 'mastered' ? 'Maîtrisé' : 'À réviser';
        }
        function refreshCard(card) {
            const file = card.dataset.chapter;
            if (!SAFE_FILES.has(file)) return;
            const status = getStatus(file);
            const badge = $('[data-card-status]', card);
            const star = $('[data-bookmark]', card);
            if (badge) {
                badge.textContent = status === 'mastered' ? '✓ Maîtrisé' : '○ À réviser';
                badge.className = 'chapitre-card__status ' + (status === 'mastered' ? 'is-mastered' : 'is-todo');
            }
            if (star) {
                star.setAttribute('aria-pressed', String(status === 'mastered'));
                star.setAttribute('title', status === 'mastered' ? 'Marquer comme à réviser' : 'Marquer comme maîtrisé');
                star.textContent = status === 'mastered' ? '★' : '☆';
            }
        }
        function updateDashboard() {
            const mastered = CHAPTERS.filter(c => getStatus(c.file) === 'mastered').length;
            $('[data-dashboard-count]').textContent = mastered + ' / ' + CHAPTERS.length;
            const fill = $('[data-dashboard-fill]');
            if (fill) fill.style.width = ((mastered / CHAPTERS.length) * 100) + '%';
        }
        function applyFilters() {
            const q = normalize(searchInput ? searchInput.value.trim() : '');
            let shown = 0;
            cards.forEach(card => {
                const file = card.dataset.chapter;
                const data = CHAPTERS.find(c => c.file === file);
                const matchSearch = !q || normalize(card.textContent + ' ' + data.domain + ' ' + data.n).includes(q);
                const matchDomain = activeDomain === 'all' || data.domain === activeDomain;
                const matchStatus = activeStatus === 'all' || getStatus(file) === activeStatus;
                const visible = matchSearch && matchDomain && matchStatus;
                card.hidden = !visible;
                if (visible) shown++;
            });
            if (resultsLine) resultsLine.textContent = shown + ' chapitre' + (shown > 1 ? 's' : '') + ' affiché' + (shown > 1 ? 's' : '') + ' sur ' + CHAPTERS.length;
            if (empty) empty.hidden = shown !== 0;
            updateDashboard();
        }

        cards.forEach(refreshCard);
        applyFilters();

        if (searchInput) searchInput.addEventListener('input', applyFilters);
        if (clearBtn) clearBtn.addEventListener('click', () => { if (searchInput) { searchInput.value = ''; applyFilters(); searchInput.focus(); } });
        document.addEventListener('click', e => {
            const chip = e.target.closest('[data-domain], [data-filter]');
            if (chip && chip.closest('.toolbar')) {
                if (chip.hasAttribute('data-domain')) {
                    activeDomain = DOMAINS.has(chip.dataset.domain) ? chip.dataset.domain : 'all';
                    $$('[data-domain]', chip.closest('.toolbar')).forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
                } else {
                    activeStatus = STATUSES.has(chip.dataset.filter) ? chip.dataset.filter : 'all';
                    $$('[data-filter]', chip.closest('.toolbar')).forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
                }
                applyFilters(); return;
            }
            const star = e.target.closest('[data-bookmark]');
            if (star) {
                e.preventDefault();
                const file = star.closest('.card-matiere').dataset.chapter;
                if (!SAFE_FILES.has(file)) return;
                setStatus(file, getStatus(file) === 'mastered' ? 'todo' : 'mastered');
            }
        });
        document.addEventListener('lr:progress', () => {
            cards.forEach(refreshCard); applyFilters();
        });
    }

    /* ---------- FICHE DE COURS : SOMMAIRE, FILTRES, NAVIGATION ---------- */
    const article = $('.chapter-content');
    if (article) {
        const tocList = $('#toc-list');
        const headings = $$(':scope > h2, :scope > h3', article);
        let tocLinks = [];

        function slug(text, i) {
            return 's-' + normalize(text).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) + '-' + i;
        }
        function cleanHeading(text) {
            return text
                .replace(/\$\$?(.*?)\$\$?/g, '$1')
                .replace(/\\\(|\\\)|\\\[|\\\]/g, '')
                .replace(/\\infty/g, '∞')
                .replace(/\\mathbb\{([A-Z])\}/g, '$1')
                .replace(/\\(mathbb|mathcal|mathrm|text)\{([^}]*)\}/g, '$2')
                .replace(/\\left|\\right|\\,|\\;|\\quad|\\displaystyle/g, '')
                .replace(/\s+/g, ' ').trim();
        }
        headings.forEach((h, i) => {
            h.id = slug(h.textContent || '', i);
            if (tocList) {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#' + h.id;
                a.textContent = cleanHeading(h.textContent || '');
                a.className = h.tagName === 'H3' ? 'toc-l3' : 'toc-l2';
                li.appendChild(a); tocList.appendChild(li); tocLinks.push(a);
            }
        });

        // Scrollspy
        function updateScrollSpy() {
            if (!tocLinks.length) return;
            let active = headings[0];
            const offset = 130;
            for (const h of headings) {
                if (h.getBoundingClientRect().top <= offset) active = h;
                else break;
            }
            tocLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + active.id));
        }
        scrollSpyFn = updateScrollSpy;

        // Filtres d'encadrés
        const boxes = $$('.box', article);
        const countEl = $('[data-box-count]');
        function filterBoxes(type) {
            let visible = 0;
            boxes.forEach(b => {
                const show = type === 'all' ||
                    (type === 'express' && (b.classList.contains('definition') || b.classList.contains('theoreme'))) ||
                    b.classList.contains(type);
                b.hidden = !show;
                if (show) visible++;
            });
            if (countEl) countEl.textContent = visible + ' encadré' + (visible > 1 ? 's' : '');
        }
        const initialFilter = 'all';
        filterBoxes(initialFilter);
        document.addEventListener('click', e => {
            const chip = e.target.closest('[data-box-filter]');
            if (chip) {
                $$('[data-box-filter]').forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
                filterBoxes(BOX_FILTERS.has(chip.dataset.boxFilter) ? chip.dataset.boxFilter : 'all');
            }
            const openBtn = e.target.closest('[data-toc-open]');
            if (openBtn) {
                const sidebar = $('#toc-sidebar');
                sidebar.dataset.open = 'true';
                document.body.style.overflow = 'hidden';
            }
            const closeBtn = e.target.closest('[data-toc-close]');
            if (closeBtn || (e.target.id === 'toc-sidebar' && e.target.dataset.open === 'true')) {
                const sidebar = $('#toc-sidebar');
                sidebar.dataset.open = 'false';
                document.body.style.overflow = '';
            }
        });
        tocLinks.forEach(a => a.addEventListener('click', () => {
            const sidebar = $('#toc-sidebar');
            if (sidebar && sidebar.dataset.open === 'true') { sidebar.dataset.open = 'false'; document.body.style.overflow = ''; }
        }));

        // Maîtrise du chapitre courant
        const masterBtn = $('[data-master-toggle]');
        function refreshMaster() {
            if (!masterBtn) return;
            const done = getStatus(currentFile) === 'mastered';
            masterBtn.setAttribute('aria-pressed', String(done));
            masterBtn.innerHTML = done
                ? '<span aria-hidden="true">✓</span> Chapitre maîtrisé'
                : '<span aria-hidden="true">☆</span> Marquer comme maîtrisé';
            const chip = $('[data-hero-status]');
            if (chip) chip.textContent = done ? '✓ Maîtrisé' : '○ À réviser';
        }
        if (masterBtn) {
            refreshMaster();
            masterBtn.addEventListener('click', () => setStatus(currentFile, getStatus(currentFile) === 'mastered' ? 'todo' : 'mastered'));
            document.addEventListener('lr:progress', refreshMaster);
        }

        // Navigation précédent / suivant
        const idx = CHAPTERS.findIndex(c => c.file === currentFile);
        const pager = $('#chapter-pager');
        if (pager && idx >= 0) {
            const prev = CHAPTERS[idx - 1], next = CHAPTERS[idx + 1];
            pager.innerHTML = [
                prev ? `<a class="pager-link" href="${prev.file}"><span class="pager-link__dir">← Chapitre ${prev.n}</span><span class="pager-link__title">${escapeHtml(prev.title)}</span></a>` : '<span></span>',
                next ? `<a class="pager-link pager-link--next" href="${next.file}"><span class="pager-link__dir">Chapitre ${next.n} →</span><span class="pager-link__title">${escapeHtml(next.title)}</span></a>` : '<span></span>'
            ].join('');
        }

        markVisit(currentFile);
        updateScrollSpy();
    } else if (/^chapitre_\d+_maths\.html$/.test(currentFile)) {
        markVisit(currentFile);
    }
})();
