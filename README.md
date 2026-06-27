<div align="center">

# 3-Month Hybrid Training App

**A complete gym + calisthenics training PWA — built from a real coaching manual.**

Transform your PDF workout plan into a real workout app you can install on your phone.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-6366f1?style=for-the-badge)](https://my-hybrid-training-app.vercel.app/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel)](https://my-hybrid-training-app.vercel.app/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev)

<br/>

![App Screenshot](docs/screenshot.png)

</div>

---

## What This Is

A **Progressive Web App** built from a 3-month hybrid training manual combining gym hypertrophy and calisthenics skill work.

The goal: you should never have to read a PDF in the gym. Open the app, tap Start Workout, and follow it.

**The program targets:**
- Aesthetic physique + visible abs
- Boulder shoulders + upper chest
- Straight freestanding handstand
- Handstand push-ups (wall HSPU → strict)
- First muscle-up (bar)

**Built for someone who is 22 years old, 76kg, with 1.5 years of gym experience — but the program structure works for any beginner-intermediate athlete.**

---

## Features

| Feature | What it does |
|---|---|
| **Today's Workout** | Opens to your session automatically based on the day |
| **Guided Workout Flow** | Warmup → Skill Work → Main Workout → Cooldown → Complete |
| **Exercise Cards** | Tap to expand: sets, reps, tempo, rest, RPE, progression rule |
| **Set Logger** | Track each set with visual dot progress — no pen needed |
| **Rest Timer** | Full-screen countdown ring with quick presets (30s–3min) |
| **Deload Detection** | Weeks 4, 8, 12 auto-detected — sets reduce by 40–50% |
| **Skill Progressions** | Full ladders for Handstand, HSPU, Muscle-up, Pull-up, L-sit |
| **Milestone Tracker** | All 15 program milestones — tap to mark achieved |
| **Phase Overview** | Objectives and benchmarks for all 3 phases |
| **Week Navigator** | Jump to any week in Settings |
| **Offline First** | Works completely offline after first load |
| **Installable PWA** | Add to home screen on iOS, Android, or desktop |
| **Persistent Progress** | All data in localStorage — nothing lost on refresh |

---

## The Program Structure

```
Phase 1 — Foundation Building      (Weeks 1–4)   RPE 7–8
Phase 2 — Strength & Skill         (Weeks 5–8)   RPE 8–9
Phase 3 — Peak Performance         (Weeks 9–12)  RPE 8–9.5
```

**5-Day Training Split:**

| Day | Session | Location |
|---|---|---|
| Monday | Push A — Upper Chest, Shoulders, Triceps | Gym |
| Tuesday | Pull A — Back, Biceps, Pull-up Strength | Gym + Outdoor |
| Wednesday | Skill + Core Day — Handstand, L-sit | Outdoor |
| Thursday | Legs + Abs | Gym |
| Friday | Push B — Boulder Shoulders + Calisthenics | Outdoor + Gym |
| Saturday | Pull B — Explosive Pull + Muscle-Up Prep | Outdoor + Gym |
| Sunday | Complete Rest | — |

**Deload weeks: 4, 8, 12** (mandatory — built into the app automatically).

---

## Tech Stack

- **React 18** — UI
- **Vite 6** — build tool
- **vite-plugin-pwa** (Workbox) — offline + installable PWA
- **localStorage** — all persistence, no backend needed
- **Zero external UI libraries** — no Tailwind, no MUI, no dependency bloat

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm (comes with Node)

### Run Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/hybrid-training-app.git

# 2. Enter the directory
cd hybrid-training-app

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Build for Production

```bash
npm run build
```

The `dist/` folder is your complete deployable app. That's all you need.

---

## Free Deployment

### Option 1 — Netlify (Recommended)

**Drag & drop — no CLI needed:**
1. Run `npm run build`
2. Go to [netlify.com](https://netlify.com) → sign up free
3. Drag the `dist/` folder onto the dashboard
4. Done — live at `your-site.netlify.app`

**Auto-deploy from GitHub:**
1. Push this repo to GitHub
2. Netlify → "Add new site" → "Import from Git"
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy — every push to main auto-deploys

---

### Option 2 — Vercel

```bash
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo at [vercel.com](https://vercel.com) — it auto-detects Vite.

---

### Option 3 — GitHub Pages

1. In `vite.config.js`, add `base: '/hybrid-training-app/'` to the config object
2. Install the deploy tool:
   ```bash
   npm install --save-dev gh-pages
   ```
3. Add to `package.json` scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```
4. Run:
   ```bash
   npm run deploy
   ```
5. Go to your repo → Settings → Pages → Source: `gh-pages` branch

---

### Option 4 — Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com) → connect GitHub repo
2. Build command: `npm run build`
3. Build output: `dist`
4. Deploy

---

## Installing the App (PWA)

Once deployed, the app is installable on any device — no app store needed.

**iPhone / iPad (Safari):**
1. Open the app URL in Safari
2. Tap the **Share** button (box with arrow)
3. Tap **"Add to Home Screen"**
4. Tap **Add** — the app icon appears on your home screen

**Android (Chrome):**
1. Open the app URL in Chrome
2. Tap the menu **⋮** → **"Add to Home Screen"**
3. Or tap the install banner at the bottom if it appears

**Desktop (Chrome / Edge):**
1. Open the app URL
2. Click the **install icon** in the address bar (right side)
3. Click **Install**

The app works fully offline after the first load. You can train in the gym with no signal.

---

## Project Structure

```
hybrid-training-app/
│
├── public/
│   ├── icons/
│   │   ├── icon-192.svg        # App icon (192px)
│   │   └── icon-512.svg        # App icon (512px)
│   ├── manifest.json           # PWA manifest
│   └── sw.js                   # Fallback service worker
│
├── src/
│   ├── data/
│   │   └── workoutData.js      # ALL workout content — phases, days, exercises, milestones
│   ├── App.jsx                 # Complete app — all views and components
│   └── main.jsx                # Entry point + service worker registration
│
├── index.html                  # HTML shell
├── vite.config.js              # Vite + PWA plugin config
├── package.json
└── README.md
```

### Data Model (`workoutData.js`)

Everything from the manual lives here, cleanly separated from the UI:

| Export | Contains |
|---|---|
| `PHASES` | 3 phases with objectives, benchmarks, RPE |
| `DAYS` | All 7 days — warmup, skill work, main workout, cooldown |
| `MILESTONES` | 15 program milestones with week targets |
| `SKILL_PROGRESSIONS` | 5 full progression ladders |
| `DELOAD_RULES` | Week 4, 8, 12 protocols |
| `GOLDEN_RULES` | 10 program rules |

---

## Source Material

This app is built from the **3-Month Hybrid Training Manual** — a complete 27-page coaching document covering:

- Full exercise programming for all 6 training days
- Skill progression ladders (Handstand, HSPU, Muscle-up, Pull-up, L-sit)
- Progressive overload system (Double Progression Method)
- Deload protocols (Weeks 4, 8, 12)
- Phase transition milestone criteria
- Exercise glossary with technique cues and common errors
- 10 golden rules

The PDF is included in this repository as `manual.pdf`.

> **Data integrity note:** Every exercise, set, rep, tempo, rest period, progression rule, and milestone in this app comes directly from the manual. Nothing was invented or modified.

---

## Want to Build Your Own?

This project is open source. You can fork it and replace `src/data/workoutData.js` with your own program data to create a custom app for any workout plan.

The data file is the only thing that needs to change — the entire UI, timers, set logging, and PWA infrastructure adapts automatically.

---

## License

MIT — free to use, fork, and modify.

---

<div align="center">

**Built with intention. Trained with consistency.**

*Follow the program. Trust the process. Results are guaranteed.*

</div>
