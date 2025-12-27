
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { setupAuth } from "./auth";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  setupAuth(app);

  app.get(api.courses.list.path, async (req, res) => {
    const category = req.query.category as string | undefined;
    const courses = await storage.getCourses(category);
    res.json(courses);
  });

  app.get(api.courses.get.path, async (req, res) => {
    const course = await storage.getCourse(Number(req.params.id));
    if (!course) return res.status(404).json({ message: "Course not found" });
    res.json(course);
  });

  app.post(api.courses.enroll.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    
    const courseId = Number(req.params.id);
    const userId = (req.user as any).id;
    
    // Check if already enrolled
    const exists = await storage.checkEnrollment(userId, courseId);
    if (exists) return res.json({ success: true, message: "Already enrolled" });

    // Mock payment check would go here for paid courses
    
    await storage.createEnrollment(userId, courseId);
    res.json({ success: true });
  });

  app.get(api.courses.myCourses.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.status(401).json({ message: "Unauthorized" });
    const userId = (req.user as any).id;
    const courses = await storage.getUserEnrollments(userId);
    res.json(courses);
  });

  // Seed Data
  const existing = await storage.getCourses();
  if (existing.length === 0) {
    await storage.createCourse({
      title: "Complete JEE Mains Prep",
      description: "Comprehensive guide to ace JEE Mains with practice tests.",
      category: "JEE Mains",
      price: 4999, // 49.99
      imageUrl: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80",
      content: "Welcome to JEE Mains Prep..."
    });
    await storage.createCourse({
      title: "NEET Biology Masterclass",
      description: "Master biology for NEET with expert video lessons.",
      category: "NEET",
      price: 3999,
      imageUrl: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80",
      content: "Welcome to NEET Biology..."
    });
    await storage.createCourse({
      title: "Organic Chemistry Basics",
      description: "Free introductory course to Organic Chemistry.",
      category: "Chemistry",
      price: 0,
      imageUrl: "https://images.unsplash.com/photo-1603126857599-f6e1d23d4b0f?auto=format&fit=crop&q=80",
      content: "Welcome to Chemistry..."
    });
  }

  return httpServer;
}
