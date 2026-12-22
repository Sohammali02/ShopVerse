# ShopVerse: Phase 1

## Architecture
- `pages/`: one component per route. `components/`: reusable UI pieces.
- `data/` mock products, `types/` TypeScript interfaces (Phase 2).
- `services/`: the only place that fetches data. UI calls services, so mock data can later be swapped for FastAPI (Phase 3).
- `store/`: Zustand cart and wishlist (Phase 4). `hooks/`, `utils/`, `assets/`: shared helpers and files.

Flow: page -> service -> mock data now, FastAPI later.

## 1. Setup
Needs Node.js 20.19+ or 22.12+ (check with `node -v`).

    npm create vite@latest shopverse -- --template react-ts

If it asks extra questions, accept the defaults. If it starts the dev server, stop it with Ctrl+C. Then:

    cd shopverse
    npm install
    npm install react-router framer-motion lucide-react three @react-three/fiber
    npm install tailwindcss @tailwindcss/vite
    npm install -D @types/three
    node -e "['assets','components/layout','components/navigation','components/home','components/products','components/cart','components/wishlist','components/assistant','components/ui','pages','data','hooks','store','services','types','utils'].forEach(d=>require('fs').mkdirSync('src/'+d,{recursive:true}))"

## 2. Add the code
Copy each file from this bundle to the same path inside `shopverse/`.
These replace Vite's starter files (safe in a brand new project):
`vite.config.ts`, `index.html`, `src/index.css`, `src/main.tsx`, `src/App.tsx`.
All other files are new. `src/App.css` is no longer used.

## 3. Run
    npm run dev
Open the URL shown (usually http://localhost:5173).

## 4. Test
- [ ] Hero shows the heading and a floating 3D sneaker that follows the mouse over it.
- [ ] Both hero buttons and all nav links change the page without a reload.
- [ ] Search icon opens a box; type "shoes", press Enter: URL shows `/explore?q=shoes`.
- [ ] Narrow the window (or F12, device toolbar): the menu button appears and works.
- [ ] With "reduce motion" on in your OS, the sneaker stays still.
- [ ] `npm run build` finishes with no errors (a large-chunk warning from Three.js is OK).
