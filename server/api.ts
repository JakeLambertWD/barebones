import express from 'express';
import type pg from 'pg';

// The Express API on its own, without Next, so tests can call it directly.
// The database is passed in, so tests can hand it a fake one.
export function createApi(database: Pick<pg.Pool, 'query'>) {
  const api = express.Router();
  api.use(express.json());

  // GET /api/hello  ->  { "message": "Hello World!" }, read from Postgres
  api.get('/hello', async (_request, response) => {
    try {
      const queryResult = await database.query<{ message: string }>(
        "SELECT 'Hello World!' AS message",
      );
      response.status(200).json({ message: queryResult.rows[0].message });
    } catch (error) {
      console.error(error);
      response.status(500).json({ error: 'Could not reach the database' });
    }
  });

  // GET /api/colleagues  ->  { "colleagues": [{ uid, firstname, lastname }, ...] }
  api.get('/colleagues', async (_request, response) => {
    try {
      const queryResult = await database.query<{ uid: number; firstname: string; lastname: string }>(
        'SELECT uid, firstname, lastname FROM colleagues ORDER BY uid',
      );
      response.status(200).json({ colleagues: queryResult.rows });
    } catch (error) {
      console.error(error);
      response.status(500).json({ error: 'Could not load colleagues' });
    }
  });

  return api;
}
