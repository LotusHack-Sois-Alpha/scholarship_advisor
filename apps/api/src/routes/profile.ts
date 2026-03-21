import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { students } from "../db/schema";

export const profileRouter: Router = Router();

/** GET /profile */
profileRouter.get("/", async (req, res, next) => {
  try {
    const list = await db.select().from(students);
    res.json(list);
  } catch (err) {
    next(err);
  }
});

/** GET /profile/:studentId */
profileRouter.get("/:studentId", async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const [row] = await db
      .select()
      .from(students)
      .where(eq(students.id, studentId));
    if (!row) {
      res.status(404).json({ error: "Student not found" });
      return;
    }
    res.json(row);
  } catch (err) {
    next(err);
  }
});

/** PUT /profile/:studentId */
profileRouter.put("/:studentId", async (req, res, next) => {
  try {
    const { studentId } = req.params;
    const data = req.body as Partial<typeof students.$inferInsert>;
    const [updated] = await db
      .update(students)
      .set(data)
      .where(eq(students.id, studentId))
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
