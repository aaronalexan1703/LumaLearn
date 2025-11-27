import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertQuizResultSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // ===========================================
  // LumaLearn API Routes
  // ===========================================
  // These routes are structured for future Supabase integration
  // Currently using in-memory storage for MVP

  // ---- User Routes ----

  // Simulate user signup (no real auth in MVP)
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }
      
      const user = await storage.createUser(validatedData);
      
      // Return user without password
      const { password, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to create user" });
    }
  });

  // Simulate user signin (no real auth in MVP)
  app.post("/api/auth/signin", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ error: "Email and password required" });
      }
      
      const user = await storage.getUserByEmail(email);
      if (!user || user.password !== password) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Return user without password
      const { password: _, ...safeUser } = user;
      res.json(safeUser);
    } catch (error) {
      res.status(500).json({ error: "Failed to sign in" });
    }
  });

  // ---- Quiz Result Routes ----

  // Save quiz result
  app.post("/api/quiz-results", async (req, res) => {
    try {
      const validatedData = insertQuizResultSchema.parse(req.body);
      const result = await storage.createQuizResult(validatedData);
      res.json(result);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Failed to save quiz result" });
    }
  });

  // Get quiz result by ID
  app.get("/api/quiz-results/:id", async (req, res) => {
    try {
      const result = await storage.getQuizResult(req.params.id);
      if (!result) {
        return res.status(404).json({ error: "Quiz result not found" });
      }
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to get quiz result" });
    }
  });

  // Get quiz results for a user
  app.get("/api/users/:userId/quiz-results", async (req, res) => {
    try {
      const results = await storage.getQuizResultsByUserId(req.params.userId);
      res.json(results);
    } catch (error) {
      res.status(500).json({ error: "Failed to get quiz results" });
    }
  });

  // Update quiz result (for adding post-listening mood)
  app.patch("/api/quiz-results/:id", async (req, res) => {
    try {
      const updates = req.body;
      const result = await storage.updateQuizResult(req.params.id, updates);
      if (!result) {
        return res.status(404).json({ error: "Quiz result not found" });
      }
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: "Failed to update quiz result" });
    }
  });

  return httpServer;
}
