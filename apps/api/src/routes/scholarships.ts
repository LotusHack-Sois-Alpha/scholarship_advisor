import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { scholarships } from "../db/schema";

export const scholarshipsRouter: Router = Router();

/** GET /scholarships */
scholarshipsRouter.get("/", async (_req, res, next) => {
  try {
    const rows = await db.select().from(scholarships);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

/** GET /scholarships/:id */
scholarshipsRouter.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const [row] = await db
      .select()
      .from(scholarships)
      .where(eq(scholarships.id, id));
    if (!row) {
      res.status(404).json({ error: "Scholarship not found" });
      return;
    }
    res.json(row);
  } catch (err) {
    next(err);
  }
});
