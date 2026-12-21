# dev-drive

An interactive, slightly-3D portfolio for **Kyle Tristan Turno**, built with React + Vite.

The landing page is a desktop: a menu bar, desktop icons, a magnifying dock, and draggable windows. Opening a window reveals the file-explorer interface used to browse the about, projects, and live GitHub folders.

## Features

- Desktop landing page with live clock, app menu, desktop icons, and dock
- Windows-style title bar: app icon on the left; minimize, maximize/restore, full screen, and close on the right (also `Ctrl/⌘ + W`)
- Springy opening animation with scale, blur, and a subtle 3D tilt
- "Show desktop" button minimizes everything at once
- Desktop always starts with no open windows — launch apps from the icons or dock
- Dark/light mode toggle, saved to `localStorage`
- Theme-aware hover, fill, and scrollbar tokens so light mode never washes out controls
- Premium iOS-inspired light and dark materials
- Projects folder redesigned as filterable project cards with notes preview
- File-explorer app inside each window with a translucent sidebar and route-like folder navigation
- 3D-tilt file tiles with a cursor-following glare, plus parallax wallpaper
- Live GitHub repository sync (via the Vite dev proxy)
- Responsive layout for desktop and mobile
- Respects `prefers-reduced-motion`

## Run locally

```bash
npm install
npm run dev
```

Build & lint:

```bash
npm run build
npm run lint
```

## GitHub token (optional)

The GitHub folder reads `GITHUB_TOKEN` from `.env` through the Vite dev proxy so private repos can be included. The token never reaches the browser bundle. Copy `.env.example` to `.env` and add a token there to use it; without one, the folder shows public repositories only. Keep `.env` out of version control — it is already gitignored.

## Structure

- `src/pages/Desktop.jsx` — desktop shell, windows, dock
- `src/pages/ExplorerLayout.jsx` — file-explorer app inside a window
- `src/pages/FolderPages.jsx` — files and the about/profile hero
- `src/pages/GitHubFolder.jsx` — live GitHub repos
- `src/components/FileGrid.jsx` — 3D file tiles
- `src/components/Notepad.jsx` — file preview sheet (rendered via portal)
- `src/components/AuroraBackground.jsx` — parallax wallpaper
- `src/css/Desktop.css` / `src/css/Explorer.css` — visual system
