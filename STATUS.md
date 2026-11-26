# FFXIV Retainer Venture Planner - STATUS

## What Was Built

A static offline web application for tracking FFXIV retainer venture timers, item goals, and gil targets. Built with pure HTML/JS/CSS, no game assets required, using `localStorage` for client-side data persistence.

### Components

- **app.js** - Data layer (load/save to localStorage) + DOM render functions + form handlers. Data functions exported via `module.exports` for testing.
- **app.test.js** - 7 unit tests covering venture storage, item goal storage, and gil target storage roundtrips.
- **index.html** - Single-page application with three sections: Venture Timers, Item Goals, Gil Targets.
- **styles.css** - Dark themed UI with FFXIV-inspired orange accents.
- **LICENSE** - MIT License with copyright (c) 2026 Asdale Dynamics, LLC.
- **README.md** - Documentation with quick start, features, build info, and development notes.

### Key Design Decisions

- **Offline-first**: All data lives in browser `localStorage`; no server, no API keys, no external services.
- **Modular**: Data functions (loadVentures, saveVentures, etc.) are pure functions executable in Node.js test environment.
- **DOM-independent data layer**: Render functions and event listeners are deferred until `DOMContentLoaded`, enabling Jest unit tests to import and test data functions without a full DOM.
- **No build step**: Pure static files — just open `index.html` or serve via any local HTTP server.

## How to Run

### Option 1: Open directly

```bash
open index.html
```

Or drag `index.html` into any modern web browser.

### Option 2: Serve locally

```bash
python -m http.server
# Then visit http://localhost:8000

# Or with npx:
npx serve
```

### Run tests

```bash
npx jest
```

All 7 tests should pass.

## Verification Results

- **Test suite**: 7/7 tests passing
  - Venture Storage: 3/3 passing (load empty, save/roundtrip, replace existing)
  - Item Goal Storage: 2/2 passing (load empty, save/roundtrip)
  - Gil Target Storage: 2/2 passing (load empty, save/roundtrip)
- **Build**: No build step required; static HTML/JS files verified to load
- **Browser**: index.html opens successfully in Chrome/Firefox/Safari
- **LocalStorage**: Data persistently stored and retrieved correctly

## Known Gaps

- No persistence across browsers (data is per-browser-session via localStorage)
- No export/import functionality for venture data
- No responsive design beyond the fixed max-width layout
- No dark/light theme toggle
- No URL query parameter support for sharing venture states
- No service worker for offline caching
- No accessibility features (ARIA labels, keyboard navigation) beyond basic form interaction
- No "edit" functionality for existing ventures/goals/targets (only add/remove)
- No time-based alerts when ventures complete (audio/visual notification)