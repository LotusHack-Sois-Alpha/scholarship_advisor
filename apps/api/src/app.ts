import express, { Application } from "express";
import cors from "cors";
import helmet from "helmet";
import { healthRouter } from "./routes/health";
import { scholarshipsRouter } from "./routes/scholarships";
import { profileRouter } from "./routes/profile";
import { teamsRouter } from "./routes/teams";
import { authRouter } from "./routes/auth";
import { errorHandler } from "./middleware/error-handler";

const app: Application = express();

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.AUTH_URL ?? "http://localhost:3000" }));
app.use(express.json());

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use("/health", healthRouter);
app.use("/scholarships", scholarshipsRouter);
app.use("/profile", profileRouter);
app.use("/teams", teamsRouter);
app.use("/auth", authRouter);

// ─── Error handler (must be last) ────────────────────────────────────────────
app.use(errorHandler);

export default app;
