# Przewodnik trenera — warsztat Cursor + Next.js (legacy → modern)

Ten plik jest przeznaczony **wyłącznie dla prowadzących**. Uczestnikom daj `[README.md](../README.md)` oraz katalog `[docs/exercises/](exercises/)`.

## Checklist przed szkoleniem (24–48 h)

- Na czystym katalogu: `npm ci` lub `npm install`, potem `npm run dev`, `npm run build`, `npm run lint`, `npm run test`.
- Sprawdź wersję Node (LTS) zgodnie z polityką organizacji.
- Przetestuj projektor / udostępnianie ekranu z Cursorem (`@Codebase`, chat).
- Ustal politykę **prywatności**: przypomnij o niewklejaniu sekretów do modelu; opcjonalnie tryby Zero Retention w ustawieniach organizacji.
- Przeczytaj `[docs/TRAINER_ANSWERS.md](TRAINER_ANSWERS.md)` (klucz odpowiedzi) — **nie udostępniaj** publicznie uczestnikom, jeśli prowadzisz szkolenie komercyjne z powtarzalnym repo.

## Zasady pracy na sali

- **Małe kroki**: jedno ćwiczenie = jeden jasny efekt (diff do sprawdzenia w Git lub w UI).
- **Weryfikacja**: po każdej większej zmianie `npm run lint` i `npm run test` (pętla jakości).
- **Kontrola uczestnika**: AI proponuje — człowiek akceptuje; debrief „co poszło nie tak” jest obowiązkowy.

## Mapowanie agendy → ćwiczenia


| Blok czasu (agenda) | Ćwiczenia                                                                                                            | Sugerowany czas ćwiczeń |
| ------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| Moduł 1             | [A](exercises/01-model-to-task-mapping.md), [B](exercises/02-codebase-indexing.md), [C](exercises/03-code-smells.md) | 35–45 min razem         |
| Moduł 2             | [D](exercises/04-readme-ai-section.md), [E](exercises/05-cursor-rules.md)                                            | 25–35 min               |
| Moduł 3             | [F](exercises/06-planning-mode.md), [G](exercises/07-quality-loop.md), [H](exercises/08-skill-template.md)           | 40–55 min               |
| Moduł 4             | [I](exercises/09-feature-end-to-end.md), [J](exercises/10-legacy-tests.md)                                           | 45–60 min               |
| Moduł 5             | [K](exercises/11-security-audit.md), [L](exercises/12-secrets-privacy.md)                                            | 30–40 min               |


Dostosuj tempo: jeśli grupa jest szybka, dodaj dyskusję o trade-offach migracji (`docs/MIGRATION.md`).

## Scenariusz pojedynczego modułu (szablon)

1. **Teoria (10–15 min)**: jedna idea na slajdzie / tablicy (np. Model-to-Task Mapping).
2. **Demo trenera (5–8 min)**: pokazujesz na rzutniku **jeden** prompt i **jedną** małą zmianę w kodzie.
3. **Ćwiczenie (15–25 min)**: cisza + praca indywidualna według pliku z `docs/exercises/`.
4. **Debrief (8–12 min)**: 2–3 pytania: „Co model zmyślił?”, „Jak to zweryfikowałeś?”.

## Typowe problemy

- `**npm install` i native modules**: `better-sqlite3` buduje binaria — na rzadkich systemach może być potrzebny toolchain (Xcode CLI). Miej plan B: maszyna WSL2 lub repo zip z `node_modules` (ostatnia deska).
- **Port 3000 zajęty**: `npx next dev -p 3001`.
- **Cursor nie indeksuje**: sprawdź, czy folder projektu jest rootem workspace.

## Kryteria sukcesu dnia (przykładowe)

- Uczestnik potrafi wskazać **3 code smells** w `components/` i zaproponować **1** bezpieczną zmianę z testem lub regułą.
- Uczestnik potrafi opisać **wektor** dla ćwiczenia `TRAINING:` i wie, jak wygląda poprawka (bez wdrażania jej na produkcję z podatnością).