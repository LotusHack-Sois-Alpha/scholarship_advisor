import {
  pgTable,
  text,
  numeric,
  timestamp,
  uuid,
  integer,
  primaryKey,
} from "drizzle-orm/pg-core";

// ─── Users ────────────────────────────────────────────────────────────────────
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["student", "institution"] }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Students ─────────────────────────────────────────────────────────────────
export const students = pgTable("students", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  gradeLevel: text("grade_level"),
  gpa: numeric("gpa", { precision: 3, scale: 2 }),
  fieldsOfInterest: text("fields_of_interest").array(),
  targetSchools: text("target_schools").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Institutions ─────────────────────────────────────────────────────────────
export const institutions = pgTable("institutions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })
    .unique(),
  organizationName: text("organization_name").notNull(),
  contactEmail: text("contact_email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
// ─── Student Profiles (MVP minimal) ───────────────────────────────────────────
export const studentProfiles = pgTable("student_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  studentName: text("student_name").notNull(),
  gradeLevel: text("grade_level"),
  targetScholarships: text("target_scholarships"),
  intendedMajors: text("intended_majors"),
  background: text("background"),
  consultantNotes: text("consultant_notes"),

  // Storing an array of uploaded file URLs or references
  uploadedFiles: text("uploaded_files").array(),

  // Storing the AI analysis results
  aiAnalysisSummary: text("ai_analysis_summary"),
  aiAnalysisStrengths: text("ai_analysis_strengths").array(), // Can store JSON strings
  aiAnalysisWeaknesses: text("ai_analysis_weaknesses").array(), // Can store JSON strings
  aiAnalysisRecommendedActions: text("ai_analysis_recommended_actions").array(), // Can store JSON strings

  // Profile Radar / Strength Metrics
  academicScore: integer("academic_score"),
  leadershipScore: integer("leadership_score"),
  impactScore: integer("impact_score"),
  consistencyScore: integer("consistency_score"),
  researchScore: integer("research_score"),
  communicationScore: integer("communication_score"),
  profileStrength: integer("profile_strength"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});
