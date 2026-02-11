# Global Freight Training Game

A production-oriented, modular React + TypeScript logistics simulation game for training logistics operations specialists.

## Features

- Multi-level simulation flow (landing → learning → scenarios → simulator → customer lab → final assessment → dashboard)
- Interactive scenario engine with cost/efficiency/risk/satisfaction scoring
- Transport modes learning cards and comparison slider
- Cost vs efficiency recommendation simulator
- Customer persona decision lab with conditional feedback
- XP, level progression, achievements, and local leaderboard
- Dashboard with Recharts visual analytics
- Framer Motion transitions + confetti completion moments
- LocalStorage persistence via Zustand
- Fully responsive with dark/light mode toggle and sound toggle state

## Tech Stack

- React + Vite + TypeScript
- Tailwind CSS
- Framer Motion
- Zustand
- Recharts

## Project Structure

```
src/
  components/
    game/
    ui/
    charts/
  pages/
  store/
  data/
  utils/
  types/
  styles/
```

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

