# Noble Group of Schools — Website

Public-facing landing page for **Noble Group of Schools**, a premier SSC-affiliated institution with three campuses in Mumbai.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/) — page animations + scroll reveals
- Custom canvas particle hero background
- [Lucide](https://lucide.dev/) icons

## Run locally

```bash
# install deps
bun install     # or: npm install / pnpm install / yarn

# start dev server
bun run dev     # → http://localhost:3000
```

## Build

```bash
bun run build
bun run start
```

## Sections

Hero (live particle background) → animated marquee → stats counters → About → Programs → Features grid → Photo gallery → Testimonials → Campus tabs → Admissions timeline → FAQ → Footer · plus a sticky enquiry tab + auto-popup.

## Theme

- **Brand:** deep emerald / forest teal
- **Accent:** warm gold
- **Logo:** navy blue shield with gold star

Defined in [`tailwind.config.js`](tailwind.config.js) and [`src/app/globals.css`](src/app/globals.css).

## Photos

Stock photos from [Unsplash](https://unsplash.com/) and [Pexels](https://pexels.com/) — domains whitelisted in [`next.config.js`](next.config.js).
