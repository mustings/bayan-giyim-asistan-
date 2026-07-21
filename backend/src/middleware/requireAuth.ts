import type { Request, Response, NextFunction } from "express";
import { sessionStore } from "../db";

export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : undefined;

  if (!token) {
    res.status(401).json({ error: "Yetkilendirme gerekli" });
    return;
  }

  const userId = sessionStore.getUserId(token);
  if (!userId) {
    res.status(401).json({ error: "Gecersiz veya suresi dolmus oturum" });
    return;
  }

  res.locals.stylistUserId = userId;
  next();
}
