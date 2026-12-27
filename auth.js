/* ============================================================
   Le Réflexe Prépa — Connexion & synchronisation Supabase
   Charge la bibliothèque cliente uniquement si supabase-config.js
   est renseigné. Sans configuration, le site reste 100 % local.
   ============================================================ */
(function () {
    'use strict';

    const cfg = window.LRP_SUPABASE_CONFIG || {};
    const apiKey = cfg.publishableKey || cfg.anonKey || '';
    const enabled = !!(cfg.url && apiKey && /^https:\/\//i.test(cfg.url));
    const STORAGE_KEY = 'lr_progress';
    const PROGRESS_TABLE = 'lrp_progress';

    let client = null;
    let currentUser = null;
    let readyForSaves = false;
    let pendingProgress = null;
    let saveTimer = null;
    let remoteListeners = [];
    let suppressSaves = false;
    let syncState = 'idle';

    const $ = (sel, root) => (root || document).querySelector(sel);
    const isPlainObject = v => !!v && typeof v === 'object' && !Array.isArray(v);

    function readLocalProgress() {
        try {
            const v = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
            return isPlainObject(v) ? v : {};
        } catch (_) { return {}; }
    }

    function friendlyError(err) {
        const msg = String((err && err.message) || err || '').toLowerCase();
        if (msg.includes('invalid login credentials')) return 'Adresse e-mail ou mot de passe incorrect.';
        if (msg.includes('email not confirmed')) return 'Confirme ton adresse e-mail via le lien reçu avant de te connecter.';
        if (msg.includes('user already registered')) return 'Un compte existe déjà avec cette adresse e-mail.';
        if (msg.includes('password should be at least')) return 'Le mot de passe est trop court (8 caractères minimum).';
        if (msg.includes('rate limit') || msg.includes('too many')) return 'Trop de tentatives. Réessaie dans quelques minutes.';
        if (msg.includes('failed to fetch') || msg.includes('network')) return 'Connexion impossible (réseau ou configuration Supabase).';
        return 'Une erreur est survenue. Réessaie dans un instant.';
    }

    /* ---------- INTERFACE ---------- */
    let authBtn = null;
    let overlay = null;
    let statusEl = null;
    let form = null;
    let emailInput = null;
    let passwordInput = null;
    let submitBtn = null;
    let forgotBtn = null;
    let mode = 'signin';

    function buildUI() {
        const tools = $('.topbar-tools');
        if (!tools) return;

        authBtn = document.createElement('button');
        authBtn.type = 'button';
        authBtn.className = 'auth-btn';
        authBtn.setAttribute('data-auth-open', '');
        authBtn.textContent = 'Connexion';
        tools.insertBefore(authBtn, tools.firstChild);

        overlay = document.createElement('div');
        overlay.id = 'auth-overlay';
        overlay.className = 'auth-overlay';
        overlay.dataset.open = 'false';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Mon compte');
        overlay.innerHTML = `
            <div class="auth-dialog">
                <div class="auth-dialog__head">
                    <h2 data-auth-title>Connexion</h2>
                    <button class="auth-dialog__close" type="button" data-auth-close aria-label="Fermer">✕</button>
                </div>
                <p class="auth-dialog__intro" data-auth-intro>Retrouve tes chapitres « maîtrisés » sur tous tes appareils.</p>
                <div data-auth-panel="form">
                    <form class="auth-form" data-auth-form novalidate>
                        <label class="auth-field">
                            <span>Adresse e-mail</span>
                            <input type="email" name="email" autocomplete="email" required placeholder="toi@exemple.fr">
                        </label>
                        <label class="auth-field">
                            <span>Mot de passe</span>
                            <input type="password" name="password" autocomplete="current-password" required minlength="8" placeholder="8 caractères minimum">
                        </label>
                        <button class="btn btn-primary auth-submit" type="submit" data-auth-submit>Se connecter</button>
                        <p class="auth-status" data-auth-status role="status" aria-live="polite"></p>
                    </form>
                    <div class="auth-dialog__links">
                        <button type="button" class="auth-link" data-auth-switch>Pas encore de compte ? Inscris-toi</button>
                        <button type="button" class="auth-link" data-auth-forgot>Mot de passe oublié ?</button>
                    </div>
                </div>
                <div data-auth-panel="account" hidden>
                    <p class="auth-account__email" data-auth-email></p>
                    <p class="auth-account__sync" data-auth-sync role="status" aria-live="polite"></p>
                    <button class="btn btn-primary auth-submit" type="button" data-auth-signout>Se déconnecter</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);

        form = $('[data-auth-form]', overlay);
        emailInput = $('input[name="email"]', form);
        passwordInput = $('input[name="password"]', form);
        submitBtn = $('[data-auth-submit]', overlay);
        statusEl = $('[data-auth-status]', overlay);
        forgotBtn = $('[data-auth-forgot]', overlay);

        function open() {
            overlay.dataset.open = 'true';
            document.body.style.overflow = 'hidden';
            if (currentUser) showAccount();
            else showForm(mode);
            setTimeout(() => (currentUser ? $('[data-auth-signout]', overlay) : emailInput).focus(), 20);
        }
        function close() {
            overlay.dataset.open = 'false';
            document.body.style.overflow = '';
            statusEl.textContent = '';
        }
        authBtn.addEventListener('click', open);
        overlay.addEventListener('click', e => {
            if (e.target === overlay || e.target.closest('[data-auth-close]')) close();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && overlay.dataset.open === 'true') close();
        });

        function showForm(nextMode) {
            mode = nextMode;
            $('[data-auth-title]', overlay).textContent = mode === 'signin' ? 'Connexion' : 'Créer un compte';
            $('[data-auth-intro]', overlay).textContent = mode === 'signin'
                ? 'Retrouve tes chapitres « maîtrisés » sur tous tes appareils.'
                : 'Un compte pour garder ta progression et reprendre où tu t’es arrêté.';
            submitBtn.textContent = mode === 'signin' ? 'Se connecter' : 'Créer mon compte';
            $('[data-auth-switch]', overlay).textContent = mode === 'signin'
                ? 'Pas encore de compte ? Inscris-toi'
                : 'Déjà un compte ? Se connecter';
            passwordInput.autocomplete = mode === 'signin' ? 'current-password' : 'new-password';
            statusEl.textContent = '';
            $('[data-auth-panel="form"]', overlay).hidden = false;
            $('[data-auth-panel="account"]', overlay).hidden = true;
        }
        function showAccount() {
            $('[data-auth-title]', overlay).textContent = 'Mon compte';
            $('[data-auth-intro]', overlay).textContent = 'Ta progression est liée à ce compte.';
            $('[data-auth-email]', overlay).textContent = currentUser.email || 'Utilisateur connecté';
            updateSyncStatus();
            $('[data-auth-panel="form"]', overlay).hidden = true;
            $('[data-auth-panel="account"]', overlay).hidden = false;
        }

        $('[data-auth-switch]', overlay).addEventListener('click', () => showForm(mode === 'signin' ? 'signup' : 'signin'));
        forgotBtn.addEventListener('click', async () => {
            const email = emailInput.value.trim();
            if (!email) { statusEl.textContent = 'Saisis d’abord ton adresse e-mail.'; return; }
            if (!client) return;
            submitBtn.disabled = true;
            try {
                const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo: location.href });
                statusEl.textContent = error ? friendlyError(error) : 'Lien de réinitialisation envoyé (vérifie ta boîte mail).';
            } catch (err) {
                statusEl.textContent = friendlyError(err);
            } finally {
                submitBtn.disabled = false;
            }
        });
        $('[data-auth-signout]', overlay).addEventListener('click', async () => {
            if (!client) return;
            await client.auth.signOut();
            close();
        });

        form.addEventListener('submit', async e => {
            e.preventDefault();
            if (!client) return;
            const email = emailInput.value.trim();
            const password = passwordInput.value;
            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                statusEl.textContent = 'Saisis une adresse e-mail valide.'; return;
            }
            if (password.length < 8) {
                statusEl.textContent = 'Le mot de passe doit contenir au moins 8 caractères.'; return;
            }
            submitBtn.disabled = true;
            statusEl.textContent = mode === 'signin' ? 'Connexion…' : 'Création du compte…';
            try {
                if (mode === 'signin') {
                    const { error } = await client.auth.signInWithPassword({ email, password });
                    if (error) throw error;
                    close();
                } else {
                    const { data, error } = await client.auth.signUp({
                        email, password,
                        options: { emailRedirectTo: location.href }
                    });
                    if (error) throw error;
                    statusEl.textContent = data.session
                        ? 'Compte créé ! Ta progression va être synchronisée.'
                        : 'Compte créé : confirme ton adresse e-mail pour te connecter.';
                    passwordInput.value = '';
                }
            } catch (err) {
                statusEl.textContent = friendlyError(err);
            } finally {
                submitBtn.disabled = false;
            }
        });
    }

    function updateButton() {
        if (!authBtn) return;
        authBtn.textContent = currentUser ? 'Mon compte' : 'Connexion';
        authBtn.setAttribute('aria-label', currentUser ? 'Mon compte (' + (currentUser.email || '') + ')' : 'Se connecter');
        authBtn.classList.toggle('is-connected', !!currentUser);
        if (currentUser && overlay && overlay.dataset.open === 'true') {
            $('[data-auth-email]', overlay).textContent = currentUser.email || 'Utilisateur connecté';
            $('[data-auth-panel="form"]', overlay).hidden = true;
            $('[data-auth-panel="account"]', overlay).hidden = false;
            $('[data-auth-title]', overlay).textContent = 'Mon compte';
            $('[data-auth-intro]', overlay).textContent = 'Ta progression est liée à ce compte.';
        }
    }

    function updateSyncStatus() {
        const el = overlay && $('[data-auth-sync]', overlay);
        if (!el) return;
        el.textContent = syncState === 'synced' ? '✓ Progression synchronisée'
            : syncState === 'saving' ? 'Synchronisation en cours…'
            : syncState === 'offline' ? 'Hors ligne : progression enregistrée sur cet appareil'
            : 'Ta progression est sauvegardée.';
    }

    /* ---------- SYNCHRONISATION ---------- */
    function emitRemoteProgress(progress) {
        suppressSaves = true;
        try {
            remoteListeners.forEach(fn => { try { fn(progress); } catch (_) {} });
        } finally {
            suppressSaves = false;
        }
    }

    async function upsertProgress(progress) {
        if (!client || !currentUser) return;
        syncState = 'saving'; updateSyncStatus();
        try {
            const { error } = await client.from(PROGRESS_TABLE).upsert({
                user_id: currentUser.id,
                progress,
                updated_at: new Date().toISOString()
            }, { onConflict: 'user_id' });
            if (error) throw error;
            syncState = 'synced';
        } catch (_) {
            syncState = 'offline';
        }
        updateSyncStatus();
    }

    function saveProgress(progress) {
        if (suppressSaves || !isPlainObject(progress)) return;
        pendingProgress = progress;
        if (!client || !currentUser || !readyForSaves) return;
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            const payload = pendingProgress;
            pendingProgress = null;
            if (payload) upsertProgress(payload);
        }, 700);
    }

    async function loadRemote(user) {
        readyForSaves = false;
        clearTimeout(saveTimer);
        syncState = 'saving'; updateSyncStatus();
        try {
            const { data, error } = await client.from(PROGRESS_TABLE)
                .select('progress')
                .eq('user_id', user.id)
                .maybeSingle();
            if (error) throw error;
            if (data && isPlainObject(data.progress)) {
                emitRemoteProgress(data.progress);
                syncState = 'synced';
            } else {
                // Première connexion : on envoie la progression locale existante
                await upsertProgress(readLocalProgress());
            }
        } catch (_) {
            syncState = 'offline';
            // En cas d'échec, on ne perd pas la progression locale
        }
        readyForSaves = true;
        updateSyncStatus();
        if (pendingProgress) {
            const p = pendingProgress; pendingProgress = null;
            upsertProgress(p);
        }
    }

    let lastUserId = null;
    async function handleUser(user) {
        const id = user ? user.id : null;
        if (id === lastUserId) return;
        lastUserId = id;
        currentUser = user;
        updateButton();
        if (user) await loadRemote(user);
        else { readyForSaves = false; syncState = 'idle'; updateSyncStatus(); }
    }

    function loadLibrary() {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = 'vendor/supabase.min.js';
            s.defer = true;
            s.onload = resolve;
            s.onerror = reject;
            document.head.appendChild(s);
        });
    }

    async function init() {
        buildUI();
        if (!enabled) {
            // Interface visible, mais service non configuré (supabase-config.js vide)
            if (statusEl) statusEl.textContent = 'Connexion non configurée : renseigne supabase-config.js (voir supabase-schema.sql).';
            if (submitBtn) submitBtn.disabled = true;
            if (forgotBtn) forgotBtn.disabled = true;
            const sw = overlay && $('[data-auth-switch]', overlay);
            if (sw) sw.disabled = true;
            syncState = 'idle';
            return;
        }
        try {
            if (!window.supabase) await loadLibrary();
            client = window.supabase.createClient(cfg.url, apiKey, {
                auth: {
                    persistSession: true,
                    autoRefreshToken: true,
                    detectSessionInUrl: true
                }
            });
            client.auth.onAuthStateChange((event, session) => {
                handleUser((session && session.user) || null);
            });
            const { data } = await client.auth.getSession();
            handleUser((data && data.session && data.session.user) || null);
        } catch (_) {
            if (statusEl) statusEl.textContent = 'Connexion indisponible (service non joignable).';
            if (submitBtn) submitBtn.disabled = true;
        }
    }

    window.LRPAuth = {
        isEnabled: () => enabled,
        saveProgress,
        onRemoteProgress: fn => { if (typeof fn === 'function') remoteListeners.push(fn); }
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
})();
