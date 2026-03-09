# 🎰 Custom Roulette — Next.js

A Vegas-noir styled custom roulette wheel built with **Next.js 14** (App Router) + **TypeScript**.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000)

## Features

- ✏️ **Add / edit / remove** options (up to 20)
- 🔀 **Shuffle** the order at any time
- 🎯 **Smooth spin animation** with ease-out physics
- 🏆 **Result display** after each spin
- 🎨 **Color-coded segments** auto-assigned
- 📱 **Responsive** — works on mobile & desktop

## Project Structure

```
roulette-app/
├── app/
│   ├── layout.tsx        # Root layout + metadata
│   ├── page.tsx          # Main page (state + logic)
│   ├── page.module.css   # Page styles
│   └── globals.css       # Global reset + fonts
├── components/
│   ├── RouletteWheel.tsx         # Canvas wheel renderer
│   ├── OptionsPanel.tsx          # Add/edit/remove controls
│   └── OptionsPanel.module.css   # Panel styles
└── package.json
```

## Build for Production

```bash
npm run build
npm start
```
