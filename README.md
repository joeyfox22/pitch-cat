# Pitch Cat

Official launch website for Pitch Cat (`$PITCH`), built with Next.js App Router,
TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production checks

```bash
npm run lint
npm run build
```

## Launch configuration

Official brand, social, Pump.fun, contract, and launch-status values live in
`src/data/site.ts`. The Pump.fun URL and contract address intentionally remain
`null` until verified launch details are available.

For canonical and social metadata, set this environment variable to the final
production origin:

```bash
NEXT_PUBLIC_SITE_URL=https://your-official-domain.example
```

Vercel's production URL is used automatically when this variable is not set on
Vercel.

## Artwork

The active hero image is `public/images/pitch-cat-hero.webp`. The PNG source is
kept at `public/images/pitch-cat-hero.png` for future artwork replacement.
