import { Router } from "express";
import { z } from "zod";
import { generateChatReply, isGeminiConfigured } from "../services/geminiService";
import { getCurrentProfile, formatProfileContext } from "../services/profileService";

export const chatRouter = Router();

const chatRequestSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "model"]),
        text: z.string().min(1),
      })
    )
    .max(20)
    .optional(),
});

chatRouter.post("/chat", async (req, res) => {
  if (!isGeminiConfigured()) {
    res.status(503).json({ error: "AI asistani su anda yapilandirilmamis" });
    return;
  }

  const parsed = chatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Gecersiz istek", details: parsed.error.issues });
    return;
  }

  const profile = getCurrentProfile();
  const profileContext = profile ? formatProfileContext(profile) : null;

  try {
    const reply = await generateChatReply(parsed.data.history ?? [], parsed.data.message, profileContext);
    res.json({ reply });
  } catch (err) {
    console.error("Gemini istegi basarisiz:", err);
    res.status(502).json({ error: "AI yaniti alinamadi, lutfen tekrar deneyin" });
  }
});
