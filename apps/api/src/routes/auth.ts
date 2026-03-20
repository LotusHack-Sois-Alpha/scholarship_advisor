import { Router } from "express";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { users } from "../db/schema";

export const authRouter: Router = Router();

/**
 * POST /auth/login
 * Validates credentials and returns sanitized user object on success
 */
authRouter.post("/login", async (req, res, next) => {
  try {
    const { username, password } = req.body;
    
    if (!username || !password) {
      res.status(400).json({ error: "Username and password required" });
      return;
    }

    // Try finding the user
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.username, username));

    if (!user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    // Mock validation: checking base64 string directly
    // Real implementation would use compare from bcrypt
    const inputHash = Buffer.from(password).toString("base64");
    if (user.passwordHash !== inputHash) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    // Return sanitized object omitting passwordHash
    res.json({
      id: user.id,
      username: user.username,
      role: user.role,
    });
  } catch (err) {
    next(err);
  }
});
