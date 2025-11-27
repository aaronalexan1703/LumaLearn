import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// User table for authentication (structured for future Supabase integration)
export const users = pgTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  name: true,
  email: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Quiz results table (structured for future Supabase integration)
export const quizResults = pgTable("quiz_results", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: varchar("user_id", { length: 36 }).references(() => users.id),
  answers: text("answers").notNull(), // JSON string of answers
  score: integer("score").notNull(),
  moodBefore: integer("mood_before").notNull(),
  moodAfter: integer("mood_after"),
  comparison: text("comparison"), // "better" or "same"
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertQuizResultSchema = createInsertSchema(quizResults).pick({
  userId: true,
  answers: true,
  score: true,
  moodBefore: true,
  moodAfter: true,
  comparison: true,
});

export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type QuizResult = typeof quizResults.$inferSelect;

// Frontend-only types for quiz state management
export interface QuizAnswer {
  questionIndex: number;
  answerIndex: number;
  value: number; // 1-5 score
}

export interface AppState {
  currentStep: number;
  user: { name: string; email: string } | null;
  quizAnswers: QuizAnswer[];
  moodBefore: number | null; // 1-5
  moodAfter: number | null; // 1-5
  comparison: "better" | "same" | null;
  eqScore: number | null; // 0-100
  audioListened: boolean;
}

// Mood options with labels (no emojis per design guidelines)
export const moodOptions = [
  { value: 1, label: "Very low" },
  { value: 2, label: "Low" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Good" },
  { value: 5, label: "Very good" },
];

// Quiz questions with answers ordered from least to most emotionally skilled
export const quizQuestions = [
  {
    question: "When you feel overwhelmed, what do you usually do?",
    answers: [
      { text: "React impulsively", value: 1 },
      { text: "Avoid the situation", value: 2 },
      { text: "Shut down emotionally", value: 3 },
      { text: "Pause to breathe and think", value: 4 },
      { text: "Ask for support if you need it", value: 5 },
    ],
  },
  {
    question: "When someone gives you negative feedback, what is your first inner reaction?",
    answers: [
      { text: "I feel attacked and want to defend myself", value: 1 },
      { text: "I replay it in my head and feel worse and worse", value: 2 },
      { text: "I ignore it and pretend it doesn't matter", value: 3 },
      { text: "I ask questions to understand their point", value: 4 },
      { text: "I look for what I can learn and improve", value: 5 },
    ],
  },
  {
    question: "A close friend cancels plans last minute. What do you assume?",
    answers: [
      { text: "They do not really care about me", value: 1 },
      { text: "They are careless and disrespectful", value: 2 },
      { text: "Something must have come up, but I still feel annoyed", value: 3 },
      { text: "I wonder what might be happening for them", value: 4 },
      { text: "I check in and ask if they are okay", value: 5 },
    ],
  },
  {
    question: "You notice a strong emotion rising during the day. What do you usually do?",
    answers: [
      { text: "I push it down and keep going", value: 1 },
      { text: "I distract myself with my phone or work", value: 2 },
      { text: "I complain to someone without thinking about solutions", value: 3 },
      { text: "I name the emotion and try to understand where it comes from", value: 4 },
      { text: "I name it, reflect on it, and choose a healthy response", value: 5 },
    ],
  },
  {
    question: "In a conflict, how often do you try to see the other person's point of view?",
    answers: [
      { text: "Almost never", value: 1 },
      { text: "Sometimes, but only after the conflict is over", value: 2 },
      { text: "Only if the other person insists", value: 3 },
      { text: "Often, even when I am upset", value: 4 },
      { text: "Almost always, it is my first instinct", value: 5 },
    ],
  },
  {
    question: "How do you usually repair things after you hurt someone's feelings?",
    answers: [
      { text: "I wait and hope they get over it", value: 1 },
      { text: "I justify why I did what I did", value: 2 },
      { text: "I give a quick 'sorry' just to move on", value: 3 },
      { text: "I apologize and ask how they felt", value: 4 },
      { text: "I apologize, take responsibility, and ask how I can do better", value: 5 },
    ],
  },
  {
    question: "How aware are you of your emotional patterns across a typical week?",
    answers: [
      { text: "I rarely notice them", value: 1 },
      { text: "I notice only when emotions are very strong", value: 2 },
      { text: "I notice patterns sometimes but do not track them", value: 3 },
      { text: "I regularly reflect on how I felt in different situations", value: 4 },
      { text: "I actively track or journal my emotions and triggers", value: 5 },
    ],
  },
];
