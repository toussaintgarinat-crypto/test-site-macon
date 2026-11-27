# Modèle de site vitrine BTP (Next.js · Cloudflare Workers · Neon)

Site vitrine d'artisan du bâtiment avec formulaire de devis en 4 étapes. Ce dépôt est un **modèle** :
on le clone pour chaque nouveau métier / client, et on ne change que les informations de l'entreprise.
L'exemple fourni est une maçonnerie fictive (« Maçonnerie Bastide & Pierre », Castres).

**Stack** : Next.js 16 · Tailwind 4 · Prisma 7 · Neon (Postgres) · Resend (e-mails) · OpenNext → Cloudflare Workers.

## Ce que l'on modifie pour un nouveau client

Tout le contenu métier est dans **`src/config/`** et **`public/images/`**. Aucun autre fichier de code
ne contient de texte propre à l'entreprise.

| Fichier | Contenu |
| --- | --- |
| `src/config/site.ts` | Identité (nom, métier, ville, téléphone, adresse, SIRET, assurance, réseaux), SEO (`tagline`, `seoDescription`, `siteUrl`), accueil (`HOME` : héros, avis, avant/après), textes des pages (`PAGES`), badges (`TRUST_BADGES`), communes desservies (`COMMUNES`) |
| `src/config/expertises.ts` | Les expertises : chaque entrée = une carte sur l'accueil **et** une page `/<slug>` (titre, SEO, texte, points forts, galerie, FAQ) |
| `src/config/faqs.ts` | Questions fréquentes de chaque expertise |
| `src/config/projects.ts` | Réalisations (page `/realisations`) et leurs catégories |
| `src/config/quote-options.ts` | Choix du formulaire de devis : types de travaux, délais, budgets |
| `public/images/` | Photos (format `.webp`) référencées dans les fichiers ci-dessus |

Couleurs et polices : `src/app/globals.css` et `src/app/layout.tsx`.

## Créer un site pour un nouveau client

1. **Cloner** : bouton « Use this template » sur GitHub (ou `gh repo create <client> --template <ce-dépôt> --private --clone`).
2. **Adapter le contenu** : modifier les fichiers de `src/config/` et remplacer les images. Retirer les mentions « exemple / démo » (`SITE.demo`, `Footer`, mentions légales).
3. **Base de données** : créer un projet Neon, puis
   ```bash
   cp .env.example .env        # renseigner DATABASE_URL (URL Neon « pooled », sans channel_binding)
   npx prisma migrate deploy   # crée la table QuoteRequest
   ```
4. **Cloudflare** : dans `wrangler.jsonc`, changer `name` **et** le `service` de `WORKER_SELF_REFERENCE` (même nom). Puis
   ```bash
   npx wrangler login
   npm run deploy
   printf '%s' "<DATABASE_URL>" | npx wrangler secret put DATABASE_URL
   npx wrangler secret put RESEND_API_KEY     # optionnel : e-mails
   npx wrangler secret put ARTISAN_EMAIL      # e-mail qui reçoit les devis
   ```
5. **Déploiement automatique** : dashboard Cloudflare → Workers & Pages → le Worker → Settings → Builds → connecter le dépôt GitHub (branche `main`).
   Build command `npx opennextjs-cloudflare build`, deploy command `npx wrangler deploy`.
6. **Domaine** : mettre `siteUrl` à jour dans `src/config/site.ts`, ajouter le domaine sur le Worker, puis passer `robots.index` à `true` dans `src/app/layout.tsx` quand le site est prêt à être référencé.

## Développement local

```bash
npm install
cp .env.example .env
npm run dev          # http://localhost:3000
npm run preview      # test dans le runtime Cloudflare
```

## Points d'attention (déjà résolus dans ce modèle)

- `cacheComponents` / `partialPrefetching` ne sont **pas** compatibles Cloudflare : ne pas les réactiver.
- Le driver `pg` ne fonctionne pas sur Workers : la connexion passe par `@prisma/adapter-neon`.
- L'URL Neon ne doit pas contenir `channel_binding=require`.
- Les valeurs des étapes du formulaire sont conservées dans des champs cachés (`QuoteWizard.tsx`) : ne pas les retirer.
