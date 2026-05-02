import { Router } from "express";
import { AdminLoginBody } from "@workspace/api-zod";

const router = Router();

const ADMIN_EMAIL = "Adeelakram71092@gmail.com";
const ADMIN_PASSWORD = "admin123";

router.post("/login", async (req, res) => {
  const parsed = AdminLoginBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid request" });
  }
  const { email, password } = parsed.data;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    (req.session as any).admin = { id: 1, email: ADMIN_EMAIL, name: "Muhammad Adeel" };
    return res.json({ success: true, user: { id: 1, email: ADMIN_EMAIL, name: "Muhammad Adeel" } });
  }
  return res.status(401).json({ error: "Invalid credentials" });
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {});
  return res.json({ success: true });
});

router.get("/me", (req, res) => {
  const admin = (req.session as any).admin;
  if (!admin) return res.status(401).json({ error: "Not authenticated" });
  return res.json(admin);
});

export default router;
