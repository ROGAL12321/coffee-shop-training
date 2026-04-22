# Ćwiczenie J — Testy do kodu legacy (`FIXME`)

## Cel edukacyjny

Powiązanie z **Modułem 4**: generowanie testów pod niejasną logikę i `FIXME`.

## Materiały

- [`lib/products.ts`](../../lib/products.ts) — `sortProductListForDisplay` + komentarz `FIXME`
- Jest: [`lib/helpers.test.ts`](../../lib/helpers.test.ts) jako wzór stylu

## Kroki dla uczestnika

1. Przeczytaj `sortProductListForDisplay` i komentarz `FIXME`.
2. Dodaj plik testowy `lib/products.test.ts` z testami, które **zamrażają obecne zachowanie** sortowania (np. po `price_cents`).
3. Uruchom `npm run test`.
4. Jeśli testy ujawnią niejednoznaczność — opisz ją w komentarzu w teście (co jest „prawem”, dopóki product nie zdecyduje).

## Oczekiwany efekt

- Nowy plik testów + zielony `npm run test`.

## Pułapki

- Nie „naprawiaj” sortowania w kodzie produkcyjnym w tym ćwiczeniu — chodzi o **zabezpieczenie regresji**.

## Wariant skrócony

- Jeden test case zamiast pełnej macierzy.
