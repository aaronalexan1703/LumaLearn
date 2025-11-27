import { type User, type InsertUser, type QuizResult, type InsertQuizResult } from "@shared/schema";
import { randomUUID } from "crypto";

// Storage interface - structured for future Supabase integration
// When migrating to Supabase, replace MemStorage with a class that uses Supabase client

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Quiz result operations
  getQuizResult(id: string): Promise<QuizResult | undefined>;
  getQuizResultsByUserId(userId: string): Promise<QuizResult[]>;
  createQuizResult(result: InsertQuizResult): Promise<QuizResult>;
  updateQuizResult(id: string, updates: Partial<InsertQuizResult>): Promise<QuizResult | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quizResults: Map<string, QuizResult>;

  constructor() {
    this.users = new Map();
    this.quizResults = new Map();
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  // Quiz result operations
  async getQuizResult(id: string): Promise<QuizResult | undefined> {
    return this.quizResults.get(id);
  }

  async getQuizResultsByUserId(userId: string): Promise<QuizResult[]> {
    return Array.from(this.quizResults.values()).filter(
      (result) => result.userId === userId,
    );
  }

  async createQuizResult(insertResult: InsertQuizResult): Promise<QuizResult> {
    const id = randomUUID();
    const result: QuizResult = {
      id,
      userId: insertResult.userId ?? null,
      answers: insertResult.answers,
      score: insertResult.score,
      moodBefore: insertResult.moodBefore,
      moodAfter: insertResult.moodAfter ?? null,
      comparison: insertResult.comparison ?? null,
      createdAt: new Date(),
    };
    this.quizResults.set(id, result);
    return result;
  }

  async updateQuizResult(id: string, updates: Partial<InsertQuizResult>): Promise<QuizResult | undefined> {
    const existing = this.quizResults.get(id);
    if (!existing) return undefined;
    
    const updated: QuizResult = {
      ...existing,
      ...updates,
    };
    this.quizResults.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
