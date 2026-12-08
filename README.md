# CodeCult

The site for **CodeCult** — a student collective at KIET Deemed to be University, Ghaziabad,
learning AWS by building real things in public.

**Live:** https://aviralmadhvan24.github.io/CodeCult/

We started in December 2026. Our first project is **Vaygo**, a ride-hailing app
(rider app, driver app, and the matching service in between). The site documents
the architecture, the cost notes and the things we get wrong as we go.

## Stack

React 19 + Vite, Tailwind CSS v4, Framer Motion, Lucide icons.
Deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml` on every
push to `main`.

## Running it

```bash
npm install
npm run dev      # dev server with HMR
npm run lint     # oxlint
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Editing the content

All copy lives in **`src/data/content.js`** — club details, the project list, the
team, the journey milestones. The components read from it, so you should not need
to touch JSX to change what the site says.

A few things in there are deliberately empty rather than fake:

- `socials` holds only the channels that actually exist. Add a `discord`,
  `linkedin` or `email` key and the link appears in the Join section and the
  footer on its own; leave it out and nothing is rendered.
- A project with no `github` or `demo` value renders without those icons.
- A team member with no `github` or `linkedin` renders without social links, and
  with no `photo` gets a generated initials avatar.
- The project category filter bar only appears once `filters` has more than one
  entry.

## Note on deployment

`vite.config.js` sets `base: '/CodeCult/'` because the site is served from a
project page. If this ever moves to a custom domain or a user page, that has to
change, along with the absolute URLs in `index.html`, `public/sitemap.xml` and
`public/robots.txt`.
