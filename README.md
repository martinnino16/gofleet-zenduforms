# ZenduForms

A forms and reports management SPA built with Angular 21, Tailwind CSS v4, and modern Angular APIs (Signals, standalone components, control flow syntax).

## Tech Stack

| Tool | Version |
|------|---------|
| Angular | 21 |
| Tailwind CSS | 4 |
| TypeScript | 5.9 |
| Node | >= 18 |

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm start
```

Open `http://localhost:4200` in your browser. The app reloads automatically on file changes.

### Build for production

```bash
npm run build
```

Output is placed in `dist/zenduforms/`.

### Run tests

```bash
npm test
```

---

## Project Structure

```
src/
├── index.html                  # App shell — Google Fonts (Roboto), base href
├── styles.css                  # Global styles — Tailwind import, font-family
├── main.ts                     # Bootstrap
└── app/
    ├── app.ts                  # Root component
    ├── app.html                # Layout: navbar + router-outlet
    ├── app.routes.ts           # Lazy-loaded routes
    ├── app.config.ts           # provideRouter, global providers
    │
    ├── models/
    │   ├── form.model.ts       # Form interface
    │   └── report.model.ts     # Report interface, SortOption, SortChoice types
    │
    ├── services/
    │   ├── forms.service.ts    # Forms state (signals), search filter
    │   └── reports.service.ts  # Reports state (signals), search + sort
    │
    ├── components/
    │   ├── icon/
    │   │   ├── icon.ts         # <app-icon name="..."> — centralised SVG registry
    │   │   └── icon.html       # @switch with all 22 icon definitions
    │   │
    │   ├── navbar/
    │   │   ├── navbar.ts       # Nav items with typed IconName
    │   │   └── navbar.html     # Top navigation bar
    │   │
    │   ├── form-row/
    │   │   ├── form-row.ts     # Inputs: form, isSelected — Output: delete
    │   │   └── form-row.html   # Single form row with actions
    │   │
    │   ├── report-row/
    │   │   ├── report-row.ts   # Inputs: report, isSelected — Output: delete
    │   │   └── report-row.html # Single report row with actions
    │   │
    │   ├── confirm-dialog/
    │   │   ├── confirm-dialog.ts   # Inputs: title, message, itemName, labels
    │   │   └── confirm-dialog.html # Modal with backdrop, confirm/cancel outputs
    │   │
    │   └── pagination/
    │       ├── pagination.ts   # Ellipsis page logic with computed signals
    │       └── pagination.html # Prev / page numbers / Next controls
    │
    └── pages/
        ├── forms-list/
        │   ├── forms-list.ts   # Search, select, delete handlers
        │   └── forms-list.html # All Forms page — search bar, form rows
        │
        └── reports-list/
            ├── reports-list.ts # Search, sort, pagination, delete dialog
            └── reports-list.html # All Reports page — search, sort dropdown, pagination
```

---

## Routes

| Path | Page | Notes |
|------|------|-------|
| `/forms` | All Forms | Default redirect from `/` |
| `/reports` | All Reports | Lazy loaded |
| `**` | — | Redirects to `/forms` |

---

## Key Patterns

**Signals** — all state is managed with `signal()` and `computed()`, no RxJS or NgRx needed.

**Standalone components** — no NgModule anywhere, every component declares its own `imports`.

**`input()` / `output()`** — function-based API instead of `@Input()` / `@Output()` decorators.

**`inject()`** — services are injected via `inject()` inside the class body, not the constructor.

**Control flow** — `@for`, `@if`, `@switch`, `@empty` new syntax throughout (no `*ngFor` / `*ngIf`).

**Icon component** — all SVGs live in a single `<app-icon name="...">` component. To swap an icon, edit `src/app/components/icon/icon.html` in one place.

**Lazy loading** — each page is loaded on demand via `loadComponent` in `app.routes.ts`.
