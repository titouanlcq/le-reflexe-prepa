-- ============================================================
-- Le Réflexe Prépa — Schéma Supabase (à exécuter dans SQL Editor)
-- ============================================================
-- 1. Crée un projet sur https://supabase.com (plan gratuit suffisant)
-- 2. Authentication > Providers > Email : activer (et confirmer l'e-mail si souhaité)
-- 3. Authentication > URL Configuration :
--      Site URL    : https://titouanlcq.github.io/le-reflexe-prepa/
--      Redirect URLs : https://titouanlcq.github.io/le-reflexe-prepa/**
--                      http://localhost:8765/**
-- 4. Colle ce script dans SQL Editor > New query > Run
-- 5. Connect (ou Settings > API Keys) : copie Project URL + Publishable key
--    (sb_publishable_...) dans supabase-config.js
-- ============================================================

create table if not exists public.lrp_progress (
    user_id    uuid primary key references auth.users(id) on delete cascade,
    progress   jsonb not null default '{}'::jsonb check (jsonb_typeof(progress) = 'object'),
    updated_at timestamptz not null default now()
);

comment on table public.lrp_progress is
    'Progression de révision par utilisateur (chapitres maîtrisés, dernière visite).';

alter table public.lrp_progress enable row level security;

-- Chaque utilisateur ne peut lire, créer ou modifier QUE sa propre ligne.
drop policy if exists "lrp_select_own" on public.lrp_progress;
create policy "lrp_select_own" on public.lrp_progress
    for select to authenticated using (auth.uid() = user_id);

drop policy if exists "lrp_insert_own" on public.lrp_progress;
create policy "lrp_insert_own" on public.lrp_progress
    for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "lrp_update_own" on public.lrp_progress;
create policy "lrp_update_own" on public.lrp_progress
    for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

grant usage on schema public to authenticated;
grant select, insert, update on public.lrp_progress to authenticated;
