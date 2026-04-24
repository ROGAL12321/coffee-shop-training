---
name: branch-and-commit
description: Tworzy lub wykorzystuje istniejacy branch, a nastepnie przygotowuje kilka logicznych commitow w formacie Conventional Commits po przejsciu npm run lint i npm test. Uzyj tylko po explicit komendzie uzytkownika, np. "stworz branch i commity" albo "wyslij zmiane na serwer".
---

# Branch And Commit Workflow

## Cel

Ten skill automatyzuje przygotowanie brancha i commitow w kontrolowany sposob:
- branch naming: `feat/<krotki-opis>`,
- kilka logicznych commitow,
- commit messages w stylu Conventional Commits,
- bramki jakosci: `npm run lint` i `npm test`,
- bez pusha.

## Trigger (tylko explicit)

Uruchamiaj ten skill tylko po jednoznacznej komendzie uzytkownika, np.:
- "stworz branch i commity",
- "zacommituj zmiany",
- "wyslij zmiane na serwer".

Nie uruchamiaj automatycznie po zakonczeniu implementacji.

## Wejscia

- aktualny stan `git status`,
- aktualny branch,
- diff zmian (staged + unstaged),
- konwencja commitow: Conventional Commits,
- komendy jakosci:
  - `npm run lint`
  - `npm test`

## Workflow (obowiazkowy)

1. Sprawdz, na jakim branchu jestes:
   - jesli jestes juz na branchu roboczym (nie `main`/`master`), uzyj go,
   - jesli jestes na `main`/`master`, utworz nowy branch `feat/<krotki-opis>` przez:
     - `.cursor/hooks/create-branch-safe.sh feat/<krotki-opis>`
   - nie tworz brancha przez `git switch -c` bezposrednio, zeby hook bezpieczenstwa mogl zablokowac wyciek PII/sekretow.
2. Przeanalizuj zmiany i podziel je na kilka logicznych grup commitowych.
3. Uruchom bramki jakosci przed commitowaniem:
   - `npm run lint`
   - `npm test`
4. Jesli bramki nie przechodza, zatrzymaj commitowanie i pokaz problem.
5. Dla kazdej logicznej grupy:
   - dodaj tylko relewantne pliki,
   - utworz commit zgodny z Conventional Commits,
   - message ma wyjasniac "dlaczego", nie tylko "co".
6. Po wszystkich commitach:
   - pokaz `git status`,
   - wypisz liste utworzonych commitow.
7. Nie wykonuj `git push` (chyba ze uzytkownik wyraznie zmieni te zasade).

## Twarda zasada: dane wrazliwe

Jesli na dowolnym etapie (status/diff/hook) zostana wykryte potencjalne dane wrazliwe (sekrety/PII):
- natychmiast przerwij workflow,
- nie modyfikuj plikow w celu "naprawy" lub "ukrycia" danych,
- nie usuwaj danych wrazliwych samodzielnie,
- nie ponawiaj tworzenia brancha, `git add`, `git commit` ani innych krokow prowadzących do commita,
- tylko poinformuj uzytkownika o blokadzie i czekaj na decyzje uzytkownika.

Ta zasada ma priorytet nad cala reszta workflow.

## Reguly commit message (Conventional Commits)

Uzywaj:
- `feat(scope): ...` dla nowych funkcji,
- `fix(scope): ...` dla napraw,
- `refactor(scope): ...` dla refaktoryzacji bez zmiany zachowania,
- `test(scope): ...` dla testow,
- `docs(scope): ...` dla dokumentacji,
- `chore(scope): ...` dla zmian pomocniczych.

Preferencje:
- krotki, konkretny subject,
- body 1-2 zdania o intencji zmiany.

## Bramki jakosci (exit criteria)

- `npm run lint` przechodzi,
- `npm test` przechodzi,
- commity sa logicznie podzielone,
- format Conventional Commits jest zachowany,
- brak pusha.

## Typowe bledy

- tworzenie jednego zbiorczego commita mimo rozlacznych zmian,
- commitowanie bez przejscia lint/test,
- push mimo reguly "bez pusha",
- tworzenie nowego brancha mimo bycia juz na branchu roboczym,
- zbyt ogolne message typu "update code",
- probowanie samodzielnego usuwania danych wrazliwych i ponawiania commita mimo blokady.
