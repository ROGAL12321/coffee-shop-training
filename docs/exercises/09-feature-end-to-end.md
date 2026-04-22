# Ćwiczenie I — Feature end-to-end + AI code review

## Cel edukacyjny

Powiązanie z **Modułem 4**: specyfikacja → implementacja → weryfikacja przez AI (Chain-of-Thought).

## Materiały

- `pages/index.tsx`, `pages/cart.tsx`, `pages/api/products.ts`
- `npm run lint`, `npm run test`

## User story (do implementacji)

Jako użytkownik chcę widzieć na stronie głównej **licznik produktów** i **licznik koszyka** w jednym miejscu, bez wprowadzania nowego API, aby ćwiczyć pracę z istniejącym kodem i propsami.

## Kroki dla uczestnika

1. Napisz **krótką specyfikację** (5–8 punktów): UI, edge cases (pusta lista), definicja „per status”.
2. Zaimplementuj zmianę w `pages/index.tsx` (np. ulepsz linię statystyk lub przenieś ją do komponentu).
3. Uruchom `npm run lint` i `npm run test`.
4. Wykonaj **self-review** promptem:  
   „Chain-of-Thought: wypisz 3 ryzyka regresji tej zmiany i 3 testy, które byś dopisał.”
5. (Opcja) Dopisz jeden test w `lib/` lub komponencie, jeśli zdążysz.

## Oczekiwany efekt

- Działający UI + odpowiedź self-review w notatce lub wątku czatu.

## Pułapki

- Nie zmieniaj kontraktu API, jeśli nie musisz — cel to redukcja zbędnej pracy sieciowej po stronie UI.

## Wariant skrócony

- Tylko specyfikacja + plan implementacji bez kodu.
