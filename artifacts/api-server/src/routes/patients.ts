import { Router } from "express";
import { db } from "@workspace/db";
import { patientsTable } from "@workspace/db";
import { CreatePatientBody, UpdatePatientBody } from "@workspace/api-zod";
import { eq, ilike, or } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  const { search } = req.query;
  let rows;
  if (search && typeof search === "string") {
    rows = await db.select().from(patientsTable).where(
      or(ilike(patientsTable.name, `%${search}%`), ilike(patientsTable.contact, `%${search}%`))
    );
  } else {
    rows = await db.select().from(patientsTable).orderBy(patientsTable.createdAt);
  }
  return res.json(rows.map(p => ({ ...p, createdAt: p.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const parsed = CreatePatientBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error });
  const [row] = await db.insert(patientsTable).values(parsed.data).returning();
  return res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [row] = await db.select().from(patientsTable).where(eq(patientsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const parsed = UpdatePatientBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error });
  const [row] = await db.update(patientsTable).set(parsed.data).where(eq(patientsTable.id, id)).returning();
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(patientsTable).where(eq(patientsTable.id, id));
  return res.status(204).send();
});

export default router;
