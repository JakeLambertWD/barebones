import { readFile } from 'node:fs/promises';
import { getDatabase } from './database';

// Fills the database with example data. Run it with: pnpm db:seed
try {
  process.loadEnvFile();
} catch {
  // No .env file: fine if the variables are set some other way.
}

const seedSql = await readFile(new URL('../seeds/colleagues.sql', import.meta.url), 'utf8');
const database = getDatabase();

try {
  const result = await database.query(seedSql);
  console.log(`Seed complete: ${result.rowCount} colleagues added`);
} finally {
  await database.end();
}
