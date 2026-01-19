"use server";

import { db } from "@/db";
import { questions, content, options } from "@/db/schema";
import { eq } from "drizzle-orm";

export type QuestionWithDetails = {
  id: number;
  slug: string;
  category: string;
  difficulty: number;
  text: string;
  codeBlock: string | null;
  options: {
    id: number;
    label: string;
    isCorrect: boolean;
  }[];
};

export async function getRandomQuestions(
  count: number = 10
): Promise<QuestionWithDetails[]> {
  // Fetch all questions with their content and options
  const allQuestions = await db.query.questions.findMany({
    with: {
      content: true,
      options: true,
    },
  });

  // Shuffle and take the requested count
  const shuffled = allQuestions.sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);

  // Transform to the expected format
  return selected.map((q) => ({
    id: q.id,
    slug: q.slug,
    category: q.category,
    difficulty: q.difficulty,
    text: q.content?.text || "",
    codeBlock: q.content?.codeBlock || null,
    options: q.options.map((opt) => ({
      id: opt.id,
      label: opt.label,
      isCorrect: opt.isCorrect,
    })),
  }));
}

export async function getAllQuestions(): Promise<QuestionWithDetails[]> {
  const allQuestions = await db.query.questions.findMany({
    with: {
      content: true,
      options: true,
    },
  });

  return allQuestions.map((q) => ({
    id: q.id,
    slug: q.slug,
    category: q.category,
    difficulty: q.difficulty,
    text: q.content?.text || "",
    codeBlock: q.content?.codeBlock || null,
    options: q.options.map((opt) => ({
      id: opt.id,
      label: opt.label,
      isCorrect: opt.isCorrect,
    })),
  }));
}
