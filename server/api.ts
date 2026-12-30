import express from "express";
import type { Colleague } from "../types/colleague";
import { getDatabase } from "./database";

const router = express.Router();
router.use(express.json());

router.get("/colleagues", async (_request, response) => {
  try {
    const database = getDatabase();
    const { rows } = await database.query<Colleague>(
      `SELECT colleagues.uid, firstname, lastname, jobtitle, teams.name AS team, email
       FROM colleagues
       LEFT JOIN teams ON teams.uid = colleagues.teamuid
       ORDER BY colleagues.lastname`,
    );
    response.json({ colleagues: rows });
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: "Could not load colleagues" });
  }
});

export default router;
