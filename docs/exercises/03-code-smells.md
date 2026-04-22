# Ćwiczenie C — Code smells i jedna bezpieczna refaktoryzacja

## Cel edukacyjny

Powiązanie z **Modułem 1**: rozpoznanie antywzorców i wykonanie **małej**, kontrolowanej zmiany.

## Materiały

- `pages/index.tsx`, `pages/cart.tsx`, `lib/utils2.ts`, `lib/products.ts`
- `npm run lint`, `npm run test`

## Kroki dla uczestnika

1. Znajdź **5** „zapachów” (np. duplikacja sortowania między `lib/utils2.ts` a `lib/products.ts`, duplikacja `fetch('/api/products')`, prop drilling).
2. Wybierz **jeden** plik i **jedną** refaktoryzację, którą da się dokończyć w ~15 minut.
3. Wprowadź zmianę.
4. Uruchom `npm run lint` i `npm run test`.
5. Jeśli coś padnie — popraw z pomocą AI, ale **nie** rozgrzewaj całego projektu.

## Oczekiwany efekt

- Działające `lint` i `test` po małym commicie (lokalnie).

## Pułapki

- Unikaj „wielkiego refaktoru całego checkoutu/koszyka” — to obniża szansę domknięcia w czasie ćwiczenia.

## Wariant skrócony

- Tylko lista 5 zapachów w komentarzu w Issues / notatce — bez zmiany kodu.
