# Restaurant Page (The Odin Project) — Webpack Tabs SPA

A small single-page restaurant website built as part of **The Odin Project** “Restaurant Page” lesson.  
The page content is rendered dynamically with JavaScript and switched via tab buttons (Home / Menu / About).  
Bundled with **Webpack** (JS, CSS, images).

Live: https://llani-rainey.github.io/odin_restaurant/

## Features
- Tab navigation (no page reloads)
- DOM built via JS modules (`home.js`, `menu.js`, `about.js`)
- Webpack dev server for fast local development
- CSS bundled via `style-loader` + `css-loader`
- Images bundled via Webpack asset modules

## Tech
- JavaScript (ES Modules)
- Webpack + webpack-dev-server
- HTMLWebpackPlugin
- CSS loader pipeline

## Project structure (typical)
```text
.
├── dist/                  # build output (generated)
├── src/
│   ├── assets/            # images
│   ├── home.js
│   ├── menu.js
│   ├── about.js
│   ├── index.js           # entry: sets up tabs + initial render
│   ├── style.css
│   └── template.html      # base HTML with <nav> + #content
├── webpack.config.js
├── package.json
├── package-lock.json
└── README.md
