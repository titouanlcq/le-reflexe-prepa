/* Seule modification : loupe de recherche filtrant les chapitres de maths */
(function () {
    'use strict';
    const hero = document.querySelector('.hero-section');
    const cards = [...document.querySelectorAll('.chapitres-grid .card-matiere')];
    if (!hero || !cards.length) return;

    const search = document.createElement('div');
    search.className = 'loupe-search';
    search.dataset.open = 'false';
    search.innerHTML = `
        <button class="loupe-search__icon" type="button" aria-label="Ouvrir la recherche" aria-expanded="false">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
                <circle cx="10.8" cy="10.8" r="6.8"></circle>
                <line x1="16" y1="16" x2="21" y2="21"></line>
            </svg>
        </button>
        <input class="loupe-search__input" type="search" placeholder="Chercher un chapitre…"
               aria-label="Rechercher un chapitre de mathématiques" />
        <button class="loupe-search__clear" type="button" aria-label="Fermer la recherche">&times;</button>`;
    hero.appendChild(search);

    const toggle = search.querySelector('.loupe-search__icon');
    const input = search.querySelector('.loupe-search__input');
    const clear = search.querySelector('.loupe-search__clear');

    function filter() {
        const q = input.value.trim().toLowerCase();
        cards.forEach(card => { card.hidden = !card.textContent.toLowerCase().includes(q); });
    }
    function setOpen(open) {
        search.dataset.open = String(open);
        toggle.setAttribute('aria-expanded', String(open));
        if (open) input.focus();
        else { input.value = ''; filter(); input.blur(); }
    }

    toggle.addEventListener('click', () => setOpen(search.dataset.open !== 'true'));
    clear.addEventListener('click', () => {
        if (input.value) { input.value = ''; filter(); input.focus(); }
        else setOpen(false);
    });
    input.addEventListener('input', filter);
    input.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('keydown', e => {
        if (e.key === '/' && document.activeElement !== input && search.dataset.open !== 'true') {
            e.preventDefault(); setOpen(true);
        }
    });
    document.addEventListener('click', e => {
        if (search.dataset.open === 'true' && !search.contains(e.target) && !input.value) setOpen(false);
    });
})();
