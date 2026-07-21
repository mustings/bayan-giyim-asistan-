import { Router } from "express";
import { z } from "zod";
import { getTrends } from "../services/trendService";
import { COUNTRIES, SEASONS } from "../types/trend";

export const trendsRouter = Router();

const trendQuerySchema = z.object({
  country: z.enum(COUNTRIES).optional(),
  season: z.enum(SEASONS).optional(),
});

trendsRouter.get("/trends", (req, res) => {
  const parsed = trendQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz filtre", details: parsed.error.issues });
    return;
  }

  res.json(getTrends(parsed.data));
});

trendsRouter.get("/trends/filters", (_req, res) => {
  res.json({ countries: COUNTRIES, seasons: SEASONS });
});
