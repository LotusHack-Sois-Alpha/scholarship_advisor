import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { studentProfiles, students } from "../db/schema";

export const profileRouter: Router = Router();

/** 
 * GET /profile 
 * Fetches all student profiles from student_profiles for the advisor filter.
 */
profileRouter.get("/", async (req, res, next) => {
  try {
    const allProfiles = await db.select().from(studentProfiles);
    // Map studentName to name for frontend compatibility
    const mapped = allProfiles.map(p => ({
      ...p,
      name: p.studentName,
      targetSchools: p.targetScholarships ? [p.targetScholarships] : [],
      targetProgram: p.intendedMajors
    }));
    res.json(mapped);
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
 * Fetches a specific student profile by ID from the student_profiles table.
 */
profileRouter.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const [profile] = await db
      .select()
      .from(studentProfiles)
      .where(eq(studentProfiles.id, id))
      .limit(1);

    if (!profile) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    
    // Map studentName to name for frontend compatibility
    const mapped = {
      ...profile,
      name: profile.studentName,
      targetSchools: profile.targetScholarships ? [profile.targetScholarships] : [],
      targetProgram: profile.intendedMajors
    };
    
    res.json(mapped);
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
 * Updates a specific student profile by ID in the student_profiles table.
 */
profileRouter.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = req.body;
    
    // Map frontend fields (targetSchools, targetProgram) to studentProfiles fields if needed
    const updateData: any = { ...data };
    if (data.targetSchools && Array.isArray(data.targetSchools)) {
       updateData.targetScholarships = data.targetSchools[0];
       delete updateData.targetSchools;
    }
    if (data.targetProgram) {
       updateData.intendedMajors = data.targetProgram;
       delete updateData.targetProgram;
    }
    
    const [updated] = await db
      .update(studentProfiles)
      .set(updateData)
      .where(eq(studentProfiles.id, id))
      .returning();

    if (!updated) {
      res.status(404).json({ error: "Profile not found" });
      return;
    }
    
    // Map back for response
    const mapped = {
      ...updated,
      name: updated.studentName,
      targetSchools: updated.targetScholarships ? [updated.targetScholarships] : [],
      targetProgram: updated.intendedMajors
    };
    
    res.json(mapped);
  } catch (err) {
    next(err);
  }
});
