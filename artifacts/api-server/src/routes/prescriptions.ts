import { Router } from "express";
import { db } from "@workspace/db";
import { prescriptionsTable } from "@workspace/db";
import { CreatePrescriptionBody } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  const rows = await db.select().from(prescriptionsTable).orderBy(prescriptionsTable.createdAt);
  return res.json(rows.map(p => ({ ...p, createdAt: p.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const parsed = CreatePrescriptionBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error });
  const [row] = await db.insert(prescriptionsTable).values(parsed.data).returning();
  return res.status(201).json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [row] = await db.select().from(prescriptionsTable).where(eq(prescriptionsTable.id, id));
  if (!row) return res.status(404).json({ error: "Not found" });
  return res.json({ ...row, createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(prescriptionsTable).where(eq(prescriptionsTable.id, id));
  return res.status(204).send();
});

export default router;
