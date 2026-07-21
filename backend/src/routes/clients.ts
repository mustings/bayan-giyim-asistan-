import { Router } from "express";
import { z } from "zod";
import { clientStore } from "../db";
import { requireAuth } from "../middleware/requireAuth";
import { BODY_TYPES, SKIN_TONES, HAIR_COLORS } from "../types/profile";
import { buildRecommendation } from "../services/recommendationEngine";

export const clientsRouter = Router();
clientsRouter.use(requireAuth);

const clientInputSchema = z.object({
  displayName: z.string().trim().min(1).max(100),
  heightCm: z.number().int().min(100).max(230).optional(),
  bodyType: z.enum(BODY_TYPES).optional(),
  skinTone: z.enum(SKIN_TONES).optional(),
  hairColor: z.enum(HAIR_COLORS).optional(),
  notes: z.string().trim().max(2000).optional(),
});

function parseClientId(raw: string): number | null {
  const id = Number(raw);
  return Number.isInteger(id) ? id : null;
}

clientsRouter.get("/business/clients", (_req, res) => {
  res.json(clientStore.list(res.locals.stylistUserId));
});

clientsRouter.post("/business/clients", (req, res) => {
  const parsed = clientInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz musteri verisi", details: parsed.error.issues });
    return;
  }

  const client = clientStore.create(res.locals.stylistUserId, parsed.data);
  res.status(201).json(client);
});

clientsRouter.get("/business/clients/:id", (req, res) => {
  const clientId = parseClientId(req.params.id);
  if (clientId === null) {
    res.status(400).json({ error: "Gecersiz musteri id" });
    return;
  }

  const client = clientStore.get(res.locals.stylistUserId, clientId);
  if (!client) {
    res.status(404).json({ error: "Musteri bulunamadi" });
    return;
  }

  res.json(client);
});

clientsRouter.put("/business/clients/:id", (req, res) => {
  const clientId = parseClientId(req.params.id);
  if (clientId === null) {
    res.status(400).json({ error: "Gecersiz musteri id" });
    return;
  }

  const parsed = clientInputSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz musteri verisi", details: parsed.error.issues });
    return;
  }

  const updated = clientStore.update(res.locals.stylistUserId, clientId, parsed.data);
  if (!updated) {
    res.status(404).json({ error: "Musteri bulunamadi" });
    return;
  }

  res.json(updated);
});

clientsRouter.get("/business/clients/:id/recommendations", (req, res) => {
  const clientId = parseClientId(req.params.id);
  if (clientId === null) {
    res.status(400).json({ error: "Gecersiz musteri id" });
    return;
  }

  const client = clientStore.get(res.locals.stylistUserId, clientId);
  if (!client) {
    res.status(404).json({ error: "Musteri bulunamadi" });
    return;
  }

  if (!client.bodyType || !client.skinTone || !client.hairColor) {
    res.status(422).json({ error: "Musterinin stil profili eksik (vucut tipi, cilt tonu, sac rengi)" });
    return;
  }

  const recommendation = buildRecommendation({
    bodyType: client.bodyType,
    skinTone: client.skinTone,
    hairColor: client.hairColor,
  });

  res.json(recommendation);
});

clientsRouter.delete("/business/clients/:id", (req, res) => {
  const clientId = parseClientId(req.params.id);
  if (clientId === null) {
    res.status(400).json({ error: "Gecersiz musteri id" });
    return;
  }

  const deleted = clientStore.remove(res.locals.stylistUserId, clientId);
  if (!deleted) {
    res.status(404).json({ error: "Musteri bulunamadi" });
    return;
  }

  res.status(204).send();
});
