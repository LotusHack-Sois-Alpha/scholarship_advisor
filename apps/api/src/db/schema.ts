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
  targetProgram: text("target_program"),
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

// ─── Scholarships ─────────────────────────────────────────────────────────────
export const scholarships = pgTable("scholarships", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  organization: text("organization").notNull(),
  amount: numeric("amount", { precision: 12, scale: 2 }),
  deadline: timestamp("deadline"),
  description: text("description"),
  requirements: text("requirements").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
// ─── Roadmaps ────────────────────────────────────────────────────────────────
export const roadmaps = pgTable("roadmaps", {
  id: uuid("id").primaryKey().defaultRandom(),
  studentProfileId: uuid("student_profile_id")
    .notNull()
    .references(() => studentProfiles.id, { onDelete: "cascade" })
    .unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Roadmap tasks ────────────────────────────────────────────────────────────
export const roadmapTasks = pgTable("roadmap_tasks", {
  id: uuid("id").primaryKey().defaultRandom(),
  roadmapId: uuid("roadmap_id")
    .notNull()
    .references(() => roadmaps.id, { onDelete: "cascade" }),
  phase: integer("phase").notNull(),
  phaseName: text("phase_name").notNull(),
  title: text("title").notNull(),
  description: text("description"),
  date: text("date"),
  status: text("status", {
    enum: ["not_started", "in_progress", "completed"],
  })
    .notNull()
    .default("not_started"),
  priorityLabel: text("priority_label", {
    enum: ["high", "medium", "low"],
  }).default("medium"),
  weight: integer("weight").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Events ───────────────────────────────────────────────────────────────────
export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description"),
  location: text("location"),
  eventDate: timestamp("event_date"),
  category: text("category"),
  sourceUrl: text("source_url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Teams ────────────────────────────────────────────────────────────────────
export const teams = pgTable("teams", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  focus: text("focus"),
  description: text("description"),
  maxMembers: integer("max_members").default(8),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ─── Team Members ─────────────────────────────────────────────────────────────
export const teamMembers = pgTable(
  "team_members",
  {
    teamId: uuid("team_id")
      .notNull()
      .references(() => teams.id, { onDelete: "cascade" }),
    studentId: uuid("student_id")
      .notNull()
      .references(() => students.id, { onDelete: "cascade" }),
    joinedAt: timestamp("joined_at").defaultNow().notNull(),
  },
  (t) => ({ pk: primaryKey({ columns: [t.teamId, t.studentId] }) })
);

// ─── Student Scholarships (applications) ────────────────────────────────────
export const studentScholarships = pgTable(
  "student_scholarships",
  {
    studentId: uuid("student_id")
      .notNull()
      .references(() => students.id, { onDelete: "cascade" }),
    scholarshipId: uuid("scholarship_id")
      .notNull()
      .references(() => scholarships.id, { onDelete: "cascade" }),
    matchScore: numeric("match_score", { precision: 5, scale: 2 }),
    status: text("status", {
      enum: ["matched", "applied", "shortlisted", "awarded", "rejected"],
    })
      .notNull()
      .default("matched"),
    appliedAt: timestamp("applied_at"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (t) => ({ pk: primaryKey({ columns: [t.studentId, t.scholarshipId] }) })
);
