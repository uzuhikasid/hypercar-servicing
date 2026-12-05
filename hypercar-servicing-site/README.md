# Monolith Atelier — Hypercar Servicing Website

Sample hypercar servicing website featuring a 240-frame scroll-linked `<canvas>` disassembly sequence with seamless exploded-view callout arrows, sample service programs, subsystem inspection details, and a demo booking preview.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Deploy to Cloudflare Pages

1. Push the contents of this repository to GitHub.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select your repository.
3. Configure the build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Deploy. All 240 frames in `public/frames/` are copied automatically into `dist/frames/`.
