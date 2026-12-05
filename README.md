# Island Lake Lions Club website

Astro + Tailwind CSS site for the Island Lake Lions Club (District 1-J, Island Lake, IL). Static output, deployed on Cloudflare Pages.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Update content (no code needed)

Everything on the site is driven by JSON in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.json` | Club info, contact email, meeting details, hero images, featured fundraiser + progress bar, impact stats, and the Formspree / Zeffy / PayPal / Giscus IDs |
| `events.json` | Events calendar (Lions vs. Lioness, fundraiser flag, dates, times, location, flyer image) |
| `leadership.json` | Org chart tiers (Executive, Board, Lioness, Committee Chairs) and the member roster |
| `sponsors.json` | Sponsor tiers and current sponsors |
| `albums.json` | Photo gallery albums |

Images go in `public/images/` (`leadership/`, `events/`, `gallery/<album>/`, `sponsors/`) and are referenced as `/images/...`.

## Turn on the integrations (all in `src/data/site.json` → `integrations`)

- **Membership form (Formspree):** create a free form at formspree.io, paste the ID into `formspreeId`. Submissions get emailed to you.
- **Donations (Zeffy):** in Zeffy, open your donation form → Share → Embed, copy the iframe `src` URL into `zeffyEmbedUrl`. Optional `paypalDonateUrl` adds a PayPal button.
- **Discussion board (Giscus):** enable Discussions on this GitHub repo (must be public for Giscus), install the giscus app, generate settings at giscus.app, and fill in `giscus.repo`, `repoId`, `categoryId`.

## Deploy to Cloudflare Pages

**Option A, Workers (Cloudflare's default "Import a repository" flow):** pick this repo, then set Build command `npm run build` and Deploy command `npx wrangler deploy`. The included `wrangler.jsonc` serves the `dist/` folder.

**Option B, Pages:** Workers & Pages → Create → Pages tab → Import an existing Git repository. Framework preset **Astro**, or **None** if Astro isn't listed, with Build command `npm run build` and Build output directory `dist`.

After the first deploy, go to Settings → Domains & Routes (Workers) or Custom domains (Pages) and add `islandlakelionsclub.com`.

Every push to `main` redeploys automatically.
