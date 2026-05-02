import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import patientsRouter from "./patients";
import appointmentsRouter from "./appointments";
import prescriptionsRouter from "./prescriptions";
import billingRouter from "./billing";
import inventoryRouter from "./inventory";
import contactRouter from "./contact";
import dashboardRouter from "./dashboard";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/auth", authRouter);
router.use("/patients", patientsRouter);
router.use("/appointments", appointmentsRouter);
router.use("/prescriptions", prescriptionsRouter);
router.use("/billing", billingRouter);
router.use("/inventory", inventoryRouter);
router.use("/contact", contactRouter);
router.use("/dashboard", dashboardRouter);

export default router;
