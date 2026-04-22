# Ćwiczenie A — Dobór modelu do zadania (Model-to-Task Mapping)

## Cel edukacyjny

Powiązanie z **Modułem 1**: świadomy wybór modelu w Cursorze dla tego samego zadania i obserwacja różnic w jakości / zwięzłości.

## Materiały

- Repo: [`README.md`](../../README.md)
- Pliki referencyjne: `lib/`, `pages/api/`

## Kroki dla uczestnika

1. Otwórz Cursor Chat w tym repozytorium.
2. Ustaw **to samo zadanie** dla dwóch lub trzech profili modeli (np. szybki vs „mocniejszy” — zgodnie z dostępem w Twojej organizacji).
3. Zadanie (skopiuj dosłownie):  
   „Wypisz zależności między `lib/db.ts`, `lib/products.ts` a `pages/api/products.ts`. Podaj kolejność wywołań przy `GET /api/products`.”
4. Dla każdej odpowiedzi zapisz: **długość**, **czy są odwołania do konkretnych plików**, **czy pojawiły się domysły**.
5. (Opcja) Powtórz z pytaniem dodatkowym: „Który plik najpierw refaktoryzowałbyś i dlaczego?” — porównaj style odpowiedzi.

## Oczekiwany efekt

- Krótka notatka (5–10 zdań): który model był najlepszy do **mapowania architektury** i dlaczego.

## Pułapki

- Model może zmyślić nieistniejące pliki — **weryfikacja** przez eksplorator lub `@Codebase`.
- Nie zmieniaj kodu w tym ćwiczeniu; to ćwiczenie porównawcze.

## Wariant skrócony (10 min)

- Jedna odpowiedź z jednego modelu + jedna weryfikacja ręczna w `pages/api/products.ts`.
