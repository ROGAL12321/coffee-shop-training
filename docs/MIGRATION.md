# Migracja: Pages Router → App Router (checklista)

Repozytorium startowe używa wyłącznie `pages/`. Poniżej bezpieczna kolejność migracji do nowoczesnego Next.js (np. 15.x).

## Faza 0 — przygotowanie

- Ustalić docelową wersję `next` i `react` (zgodnie z polityką zespołu).
- Upewnić się, że `npm run build`, `npm run lint`, `npm run test` są zielone na `main`.
- Rozwiązać lub zaizolować ćwiczenia `TRAINING:` (SQLi/XSS) — nie migrować podatności na produkcję.

## Faza 1 — równoległy `app/`

- Dodać katalog `app/` z `app/layout.tsx` i `app/page.tsx` (minimalny shell).
- Zostawić `pages/` działające — uczestnicy mogą migrować route po route.

## Faza 2 — routing

- Przenieść `/` z `pages/index.tsx` do `app/page.tsx` (decyzja: Server vs Client Component).
- Przenieść `/[id]` z `pages/[id].tsx` do `app/products/[id]/page.tsx` lub `app/[id]/page.tsx` (ustalić URL — zmiana ścieżki = breaking change dla linków).
- Przenieść `/cart` z `pages/cart.tsx` do `app/cart/page.tsx`.
- Przenieść `/checkout` z `pages/checkout.tsx` do `app/checkout/page.tsx`.

## Faza 3 — API

- Zmapować `pages/api/products.ts` → `app/api/products/route.ts` (`GET`).
- Zmapować `pages/api/products/[id].ts` → `app/api/products/[id]/route.ts` (`GET`).
- Zmapować `pages/api/checkout.ts` → `app/api/checkout/route.ts` (`POST`).
- Usunąć lub zabezpieczyć `pages/api/training-search.ts` (najlepiej usunąć po szkoleniu).

## Faza 4 — granice server/client

- Domyślnie Server Components; dodać `'use client'` tylko tam, gdzie jest stan lub event handlery.
- Rozdzielić koszyk / checkout na części serwerowe i klienckie jeśli potrzeba.

## Faza 5 — jakość

- Dodać walidację (np. Zod) przy wejściu HTTP.
- Rozszerzyć testy pod krytyczne ścieżki (CRUD, sortowanie z `FIXME`).

## Faza 6 — sprzątanie

- Usunąć nieużywane `pages/` po pełnym przeniesieniu.
- Zaktualizować `README.md` i diagramy architektury.