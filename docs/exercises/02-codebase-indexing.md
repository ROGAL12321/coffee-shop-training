# Ćwiczenie B — Indeks i `@Codebase`

## Cel edukacyjny

Powiązanie z **Modułem 1**: świadome użycie indeksu kodu vs czysty prompt bez kontekstu repozytorium.

## Materiały

- Cursor Chat
- Pliki: `pages/index.tsx`, `pages/cart.tsx`, `pages/api/products.ts`

## Kroki dla uczestnika

1. Otwórz nowy wątek czatu.
2. Zapytaj **bez** `@Codebase`: „Gdzie w kodzie jest duplikacja pobierania listy produktów?”
3. Otwórz nowy wątek (żeby uniknąć kontaminacji kontekstem).
4. Zapytaj **z** `@Codebase`: to samo pytanie.
5. Porównaj odpowiedzi: czy wskazały powtarzany `fetch('/api/products')` w `pages/index.tsx` i `pages/cart.tsx`?

## Oczekiwany efekt

- Jedno zdanie: kiedy `@Codebase` jest obowiązkowy w Twojej pracy.

## Pułapki

- Jeśli model wskaże zły plik, poproś o cytat ścieżki i zweryfikuj w edytorze.

## Wariant skrócony

- Tylko krok 4 z `@Codebase` + ręczne otwarcie `pages/index.tsx`.
