import { pgTable, serial, text, integer, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Questions table - metadata for each question
export const questions = pgTable("questions", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  category: text("category").notNull(), // e.g., 'Ternary', 'Arrow Functions', 'Async/Await', 'Optional Chaining'
  difficulty: integer("difficulty").notNull().default(1), // 1-3 scale
});

// Content table - the actual question content
export const content = pgTable("content", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id")
    .notNull()
    .references(() => questions.id, { onDelete: "cascade" }),
  text: text("text").notNull(), // The question text
  codeBlock: text("code_block"), // Optional code snippet
});

// Options table - multiple choice answers
export const options = pgTable("options", {
  id: serial("id").primaryKey(),
  questionId: integer("question_id")
    .notNull()
    .references(() => questions.id, { onDelete: "cascade" }),
  label: text("label").notNull(), // The answer option text
  isCorrect: boolean("is_correct").notNull().default(false),
});

// Relations
export const questionsRelations = relations(questions, ({ one, many }) => ({
  content: one(content, {
    fields: [questions.id],
    references: [content.questionId],
  }),
  options: many(options),
}));

export const contentRelations = relations(content, ({ one }) => ({
  question: one(questions, {
    fields: [content.questionId],
    references: [questions.id],
  }),
}));

export const optionsRelations = relations(options, ({ one }) => ({
  question: one(questions, {
    fields: [options.questionId],
    references: [questions.id],
  }),
}));

// Types for use in the application
export type Question = typeof questions.$inferSelect;
export type NewQuestion = typeof questions.$inferInsert;
export type Content = typeof content.$inferSelect;
export type NewContent = typeof content.$inferInsert;
export type Option = typeof options.$inferSelect;
export type NewOption = typeof options.$inferInsert;
