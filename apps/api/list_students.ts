import { db } from "./src/db";
import { students } from "./src/db/schema";

async function main() {
  const result = await db.select().from(students);
  console.log(JSON.stringify(result, null, 2));
  process.exit(0);
}

main().catch(console.error);
