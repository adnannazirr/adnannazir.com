# adnannazir.com

Personal site of Adnan Nazir. A static Next.js build with one PHP endpoint, made to run on any Hostinger plan.

## Stack

Next.js 16 (static export), React 19, TypeScript, Tailwind CSS 4, GSAP 3 (ScrollTrigger, SplitText, Flip, CustomEase), Lenis. PHP 8.1+ and MySQL for the contact form only.

## Run

```bash
npm install
npm run dev        # http://localhost:3000 (the contact form needs PHP, see below)
npm run typecheck && npm run lint
npm run build      # writes the finished site to /out
npm run preview    # serves /out with PHP on http://127.0.0.1:4173
```

To test the form locally, point it at a config file whose `origins` includes the preview address:

```bash
CONTACT_CONFIG=/absolute/path/to/config.php npm run preview
```

## Where things are

| Path | What |
|---|---|
| `data/` | All content: projects, chapters, services, lab, articles, contact details |
| `components/hero`, `sections`, `projects` | Page building blocks |
| `components/animations/Reveal.tsx` | Reusable text and media entrances |
| `components/transitions/Shell.tsx` | Lenis, page transitions, `TLink` |
| `lib/gsap.ts`, `lib/animations.ts` | Plugin registration, easing, `useMotion` |
| `app/globals.css` | Design tokens and all layout |
| `public/api/contact.php` | Contact endpoint |
| `database/schema.sql` | Database structure |
| `docs/DEPLOY-HOSTINGER.md` | Deployment, step by step |

## Rules worth keeping

- **Motion goes through `useMotion`.** It skips reduced-motion visitors, separates desktop from touch and cleans up on unmount. The markup is always the finished state.
- **One scroll controller.** Lenis runs on GSAP's ticker inside `Shell`. Don't add another.
- **Full-width headlines use measured ratios.** `.fit` divides the viewport by `--r`, the em width of that text at its `--w` font width. If you change a headline, measure it again: set it at 100px, weight 800, letter-spacing -0.03em, and divide its width by 100.
- **Status labels are honest.** Every project has a `status`. Don't call a concept live.

## Images

Each image needs four files in `public/img`: `name-720.avif`, `name-1440.avif` and the same two in `.webp` (phone screens use 390 and 780). Use any converter, for example `npx sharp-cli`.

## Database or no database?

Content is static: faster, nothing to hack, and every change is reviewable in Git. The cost is that a content change needs a rebuild and an upload. MySQL is used only to store contact messages. The other tables in `schema.sql` are ready if an admin area is added later.

## Licences

Archivo and Geist are under the SIL Open Font License (`app/fonts`). GSAP is free under its standard licence. Test photos visible in the HiRes Finder Pro screens are CC0.

## Project pictures

Each picture in `public/img` exists as `name-720` and `name-1440` (screens) or `name-390` and `name-780` (phones), in AVIF and WebP. Its real size is listed in `data/images.json`, and the page uses that size, so pictures are never cropped. Add a line there when you add a picture.
