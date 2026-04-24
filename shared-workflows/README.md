# Shared Workflows (Tool-Agnostic)

This folder contains AI workflow specifications that are intentionally independent from any single tool.

Use these files as the single source of truth for team workflows, regardless of whether someone works in Cursor, Codex, or another assistant environment.

## Current Workflows

- `codebase-behavior-review.md`: Detailed workflow for answering questions about code behavior, architecture mapping, and tests.

## Integration Principle

- Keep the workflow logic here.
- Keep tool-specific wrappers thin (for example, Cursor `SKILL.md` files or Codex instruction files) and point them to files in this directory.
