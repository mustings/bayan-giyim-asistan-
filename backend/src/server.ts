try {
  process.loadEnvFile();
} catch {
  // .env dosyasi yoksa (ortam degiskenleri disaridan saglaniyorsa) sessizce gec
}

import express from "express";
import cors from "cors";
import { db } from "./db";
import { profileRouter } from "./routes/profile";
import { recommendationsRouter } from "./routes/recommendations";
import { trendsRouter } from "./routes/trends";
import { favoritesRouter } from "./routes/favorites";
import { chatRouter } from "./routes/chat";
import { businessAuthRouter } from "./routes/businessAuth";
import { clientsRouter } from "./routes/clients";
import { requestLogger } from "./middleware/requestLogger";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler";

const app = express();
const PORT = process.env.PORT ?? 3001;
const CORS_ORIGIN = process.env.CORS_ORIGIN;

app.use(cors(CORS_ORIGIN ? { origin: CORS_ORIGIN } : undefined));
app.use(express.json());
app.use(requestLogger);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", profileRouter);
app.use("/api", recommendationsRouter);
app.use("/api", trendsRouter);
app.use("/api", favoritesRouter);
app.use("/api", chatRouter);
app.use("/api", businessAuthRouter);
app.use("/api/business/clients", clientsRouter);

app.use("/api", notFoundHandler);
app.use(errorHandler);

const server = app.listen(PORT, () => {
  console.log(`Backend ${PORT} portunda calisiyor`);
});

function shutdown(signal: string) {
  console.log(`${signal} alindi, sunucu kapatiliyor...`);
  server.close(() => {
    db.close();
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

process.on("uncaughtException", (err) => {
  console.error("Yakalanmamis hata:", err);
});

process.on("unhandledRejection", (reason) => {
  console.error("Yakalanmamis promise reddi:", reason);
});
