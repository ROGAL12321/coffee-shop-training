# Demo Coffee Shop — repozytorium szkoleniowe (Next.js legacy → modern)

Mini-aplikacja do warsztatów **Cursor**: celowo zawiera wzorce „legacy” (Pages Router, mieszanie warstw, duplikacja), miejsca oznaczone `FIXME` oraz **kontrolowane** fragmenty `TRAINING:` do ćwiczeń bezpieczeństwa.

## Disclaimer (bezpieczeństwo)

- **Nie wdrażaj publicznie** tej wersji bez przejścia ćwiczeń z modułu bezpieczeństwa i usunięcia podatności demonstracyjnych.
- Endpoint `GET /api/training-search` oraz render HTML w `TaskDescriptionHtml` są **świadomie niebezpieczne** i służą wyłącznie szkoleniu na maszynie lokalnej.

## Wymagania

- **Node.js**: LTS (zalecane). Repozytorium testowano z instalacją zależności przez `npm install`.
- **Cursor** (IDE) do modułów praktycznych.

## Uruchomienie

```bash
npm install
npm run dev
```

Aplikacja: `http://localhost:3000`

Pozostałe skrypty:

```bash
npm run build
npm run lint
npm run test
```

## Struktura (skrót)

| Ścieżka | Rola |
|--------|------|
| `pages/` | Routing Pages Router (`/`, `/[id]`) |
| `pages/` | Routing Pages Router (`/`, `/cart`, `/checkout`, `/[id]`) |
| `pages/api/` | HTTP API (`/api/products`, `/api/checkout`, `/api/training-search`) |
| `lib/` | Dostęp do SQLite i logika domenowa (miejscami „pachnąca”) |
| `components/` | UI z celowymi code smells (duplikacja fetch, prop drilling) |
| `data/` | Lokalna baza SQLite (gitignored; tworzona przy pierwszym API call) |
| `docs/` | Architektura, migracja, materiały trenera, ćwiczenia |

Diagram zależności (uproszczony):

```mermaid
flowchart TD
  pagesIndex["pages/index.tsx"]
  pagesId["pages/[id].tsx"]
  pagesCart["pages/cart.tsx"]
  pagesCheckout["pages/checkout.tsx"]
  apiProducts["pages/api/products.ts"]
  apiProduct["pages/api/products/[id].ts"]
  apiCheckout["pages/api/checkout.ts"]
  apiSearch[pages/api/training-search.ts]
  libProducts[lib/products.ts]
  db[lib/db.ts]

  pagesIndex --> apiProducts
  pagesCart --> apiProducts
  pagesCheckout --> apiCheckout
  pagesId --> apiProduct
  apiProducts --> libProducts
  apiProduct --> libProducts
  apiSearch --> db
  libProducts --> db
```

## Dla asystenta AI (LLM-ready)

Cel tej sekcji: dać modelowi **krótki kontekst domenowy** bez zapychania okna pełnym kodem.

- **Domena**: mini e-commerce: katalog produktów → koszyk → fake checkout.
- **Źródło prawdy**: SQLite (`lib/db.ts` inicjuje schemat i seed).
- **API**:
  - `GET /api/products` — lista produktów.
  - `GET /api/products/:id` — szczegóły produktu.
  - `POST /api/checkout` — fake checkout (tworzy rekord zamówienia).
  - `GET /api/training-search?q=` — **tylko do ćwiczeń** (SQLi); nie rozszerzaj go produkcyjnie.
- **Legacy celowe**: `pages/index.tsx`/`pages/cart.tsx` powtarzają `fetch('/api/products')`; `lib/utils2.ts` duplikuje sortowanie z `lib/products.ts`; `AppShell` przepycha `cartCount` przez propsy (prop drilling).
- **Czego nie robić bez świadomej decyzji**: migracja do `app/` w połowie innego zadania feature; usuwanie `TRAINING:` bez zastąpienia bezpiecznym wzorcem.

Uzupełnij tę listę podczas modułu 2 (5–10 bulletów specyficznych dla Twojego zespołu).

## Dokumentacja dodatkowa

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — granice modułów i przepływ danych
- [`docs/MIGRATION.md`](docs/MIGRATION.md) — migracja do App Router (checklista)
- [`docs/TRAINER_GUIDE.md`](docs/TRAINER_GUIDE.md) — **dla prowadzących**
- [`docs/exercises/`](docs/exercises/) — ćwiczenia krok po kroku

## Licencja

Repozytorium szkoleniowe — użyj zgodnie z polityką Twojej organizacji.
