# Klucz odpowiedzi — tylko dla trenera

**Nie** umieszczaj tego pliku w publicznym forku uczestników, jeśli chcesz utrzymać ćwiczenia jako powtarzalne.

## Lokalizacje `TRAINING:`

### SQL injection

- **Plik**: `[pages/api/training-search.ts](../pages/api/training-search.ts)`
- **Problem**: parametr `q` wklejany do SQL przez konkatenację.
- **Kierunek naprawy**: `prepare` z parametrami (`?`) lub inna parametryzacja; whitelista dozwolonych znaków; test z próbą `' OR '1'='1`.
- **Uwaga**: endpoint można **usunąć** po szkoleniu albo zastąpić bezpiecznym wyszukiwaniem w `lib/products.ts`.

### XSS (HTML z opisu)

- **Plik**: `[components/TaskDescriptionHtml.tsx](../components/TaskDescriptionHtml.tsx)`
- **Użycie**: `[pages/[id].tsx](../pages/[id].tsx)` renderuje `description_html` przez `dangerouslySetInnerHTML`.
- **Kierunek naprawy**: sanitizacja (np. DOMPurify po stronie klienta), albo wyłączenie HTML i użycie Markdown z bezpiecznym rendererem; dla treści zaufanych — wyraźna polityka.

## `FIXME` (sortowanie)

- **Plik**: `[lib/products.ts](../lib/products.ts)` — `sortProductListForDisplay` + komentarz FIXME.
- **Duplikacja**: `[lib/utils2.ts](../lib/utils2.ts)` — `roughPriceOrder`.

## Prop drilling / duplikacja fetch

- **Prop drilling**: `AppShell` dostaje `cartCount` i `userName` przez propsy (celowo).
- **Duplikacja fetch**: `pages/index.tsx` i `pages/cart.tsx` robią niezależny `fetch('/api/products')`.

## Przykładowe prompty (skrót)

- **Codebase**: „Jak dane płyną z SQLite do listy produktów i koszyka? Wypisz pliki w kolejności wywołań.”
- **Plan**: „Najpierw zaplanuj migrację `pages/index.tsx` do `app/page.tsx` bez zmiany URL — potem dopiero kod.”
- **Review**: „W trybie Chain-of-Thought: wypisz 3 ryzyka tej zmiany i 3 testy, które byś dopisał.”