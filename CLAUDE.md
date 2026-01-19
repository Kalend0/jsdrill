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

## Commands
- `npm run dev` - Start development server
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed the database with questions
