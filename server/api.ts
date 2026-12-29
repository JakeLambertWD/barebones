import express from "express";
import type pg from "pg";

type Colleague = { uid: number; firstname: string; lastname: string };

export function createApi(database: Pick<pg.Pool, "query">) {
  const api = express.Router();
  api.use(express.json());

  api.get("/colleagues", async (_request, response) => {
    try {
      const { rows } = await database.query<Colleague>(
        "SELECT uid, firstname, lastname FROM colleagues ORDER BY uid",
      );
      response.json({ colleagues: rows });
    } catch (error) {
      console.error(error);
      response.status(500).json({ error: "Could not load colleagues" });
    }
  });

  return api;
}
