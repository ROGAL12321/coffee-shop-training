# Ćwiczenie L — Sekrety i prywatność

## Cel edukacyjny

Powiązanie z **Modułem 5**: higiena sekretów i świadome korzystanie z modeli.

## Materiały

- [`.env.example`](../../.env.example), [`.gitignore`](../../.gitignore)
- `git grep` lub wyszukiwanie w Cursorze

## Kroki dla uczestnika

1. Przeczytaj [`.env.example`](../../.env.example) — zwróć uwagę na placeholder `YOUR_KEY_HERE`.
2. Upewnij się, że plik `.env` **nie** jest w repozytorium (jest w [`.gitignore`](../../.gitignore)).
3. Wykonaj wyszukiwanie fraz: `KEY`, `SECRET`, `TOKEN` w całym repo (Cursor search lub `git grep -n "SECRET" || true`).
4. Zapisz **3 zasady** dla siebie: co wolno wklejać do modelu, co nigdy, co anonimizować.
5. (Opcja) Dodaj do [`README.md`](../../README.md) jedną linijkę „Policy promptów” dla zespołu.

## Oczekiwany efekt

- Lista 3 zasad + brak przypadkowych sekretów w kodzie (potwierdzone wyszukiwaniem).

## Pułapki

- Jeśli uczestnik ma lokalny `.env` z prawdziwym kluczem — **nie** commituj; usuń z historii poza zakresem ćwiczenia (skieruj do admina repo).

## Wariant skrócony

- Kroki 1–4 bez edycji README.
