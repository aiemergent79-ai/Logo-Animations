import { Router } from "express";
import { db } from "@workspace/db";
import { patientsTable, appointmentsTable, billingTable, inventoryTable } from "@workspace/db";
import { eq, sql, lte } from "drizzle-orm";

const router = Router();

router.get("/stats", async (req, res) => {
  const [patientCount] = await db.select({ count: sql<number>`count(*)` }).from(patientsTable);
  const [appointmentCount] = await db.select({ count: sql<number>`count(*)` }).from(appointmentsTable);
  const [pendingCount] = await db.select({ count: sql<number>`count(*)` }).from(appointmentsTable).where(eq(appointmentsTable.status, "pending"));
  const [revenueResult] = await db.select({ total: sql<number>`coalesce(sum(amount), 0)` }).from(billingTable);
  const today = new Date().toISOString().split("T")[0];
  const [todayCount] = await db.select({ count: sql<number>`count(*)` }).from(appointmentsTable).where(eq(appointmentsTable.date, today));
  const lowStockItems = await db.select().from(inventoryTable).where(
    sql`${inventoryTable.quantity} <= coalesce(${inventoryTable.lowStockThreshold}, 10)`
  );

  return res.json({
    totalPatients: Number(patientCount.count),
    totalAppointments: Number(appointmentCount.count),
    pendingAppointments: Number(pendingCount.count),
    totalRevenue: Number(revenueResult.total),
    lowStockCount: lowStockItems.length,
    todayAppointments: Number(todayCount.count),
  });
});

router.get("/recent-activity", async (req, res) => {
  const patients = await db.select().from(patientsTable).orderBy(sql`${patientsTable.createdAt} desc`).limit(3);
  const appointments = await db.select().from(appointmentsTable).orderBy(sql`${appointmentsTable.createdAt} desc`).limit(3);

  const items = [
    ...patients.map(p => ({
      id: p.id,
      type: "patient",
      message: `New patient registered: ${p.name}`,
      createdAt: p.createdAt.toISOString(),
    })),
    ...appointments.map(a => ({
      id: a.id + 1000,
      type: "appointment",
      message: `Appointment ${a.status}: ${a.patientName} on ${a.date}`,
      createdAt: a.createdAt.toISOString(),
    })),
  ].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 6);

  return res.json(items);
});

export default router;
