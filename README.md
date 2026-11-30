# shanth.cv

Portfolio of Shanthram Shetty, UX designer in Bengaluru. Live at **https://shanth-cv.vercel.app**.

React 19 + Vite, Framer Motion, Lenis smooth scroll, Tailwind v4 (reset only). Deployed on Vercel; pushes to `main` deploy to production.

## Getting started

```bash
npm install
npm run dev        # front-end only (http://localhost:5173) — Post Office API is unavailable
vercel dev         # front-end + /api functions with real env vars (needs `vercel link` + `vercel env pull`)
npm run lint
npm run build
```

## Project structure

```
api/                          Vercel Functions (Node.js) — the Post Office backend
  _lib/                       shared server code (underscore = not a route)
    http.js                   JSON responses, body parsing, one error shape: { error }
    auth.js                   moderator Bearer-token check (constant-time)
    rateLimit.js              3 postcards / visitor / hour (salted IP hash, no raw IPs stored)
    postcardStore.js          repository over a private Vercel Blob store
  postcards/index.js          GET approved wall · POST new postcard
  postcards/moderate.js       GET inbox · POST approve | reject | remove (admin only)

src/
  main.jsx, App.jsx           entry + page routing (work | about | post, #/post-office/inbox)
  config/                     site.js (name, links, locale) · motion.js (easing, reveal props)
  content/                    projects.js (all case-study content) · ProjectArt.jsx
  models/postcard.js          postcard rules — shared by the browser AND the API
  services/postcardsApi.js    browser client for /api/postcards
  hooks/                      useTheme, useNow, useAnimationTime, useHashRoute
  context/                    theme provider
  utils/                      color.js (readable accents) · format.js (time, dates)
  components/common/          Cursor, Loader, InViewVideo, DecryptedText, Reveal, Lightbox
  layout/                     LeftPanel, TopNav, panel-art/ (Dial, JourneyBook, ProjectMark, Mailbox)
  features/
    work/                     WorkPage · WorkCarousel (looping, quynh-style) · ProjectSlide
    case-study/               CaseStudy · CaseStudySection · CaseStudyCover · blocks.jsx · BlockParts.jsx
    about/                    AboutPage · about.content.js (resume data)
    post-office/              PostOfficePage · PostcardWriter · PostcardWall · IdeasShelf ·
                              SocialStamps · Stamp · Postmark · InboxPage · postOffice.constants.js
  styles/                     index.css imports tokens → base → components → layout → one file per feature
```

### Conventions

- **Feature folders** own their components, content and constants. Shared UI lives in `components/common`, app chrome in `layout`.
- **Components** are PascalCase `.jsx`, one component per file; **modules** (data, hooks, helpers) are camelCase `.js`.
- **Styles** live in `src/styles/<feature>.css`. Colours come from tokens in `tokens.css` (light + dark). Case-study and page layouts respond to the panel width with container queries (`cqi`, `@container`).
- **Motion** uses the shared easings in `config/motion.js` and always respects `prefers-reduced-motion`.
- **Errors**: the API always answers `{ error: "human message" }` with a matching status; the browser service turns that into a thrown `Error` the UI shows as-is.

## Common tasks

- **Edit a case study** — `src/content/projects.js`. Each section is `{ type, label, heading, body, ... }`; available types are in `src/features/case-study/blocks.jsx` (text, stats, quote, pairs, notes, tree, process, columns, gallery, flow, screens).
- **Add a project** — add an entry to `PROJECTS` (with `hero`, `showcase` and `sections`) and its WebP images under `src/assets/images/<project>/`.
- **Update the About page** — `src/features/about/about.content.js`.
- **Show Instagram** — set `INSTAGRAM` in `src/config/site.js`.

## The Post Office (visitor postcards)

Clicking **SS** opens the Post Office. Visitors write a postcard; it is validated (`src/models/postcard.js`), rate-limited and stored as **pending**. Nothing appears publicly until it is approved.

- **Moderate**: open `/#/post-office/inbox` and enter the moderator key (`POSTOFFICE_ADMIN_TOKEN`). Pin to wall, reject, or take down. Reply emails are only visible here, never on the public wall.
- **Storage**: private Vercel Blob store `postoffice` (env `BLOB_READ_WRITE_TOKEN`), one JSON file per postcard under `postcards/pending/` and `postcards/approved/`.
- **Spam protection**: hidden honeypot field, minimum compose time, length limits, 3 posts per visitor per hour. Postcard text is rendered as plain text (never HTML).
- **Read the moderator key**: `vercel env pull .env.local` and look for `POSTOFFICE_ADMIN_TOKEN` (or Vercel → Project → Settings → Environment Variables). Rotate it there any time.

## Environment variables

| Name | Used by | Set by |
|------|---------|--------|
| `BLOB_READ_WRITE_TOKEN` | `api/_lib/*` | Vercel when the Blob store is connected |
| `POSTOFFICE_ADMIN_TOKEN` | moderation API, rate-limit salt | Vercel project settings (sensitive) |

Never commit `.env*` files; they are git-ignored.
