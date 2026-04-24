# Architektura — Demo Coffee Shop (wersja legacy)

## Kontekst biznesowy (uproszczony)

Aplikacja to mini e-commerce: katalog produktów, koszyk i fake checkout. Na potrzeby szkolenia dane są trzymane lokalnie w SQLite.

## Granice modułów


| Warstwa                   | Odpowiedzialność                    | Główne pliki                   |
| ------------------------- | ----------------------------------- | ------------------------------ |
| **HTTP**                  | Mapowanie request/response, statusy | `pages/api/**/*.ts`            |
| **Domena / persystencja** | Produkty, sortowanie (z `FIXME`)    | `lib/products.ts`, `lib/db.ts` |
| **UI**                    | Formularze, lista, podgląd HTML     | `components/`*, `pages/*.tsx`  |


## Przepływ danych (typowy)

1. Przeglądarka wywołuje `fetch('/api/products')` z `pages/index.tsx` i `pages/cart.tsx`.
2. `pages/api/products.ts` woła `listProducts()` (+ `sortProductListForDisplay()`).
3. `lib/db.ts` utrzymuje połączenie singleton i tworzy plik `data/shop.db` przy pierwszym użyciu.

## Celowe problemy (do refaktoryzacji)

- **Duplikacja sortowania**: `sortProductListForDisplay` vs `roughPriceOrder` (`lib/utils2.ts`).
- **Duplikacja sieci**: powtarzany `fetch` do `/api/products` w kilku stronach.
- **Mieszanie warstw**: logika UI i pobieranie danych w jednym komponencie.
- **Bezpieczeństwo**: `TRAINING:` w `pages/api/training-search.ts` i `components/TaskDescriptionHtml.tsx`.

## Docelowy kierunek (po migracji)

- Router: `app/` z podziałem Server/Client Components.
- Walidacja: np. Zod na granicy HTTP.
- Persystencja: nadal SQLite na potrzeby lokalne, lub wyabstrahowany repository.