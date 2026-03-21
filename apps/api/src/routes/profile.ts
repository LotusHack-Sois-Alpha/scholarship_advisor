import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { studentProfiles, students } from "../db/schema";

export const profileRouter: Router = Router();

/** 
 * GET /profile 
 * Fetches all students for the advisor filter.
 */
profileRouter.get("/", async (req, res, next) => {
  try {
    const allStudents = await db.select().from(students);
    res.json(allStudents);
  } catch (err) {
    next(err);
  }
});

/** 
 * GET /profile/me (MVP single user) 
 * Still points to studentProfiles for compatibility with other MVP features
 */
profileRouter.get("/me", async (req, res, next) => {
  try {
    // For MVP, we just get the first profile in the database
    const [row] = await db.select().from(studentProfiles).limit(1);

    if (!row) {
      res.json(null); // Return empty if none exists
      return;
    }
    res.json(row);
  } catch (err) {
    next(err);
  }
});

/** 
 * GET /profile/:id 
 * Fetches a specific student profile by ID from the students table.
 */
profileRouter.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const [student] = await db
      .select()
      .from(students)
      .where(eq(students.id, id))
      .limit(1);

    if (!student) {
      res.status(404).json({ error: "Student not found" });
      return;
    }
    res.json(student);
  } catch (err) {
    next(err);
  }
});

/** POST /profile/me (Create or Update MVP single user) */
profileRouter.post("/me", async (req, res, next) => {
  try {
    const data = req.body;

    const [existing] = await db.select().from(studentProfiles).limit(1);

    if (existing) {
      const [updated] = await db
        .update(studentProfiles)
        .set(data)
        .where(eq(studentProfiles.id, existing.id))
        .returning();
      res.json(updated);
    } else {
      const [inserted] = await db
        .insert(studentProfiles)
        .values(data)
        .returning();
      res.json(inserted);
    }
  } catch (err) {
    next(err);
  }
});

/** 
 * PUT /profile/:id
 * Updates a specific student profile by ID in the students table.
 */
profileRouter.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;
    
    // In students table, we might have slightly different names for fields if coming from frontend
    // roadmap-page.tsx sends { targetSchools, targetProgram }
    
    const [updated] = await db
      .update(students)
      .set(data)
      .where(eq(students.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Student not found" });
      return;
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});
