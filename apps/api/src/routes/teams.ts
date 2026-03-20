import { Router } from "express";
import { db } from "../db";
import { teams, teamMembers } from "../db/schema";

export const teamsRouter: Router = Router();

/** GET /teams */
teamsRouter.get("/", async (_req, res, next) => {
  try {
    const rows = await db.select().from(teams);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

/** POST /teams/:teamId/join */
teamsRouter.post("/:teamId/join", async (req, res, next) => {
  try {
    const { teamId } = req.params;
    const { studentId } = req.body as { studentId: string };
    await db.insert(teamMembers).values({ teamId, studentId });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
