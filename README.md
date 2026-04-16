# BG-ERP — Bangsamoro Government Enterprise Resource Planning

Frontend prototype for a unified ERP serving the Bangsamoro Autonomous Region in Muslim Mindanao (BARMM). Modules: Finance, HRIS, Document Tracking (DTS), Planning & Monitoring.

> **Status:** prototype · mock data · not for production use.

## Stack

- Vue 3 + Vite 6
- Pinia (state)
- Vue Router 4
- Tailwind CSS 3
- Clean architecture layering: `domain` → `application` → `infrastructure`, with `presentation` (Vue) on the outside

## Quick start

```bash
npm install
npm run dev
```

App runs at http://localhost:5173.

## Demo accounts

| Role             | Email                          | Password    |
| ---------------- | ------------------------------ | ----------- |
| Administrator    | admin@bangsamoro.gov.ph        | admin123    |
| Finance Officer  | finance@bangsamoro.gov.ph      | finance123  |
| HR Officer       | hr@bangsamoro.gov.ph           | hr123       |
| Planning Officer | planner@bangsamoro.gov.ph      | plan123     |
| Employee         | staff@bangsamoro.gov.ph        | staff123    |

Click any account on the login screen to auto-fill credentials.

## Project structure

```
src/
├── domain/                   pure business rules, no framework
│   ├── shared/               status enums, ids
│   ├── auth/                 user, roles
│   ├── finance/              budget, expenditure
│   ├── hris/                 employee, attendance, leave-request, payroll
│   ├── dts/                  document, routing
│   └── planning/             project, kpi
│
├── infrastructure/           swappable adapters
│   ├── http/latency.js
│   ├── storage/localStore.js
│   ├── seed/                 in-memory mock data
│   └── repositories/         async data access (sub for real HTTP later)
│
├── application/              use-case services
│   ├── auth/auth.service.js
│   ├── finance/finance.service.js
│   ├── hris/hris.service.js
│   ├── dts/dts.service.js
│   └── planning/planning.service.js
│
├── shared/                   cross-cutting utilities (formatters, Result)
├── composables/              presentation hooks (useAsync, useNotify)
└── (presentation layer)
    ├── stores/               thin Pinia orchestrators over services
    ├── components/, layouts/, views/, router/
    └── App.vue, main.js, style.css
```

**Dependency rule**: `presentation → application → domain`. Infrastructure plugs in horizontally and is the only layer that knows about the network or storage.

## Build

```bash
npm run build      # outputs to dist/
npm run preview    # serves the build locally
```

## Deployment

The app is a single-page app — host on any static target. Recommended: **Vercel** or **Netlify** (auto-detects Vite, handles the SPA fallback for client-side routing).

If hosting on a sub-path (e.g. GitHub Pages), set `base` in `vite.config.js`.

## Roadmap

- [ ] Real backend integration (replace `infrastructure/repositories/*`)
- [ ] Identity provider integration (replace mock auth in `infrastructure/repositories/auth.repository.js`)
- [ ] Dark mode
- [ ] WebSocket-based real-time notifications
- [ ] Mobile responsiveness optimization passes

## License

Internal prototype — all rights reserved by the Bangsamoro Government.
