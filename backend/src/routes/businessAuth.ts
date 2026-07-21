import { Router } from "express";
import { z } from "zod";
import { db, sessionStore, LOCAL_USER_EMAIL } from "../db";
import { hashPassword, verifyPassword } from "../services/authService";
import { requireAuth } from "../middleware/requireAuth";
import { authRateLimiter } from "../middleware/rateLimiters";

export const businessAuthRouter = Router();

const credentialsSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(8).max(200),
});

interface UserRow {
  id: number;
  password_hash: string;
}

businessAuthRouter.post("/business/auth/register", authRateLimiter, async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz kayit bilgisi", details: parsed.error.issues });
    return;
  }
  const { email, password } = parsed.data;

  if (email === LOCAL_USER_EMAIL) {
    res.status(409).json({ error: "Bu e-posta zaten kayitli" });
    return;
  }

  const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (existing) {
    res.status(409).json({ error: "Bu e-posta zaten kayitli" });
    return;
  }

  const passwordHash = await hashPassword(password);
  const result = db
    .prepare("INSERT INTO users (email, password_hash) VALUES (?, ?)")
    .run(email, passwordHash);
  const userId = Number(result.lastInsertRowid);
  const token = sessionStore.create(userId);

  res.status(201).json({ token, email });
});

businessAuthRouter.post("/business/auth/login", authRateLimiter, async (req, res) => {
  const parsed = credentialsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz giris bilgisi" });
    return;
  }
  const { email, password } = parsed.data;

  const user = db
    .prepare("SELECT id, password_hash FROM users WHERE email = ?")
    .get(email) as UserRow | undefined;

  if (!user || !(await verifyPassword(password, user.password_hash))) {
    res.status(401).json({ error: "E-posta veya sifre hatali" });
    return;
  }

  const token = sessionStore.create(user.id);
  res.json({ token, email });
});

businessAuthRouter.post("/business/auth/logout", requireAuth, (req, res) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.slice(7);
  if (token) sessionStore.remove(token);
  res.status(204).send();
});

businessAuthRouter.get("/business/auth/me", requireAuth, (_req, res) => {
  const user = db
    .prepare("SELECT email FROM users WHERE id = ?")
    .get(res.locals.stylistUserId) as { email: string } | undefined;
  res.json({ email: user?.email });
});
