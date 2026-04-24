# Codebase Behavior Review Workflow

## Purpose

Provide very detailed answers about how code behaves in this repository, with explicit attention to architecture and tests.

## When To Use

Use this workflow when a user asks how code works, for example:
- how a function behaves,
- what an endpoint does,
- how data flows across modules,
- why a fragment behaves in a specific way.

## Source of Truth

- Use only `docs/ARCHITECTURE.md` as the architecture source.

## Global Rules

1. Respond in the same language as the user's question.
2. Keep detail level high and explain end-to-end behavior.
3. If the question is about a specific function/file, include concrete code and test file references.
4. If the question is general, file references are optional.

## Required Workflow

1. Identify whether the question is specific (function/file) or general (flow-level).
2. Read `docs/ARCHITECTURE.md` and map behavior to:
   - HTTP,
   - domain/persistence,
   - UI.
3. Reconstruct the actual execution flow from input to outcome.
4. Analyze tests relevant to the area:
   - what is covered,
   - what is not covered.
5. If test results are available, interpret pass/fail impact and residual risk.
6. Propose additional tests:
   - edge cases,
   - regression cases,
   - negative/input validation cases.
7. Produce the final answer using the response template below.

## Response Template

1. **How It Works (End-to-End)**  
   Detailed, step-by-step flow.

2. **Architecture Mapping**  
   Explain how behavior maps to layers from `docs/ARCHITECTURE.md`.

3. **Test Analysis**  
   - What is currently covered.  
   - What is missing.

4. **Tests Worth Adding**  
   Concrete recommendations with short rationale.

5. **Test Result Interpretation**  
   What pass/fail means for confidence in behavior and what risk remains.

6. **(Conditional) Code and Test References**  
   Include only for specific function/file questions.

## Quality Gates

- Architecture statements are consistent with `docs/ARCHITECTURE.md`.
- The answer is detailed and explains the runtime flow.
- The answer includes:
  - "Tests Worth Adding",
  - "Test Result Interpretation".
- No guessing: explicitly state unknowns.
- Specific function/file questions include specific references.
