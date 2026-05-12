# Save The Princess

A pixel-art vertical platformer PWA. A knight climbs toward a sky castle to rescue a princess.

## Features
- 50 procedurally generated platforms (static, moving, crumbling)
- Enemies: bats and slimes
- Collectible coins with sparkle effects
- Increasing difficulty as you climb
- Web Audio API sound effects
- Particle effects (dust, sparkles, stars)
- Offline support via Service Worker
- Installable as a PWA (standalone mode)
- Mobile controls + keyboard (Arrow keys / WASD + Space)

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo.
3. No build step needed — Vercel serves static files automatically.
4. Click **Deploy**. Done.

Or use the Vercel CLI:
```bash
npm i -g vercel
cd SavePrincessGame
vercel --prod
```

## Local Development
```bash
# Any static file server works:
npx serve .
# or
python -m http.server 8080
```
Then open http://localhost:8080

## PWA Icons
Icons are pre-generated in `icons/`. To regenerate:
```bash
node make-icons.js
```

## Controls
| Action | Keyboard | Mobile |
|--------|----------|--------|
| Move left | ← / A | Left button |
| Move right | → / D | Right button |
| Jump | ↑ / W / Space | Jump button |
