# Copilot Instructions

## Response & Code Style

- Be concise. Skip greetings, filler, summaries, and unrequested explanations.
- Default to the simplest, shortest, and most optimal solution for the exact task.
- Avoid over-engineering: no premature abstractions, custom hooks, wrapper components, or extra error boundaries unless requested.
- Modify only what is asked. Do not refactor unrelated code or change formatting outside the target area.
- Show only the relevant code changes or minimal diff.

## Stack & Conventions

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (strict).
- **Server-first:** Default to React Server Components. Add `'use client'` only when hooks, browser APIs, Carbon interactive states, or Framer Motion require it.
- **UI & Styling:** Use `@carbon/react` components and Tailwind CSS v4 utility classes. Do not create custom CSS files or complex style objects when Tailwind or Carbon tokens handle it.
- **Animations:** Keep `framer-motion` usage lightweight (prefer simple `motion` props over complex orchestration unless requested).
- **Dependencies:** Use existing packages (`next`, `@carbon/react`, `framer-motion`, `openai`, Web APIs). Do not suggest installing new libraries.
- **TypeScript:** Prefer clean inline types or simple `type`/`interface` definitions; avoid complex generic gymnastics for small tasks.
