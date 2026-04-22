# Ćwiczenie G — Pętla jakości (lint / test / poprawka z AI)

## Cel edukacyjny

Powiązanie z **Modułem 3**: świadomy cykl „zmiana → narzędzia → poprawka”.

## Materiały

- `npm run lint`, `npm run test`
- Dowolny mały plik (np. `lib/helpers.ts`)

## Kroki dla uczestnika

1. Wprowadź **minimalną** zmianę powodującą błąd TypeScript lub ESLint (np. nieużywana zmienna w `lib/helpers.ts`).
2. Uruchom `npm run lint` i zapisz output.
3. Użyj AI, aby naprawić błąd **bez** usuwania całej funkcji (chirurgicznie).
4. Uruchom `npm run lint` ponownie — powinno być czysto.
5. Powtórz z **testem**: tymczasowo zepsuj asercję w `lib/helpers.test.ts`, uruchom `npm run test`, napraw z AI.

## Oczekiwany efekt

- Zielone `lint` i `test` po jednej pętli naprawy.

## Pułapki

- Nie „naprawiaj” przez `eslint-disable` bez uzasadnienia — to obchodzi cel ćwiczenia.

## Wariant skrócony

- Tylko kroki 1–3 (lint bez testów).
