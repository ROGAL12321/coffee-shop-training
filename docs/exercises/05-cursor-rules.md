# Ćwiczenie E — Reguły projektu (`.cursorrules` / `.cursor/rules`)

## Cel edukacyjny

Powiązanie z **Modułem 2**: wymuszanie standardów przez kontekst projektowy.

## Materiały

- [`.cursorrules`](../../.cursorrules)
- [`.cursor/rules/training.mdc`](../../.cursor/rules/training.mdc)

## Kroki dla uczestnika

1. Przeczytaj obecne reguły w [`.cursorrules`](../../.cursorrules).
2. Dodaj regułę: **„Każdy nowy endpoint w `pages/api/` musi walidować wejście (nawet prostym kodem) przed dostępem do DB.”**
3. Otwórz Chat i poproś o propozycję **nowego** endpointu (np. `GET /api/products/search`) — sprawdź, czy model **sam** zaproponował walidację (bez przypomnienia).
4. Jeśli nie — doprecyzuj prompt i zanotuj różnicę.

## Oczekiwany efekt

- Zaktualizowane reguły w repozytorium + krótka notatka (3–5 zdań) o tym, czy reguła zadziałała od pierwszego promptu.

## Pułapki

- Modele mogą ignorować reguły przy bardzo ogólnym prompcie — ćwiczenie ma pokazać **konieczność** precyzyjnych poleceń.

## Wariant skrócony

- Tylko dodanie reguły bez implementacji endpointu.
