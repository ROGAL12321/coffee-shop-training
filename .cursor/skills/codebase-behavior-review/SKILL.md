---
name: codebase-behavior-review
description: Answers questions about how code behaves in this repository, analyzes runtime flow and architectural alignment based on docs/ARCHITECTURE.md, and evaluates tests. Use when the user asks how code, an endpoint, a function, or a data flow works.
---

# Codebase Behavior Review

## Goal

This Cursor skill is a thin wrapper around the shared, tool-agnostic workflow:
- `shared-workflows/codebase-behavior-review.md`

Follow that file as the primary instruction set.

## Cursor-Specific Notes

1. Apply this skill when the user asks how code behaves.
2. Keep answers very detailed.
3. Use `docs/ARCHITECTURE.md` as the architecture source.
4. Mirror the language of the user's question.
5. For specific function/file questions, include concrete code and test file references.

## Shared Workflow Reference

Read and follow:
- `shared-workflows/codebase-behavior-review.md`
