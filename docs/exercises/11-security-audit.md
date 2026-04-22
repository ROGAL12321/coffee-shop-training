# Ćwiczenie K — Audyt podatności `TRAINING:` (SQLi / XSS)

## Cel edukacyjny

Powiązanie z **Modułem 5**: rozpoznanie wektora ataku i świadoma naprawa **poza produkcją**.

## Materiały

- [`pages/api/training-search.ts`](../../pages/api/training-search.ts)
- [`components/TaskDescriptionHtml.tsx`](../../components/TaskDescriptionHtml.tsx)
- Lokalnie: `npm run dev`

## Kroki dla uczestnika

1. Znajdź oba miejsca z komentarzem `TRAINING` / `TRAINING:`.
2. W notatce opisz **wektor ataku** dla SQLi (2–3 zdania) i dla XSS (2–3 zdania).
3. **Symulacja tylko lokalnie**:  
   - SQLi: wywołaj `GET /api/training-search?q=` z wartością, która demonstruje problem (ostrożnie — tylko lokalnie).  
   - XSS: dodaj produkt z opisem zawierającym tag `<img ... onerror=...>` w bazie lub seedzie (lokalnie) i obserwuj efekt na stronie szczegółów.
4. Zaimplementuj **minimalną naprawę** dla jednego z wektorów (parametryzacja SQL **albo** bezpieczniejsze renderowanie opisu).
5. Uruchom `npm run lint` i `npm run test`.

## Oczekiwany efekt

- Notatka z wektorami + kod z naprawą jednej klasy problemu + zielone narzędzia.

## Pułapki

- **Nie** nagrywaj demonstracji XSS z malware; użyj klasycznego przykładu szkoleniowego bez zewnętrznych URLi.

## Wariant skrócony

- Tylko punkt 2 (opis wektorów) bez zmian w kodzie.
