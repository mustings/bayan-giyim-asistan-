import { Router } from "express";
import { getCurrentProfile } from "../services/profileService";
import { buildRecommendation } from "../services/recommendationEngine";

export const recommendationsRouter = Router();

recommendationsRouter.get("/recommendations", (_req, res) => {
  const profile = getCurrentProfile();
  if (!profile) {
    res.status(404).json({ error: "Once profil olusturmalisiniz" });
    return;
  }

  res.json(buildRecommendation(profile));
});
