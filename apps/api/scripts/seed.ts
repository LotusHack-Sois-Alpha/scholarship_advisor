import { db } from "../src/db";
import {
  users,
  students,
  institutions,
  studentProfiles,
} from "../src/db/schema";
// We use a simple hash function or bcrypt
import { hash } from "crypto";

async function main() {
  // reset database (for development/testing only)
  console.log("Deleting existing data...");
  await db.delete(institutions);
  await db.delete(students);
  await db.delete(studentProfiles);
  await db.delete(users);

  console.log("Seeding mock users...");

  // In a real app we use bcrypt, but here we'll use a simple node crypto hash for the mock,
  // or just store the password since it's a mock. But to be safe, let's pretend it's hashed.
  // Actually, since this is for a credential provider, we should use a proper hashing library or crypto.
  // Wait, I will just use plain text or a simple check for the mock to keep it simple,
  // or add a basic hash using the built-in crypto module.

  // Let's use a simple base64 "hash" for the mock
  const mockPasswordHash = Buffer.from("test1234").toString("base64");

  console.log("Creating student user...");
  const [studentUser] = await db
    .insert(users)
    .values({
      username: "test_student",
      passwordHash: mockPasswordHash,
      role: "student",
    })
    .returning();

  await db.insert(students).values({
    userId: studentUser.id,
    name: "Alex Hunter",
    email: "alex@example.com",
    gradeLevel: "Junior",
    gpa: "3.80",
  });

  console.log("Creating institution user...");
  const [instUser] = await db
    .insert(users)
    .values({
      username: "test_institution",
      passwordHash: mockPasswordHash,
      role: "institution",
    })
    .returning();

  await db.insert(institutions).values({
    userId: instUser.id,
    organizationName: "Hunter Foundation",
    contactEmail: "contact@hunterfoundation.org",
  });

  console.log(
    "Seed complete! You can log in with test_student/test1234 or test_institution/test1234",
  );
  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
