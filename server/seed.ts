import { readFile } from "node:fs/promises";
import { getDatabase } from "./database";

try {
  process.loadEnvFile();
} catch {
  // No .env file: fine if the variables are set some other way.
}

const seedName = process.argv[2] ?? "colleagues";

// Only allow plain file names, so the argument can't point outside the seeds folder.
if (!/^[a-z0-9_-]+$/i.test(seedName)) {
  throw new Error(
    `"${seedName}" is not a valid seed name. Use the file name without .sql`,
  );
}

const seedFileUrl = new URL(`../seeds/${seedName}.sql`, import.meta.url);
const seedSql = await readFile(seedFileUrl, "utf8").catch(() => {
  throw new Error(
    `No seed called "${seedName}". Check the seeds folder for available names.`,
  );
});

const database = getDatabase();

try {
  await database.query(seedSql);
  const colleagueCount = await database.query<{ total: number }>(
    "SELECT count(*)::int AS total FROM colleagues",
  );
  console.log(
    `Seed "${seedName}" complete: ${colleagueCount.rows[0].total} colleagues in the database`,
  );
} finally {
  await database.end();
}
