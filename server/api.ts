import express from "express";
import { getDatabase } from "./database";

type Colleague = { uid: number; firstname: string; lastname: string };

const router = express.Router();
router.use(express.json());

router.get("/colleagues", async (_request, response) => {
  try {
    const database = getDatabase();
    const { rows } = await database.query<Colleague>(
      "SELECT uid, firstname, lastname FROM colleagues ORDER BY uid",
    );
    response.json({ colleagues: rows });
  } catch (error) {
    console.error(error);
    response.status(500).json({ error: "Could not load colleagues" });
  }
});

export default router;
