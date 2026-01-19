# JS Syntax Sprint Specification

This specification is designed for Claude Code (the terminal-based agent) to build a high-performance, high-repetition JavaScript syntax trainer. It prioritizes speed, zero-cost hosting on Vercel, and a developer-friendly local workflow.

## 1. Project Specs: "JS Syntax Sprint"

### Core Objective
A "flashcard-style" quiz app that drills users on specific JS syntax (ternaries, arrow functions, async/await, optional chaining).

*   **Success Metric:** User can answer 10 questions in under 60 seconds.
*   **Feedback:** Instant visual feedback (Green/Red) with an auto-advance timer.

### Technical Stack (2026 Standards)
*   **Framework:** Next.js 15+ (App Router, TypeScript).
*   **Database:** Vercel Postgres (Serverless).
*   **ORM:** Drizzle ORM (Lightweight, SQL-first).
*   **Styling:** Tailwind CSS (Mobile-first, high-contrast).
*   **Icons:** Lucide React.
*   **Deployment:** Vercel (Hobby Tier - $0).

### Data Schema

| Table | Columns | Purpose |
| :--- | :--- | :--- |
| **Questions** | `id` (Serial), `slug` (Text), `category` (Text), `difficulty` (Int) | Metadata for the question. |
| **Content** | `question_id` (FK), `text` (Text), `code_block` (Text) | The actual content to display. |
| **Options** | `id` (Serial), `question_id` (FK), `label` (Text), `is_correct` (Bool) | Multiple choices (usually 3–4). |

---

## 2. The Seeding Strategy

Since you want quantity, we won't write 100 questions by hand. We will use a "Seed Script" that Claude Code can run locally to fill your Vercel database.

**Instructions to generate the seed script:**
Tell Claude Code:
> "Create a standalone script `src/db/seed.ts` using `tsx`. The script should use a library like `faker` or just a hardcoded JSON array of 50 JavaScript syntax questions. Each question must have a category (e.g., 'Async', 'ES6', 'Operators') and exactly one correct answer among 4 options. Include code snippets for at least 50% of them. Use Drizzle to batch-insert these into Vercel Postgres."

---

## 3. The CLAUDE.md Configuration

Create this file in your root directory before starting. It acts as the "brain" for Claude Code, preventing it from making architectural mistakes.

### `CLAUDE.md` Content:
```markdown
# JS Syntax Sprint - Project Memory

## Tech Stack
- Next.js 15 (App Router)
- Drizzle ORM + Vercel Postgres
- Tailwind CSS

## Architecture Decisions
- Use **Server Actions** for all database writes and reads.
- **No Auth:** App is anonymous for v1.
- **Snappy UI:** Use 'use client' for the quiz runner to ensure 0ms lag between clicks and feedback.
- **Code Highlighting:** Use `react-syntax-highlighter` (prism).

## Development Workflow
- DB Schema: `src/db/schema.ts`
- Seed Script: `src/db/seed.ts`
- Quiz Logic: `src/components/QuizRunner.tsx`
```

---

## 4. The "Starting Prompt" for Claude Code

Once you have initialized your Next.js app and installed Claude Code, run the following command in your terminal. This is a "Master Prompt" that sets the entire foundation.

**Copy and Paste this into Claude Code:**

> "I want to build a JS Syntax Quiz app locally. Please follow these steps:
> 1. **Setup Database:** Define a Drizzle schema in `src/db/schema.ts` for questions and options as discussed in our spec.
> 2. **Seed Data:** Create a `src/db/seed.ts` file containing 20 high-quality JS syntax questions (ternaries, arrow functions, async) and a command to run it.
> 3. **Core UI:** Create a single-page quiz interface in Tailwind. It must show a code snippet, 4 buttons, and a 'Streak' counter.
> 4. **Logic:** When an option is clicked:
>    - If correct: Flash green and move to the next question automatically after 400ms.
>    - If wrong: Flash red, show the correct answer, and wait for a 'Next' click.
> 
> Use Vercel Postgres environment variables. Do not add a login system yet. Make it feel like a high-speed game."
