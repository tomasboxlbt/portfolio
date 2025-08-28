
# Portfolio (React + Sass modular + Flask opcional)

Base inicial flexible para un portfolio profesional de **dos desarrolladores**.
Incluye frontend en **React 18 + Vite + Sass (7-1)** e **i18n (es/en)**, más backend **Flask** opcional.

## Requisitos
- Node.js 20 LTS
- npm 10+ (o pnpm 9+)
- Python 3.11+ (solo si activás el backend)

## Instalación rápida

**Frontend**
```bash
cd frontend
npm i
npm run dev
```
**Backend (opcional)**
```bash
cd backend
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python app.py
```

## Variables de entorno
- Frontend: ver `.env.example` en raíz y `frontend/`.
- Backend: ver `backend/.env.example`.

## Activar API Flask (opcional)
Editá `.env` en `frontend` y seteá:
```
VITE_ENABLE_API=true
VITE_API_BASE=http://localhost:5000
```

## Scripts útiles
Frontend:
- `npm run dev` / `build` / `preview` / `lint` / `test`

Backend:
- `python app.py` (desarrollo)
- `pytest` (tests)

## Empaquetado
```bash
bash scripts/build_all.sh
```
El zip final se genera como `portfolio.zip`.

## Checklist de calidad
- Lighthouse ≥ 90 en Performance / Best‑Practices / SEO / Accessibility
- A11y: roles ARIA, skip links, navegación por teclado
- SEO: meta, OpenGraph, Twitter, sitemap, robots, manifest

---

© 2025 {NOMBRE_1} & {NOMBRE_2}.
