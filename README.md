# FFXIV Retainer Venture Planner

Offline static HTML/JS web app for tracking FFXIV retainer venture timers, item goals, and gil targets without game assets.

![FFXIV Retainer Venture Planner](https://img.shields.io/badge/status-active-brightgreen.svg)

## Quick Start

1. Open `index.html` in any modern web browser
2. Or serve locally: `python -m http.server` or `npx serve`
3. Add ventures, item goals, and gil targets — all data persists in your browser's `localStorage`

## About

This tool is designed for FFXIV players who want to track their retainer ventures, item drop goals, and gil targets entirely offline. All data is stored in `localStorage`, so nothing is sent to any server. No API keys, no external services, no analytics — it's fully local-first and privacy-respecting.

## Features

- **Venture Timers**: Add retainer ventures with duration in minutes; see remaining time and elapsed time
- **Item Goals**: Track item quantities you want to acquire
- **Gil Targets**: Set and track gil accumulation targets
- **Local Storage**: All data persists in your browser, no sync or account needed
- **Offline-First**: Works completely offline — no API keys, no secrets
- **Unit Tests**: 7 passing tests for the data storage layer

## Built For

**Asdale Dynamics, LLC** — founded 2026, Indiana. Focus areas include beginner-friendly AI education, open-source apps and templates, small-business tools, and accessible life-admin helpers.

- The [Massive AI Manual](https://dylanasdale.github.io) explains AI "like a friend would": plain English, step by step
- Open-source apps and templates for personal and commercial use
- FFXIV and chess tools for gaming enthusiasts

## License

[MIT License](LICENSE) — Copyright (c) 2026 Asdale Dynamics, LLC

## How to Run

1. Open `index.html` in any modern web browser
2. Or serve via local HTTP: `npx serve` or `python -m http.server`
3. All data is saved to your browser's `localStorage`

## No Secrets, No Tracking

This app contains zero API keys, no external services, and no analytics. It is fully local-first and privacy-respecting.

## Development

- Test suite: `npx jest`
- Test environment: jsdom
- Data functions are exported for testing via `module.exports`