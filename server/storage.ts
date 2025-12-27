
import { users, courses, enrollments, type User, type InsertUser, type Course, type InsertCourse, type Enrollment } from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getCourses(category?: string): Promise<Course[]>;
  getCourse(id: number): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  
  createEnrollment(userId: number, courseId: number): Promise<Enrollment>;
  getUserEnrollments(userId: number): Promise<Course[]>;
  checkEnrollment(userId: number, courseId: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async getCourses(category?: string): Promise<Course[]> {
    if (category) {
      return await db.select().from(courses).where(eq(courses.category, category));
    }
    return await db.select().from(courses);
  }

  async getCourse(id: number): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async createCourse(insertCourse: InsertCourse): Promise<Course> {
    const [course] = await db.insert(courses).values(insertCourse).returning();
    return course;
  }

  async createEnrollment(userId: number, courseId: number): Promise<Enrollment> {
    const [enrollment] = await db.insert(enrollments).values({ userId, courseId }).returning();
    return enrollment;
  }

  async getUserEnrollments(userId: number): Promise<Course[]> {
    const userEnrollments = await db.select().from(enrollments).where(eq(enrollments.userId, userId));
    if (userEnrollments.length === 0) return [];
    
    // In a real app, do a JOIN. Here simpler loop for now or simple query
    const courseIds = userEnrollments.map(e => e.courseId);
    
    // Fetch courses
    const result = [];
    for (const id of courseIds) {
       const [c] = await db.select().from(courses).where(eq(courses.id, id));
       if (c) result.push(c);
    }
    return result;
  }

  async checkEnrollment(userId: number, courseId: number): Promise<boolean> {
    const [existing] = await db.select().from(enrollments).where(
      and(eq(enrollments.userId, userId), eq(enrollments.courseId, courseId))
    );
    return !!existing;
  }
}

export const storage = new DatabaseStorage();
