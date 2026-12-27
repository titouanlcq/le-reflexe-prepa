/* ============================================================
   Configuration Supabase — Le Réflexe Prépa
   ------------------------------------------------------------
   1. Dans le Dashboard Supabase, ouvre « Connect » (en haut à droite)
      ou « Settings > API Keys ».
   2. Copie « Project URL » et la « Publishable key » (sb_publishable_...)
      — ou l'ancienne « anon public key » (eyJ...) si elle est proposée.
   3. Colle-les entre guillemets ci-dessous, puis déploie sur GitHub.
   ------------------------------------------------------------
   ⚠ Ne mets JAMAIS la « Secret key » (sb_secret_...) ni l'ancienne clé
   « service_role » ici : elles contournent RLS et donnent un accès
   administrateur complet à la base.
   La « Publishable key » est publique par conception : la sécurité
   repose sur les politiques RLS de supabase-schema.sql.
   ============================================================ */
window.LRP_SUPABASE_CONFIG = {
    url: 'https://zfzhfxxoioaueczwiblh.supabase.co',
    publishableKey: 'sb_publishable_rwf7cJtLcebhwHlusDAS0g_O-UfB14_'
};
