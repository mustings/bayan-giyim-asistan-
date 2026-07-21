import { Router } from "express";
import { z } from "zod";
import { favoriteStore, getDefaultUserId } from "../db";
import { FASHION_TRENDS } from "../data/fashionTrends";

export const favoritesRouter = Router();

const addFavoriteSchema = z.object({
  trendId: z.string().min(1),
});

favoritesRouter.get("/favorites", (_req, res) => {
  const userId = getDefaultUserId();
  const favoriteIds = new Set(favoriteStore.list(userId));
  const favorites = FASHION_TRENDS.filter((trend) => favoriteIds.has(trend.id));
  res.json(favorites);
});

favoritesRouter.post("/favorites", (req, res) => {
  const parsed = addFavoriteSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz istek", details: parsed.error.issues });
    return;
  }

  const trendExists = FASHION_TRENDS.some((trend) => trend.id === parsed.data.trendId);
  if (!trendExists) {
    res.status(404).json({ error: "Trend bulunamadi" });
    return;
  }

  const userId = getDefaultUserId();
  favoriteStore.add(userId, parsed.data.trendId);
  res.status(201).json({ ok: true });
});

favoritesRouter.delete("/favorites/:trendId", (req, res) => {
  const userId = getDefaultUserId();
  favoriteStore.remove(userId, req.params.trendId);
  res.status(204).send();
});
