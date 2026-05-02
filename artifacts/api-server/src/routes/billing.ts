import { Router } from "express";
import { db } from "@workspace/db";
import { billingTable } from "@workspace/db";
import { CreateBillingBody } from "@workspace/api-zod";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  const rows = await db.select().from(billingTable).orderBy(billingTable.createdAt);
  return res.json(rows.map(b => ({ ...b, amount: Number(b.amount), createdAt: b.createdAt.toISOString() })));
});

router.post("/", async (req, res) => {
  const parsed = CreateBillingBody.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error });
  const [row] = await db.insert(billingTable).values(parsed.data).returning();
  return res.status(201).json({ ...row, amount: Number(row.amount), createdAt: row.createdAt.toISOString() });
});

router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await db.delete(billingTable).where(eq(billingTable.id, id));
  return res.status(204).send();
});

export default router;
