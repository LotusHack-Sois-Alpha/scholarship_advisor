import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { studentProfiles } from "../db/schema";

export const profileRouter: Router = Router();

/** GET /profile/me (MVP single user) */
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
