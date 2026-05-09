# Abdullah Mango Farm (React)

This is a React + Vite + TypeScript conversion of `test.html` with the **same design**, refactored into a modular, professional folder structure (`pages/`, `features/`, `shared/`, `styles/`).

## Run locally

Your machine currently has Cursor’s bundled `node.exe` available in terminal, but **no npm**. Install Node.js (LTS) from the official installer so `npm` is available, then:

```bash
cd abdullah-mango-farm
npm install
npm run dev
```

## Notes

- Routes like `/about`, `/contact`, etc. are implemented as “pages” that keep the exact one-page layout by redirecting to `/#about`, `/#contact`, etc.

