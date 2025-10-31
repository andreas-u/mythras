# Mythras Character Manager

This repository contains **mythras-app**, a Vite-powered React + TypeScript single-page application for managing Mythras RPG characters entirely in the browser. The app lets you create new characters, review or edit their sheets, and persist your roster with `localStorage` so nothing is lost between sessions.

## Project structure

```
mythras/
├── README.md
└── mythras-app/
    ├── index.html
    ├── package.json
    └── src/
        ├── App.tsx
        ├── components/
        ├── context/
        ├── utils/
        └── ...
```

All application source files live under `mythras-app/src/`.

## Getting started

1. Install dependencies (Node.js 18+ is recommended):
   ```bash
   cd mythras-app
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```
3. Open the URL printed in the terminal (usually `http://localhost:5173`) to interact with the app.

The development server supports hot module replacement, so changes update instantly in the browser.

## Available scripts

Inside the `mythras-app` directory you can run:

| Command           | Description                                                   |
| ----------------- | ------------------------------------------------------------- |
| `npm run dev`     | Start the local development server.                          |
| `npm run build`   | Generate a production-ready build in the `dist/` directory.   |
| `npm run preview` | Preview the production build locally after running `build`.  |
| `npm run lint`    | Lint the project with ESLint.                                 |

## Features

- **Character roster** – Browse all saved characters and switch between them instantly.
- **Character creation** – Capture profession, culture, attributes, and skills using an easy form.
- **Editable sheet** – Update identity, core attributes, descriptions, and skills directly within the sheet view.
- **Session persistence** – All characters and the last selected hero are stored in browser `localStorage` and automatically restored next time you open the app.

## Data persistence

Character information never leaves your browser: it is saved to `localStorage` via the `storage` utility (`src/utils/storage.ts`). Clearing browser storage or using a private window resets the roster.

## Building for production

To create an optimized build, run:

```bash
cd mythras-app
npm run build
```

The compiled assets will be output to `mythras-app/dist`. You can serve that folder with any static file host or preview it locally using `npm run preview`.
