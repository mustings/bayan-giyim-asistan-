import express from "express";
import cors from "cors";
import "./db";
import { profileRouter } from "./routes/profile";
import { recommendationsRouter } from "./routes/recommendations";
import { trendsRouter } from "./routes/trends";
import { favoritesRouter } from "./routes/favorites";
import { chatRouter } from "./routes/chat";
import { businessAuthRouter } from "./routes/businessAuth";
import { clientsRouter } from "./routes/clients";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", profileRouter);
app.use("/api", recommendationsRouter);
app.use("/api", trendsRouter);
app.use("/api", favoritesRouter);
app.use("/api", chatRouter);
app.use("/api", businessAuthRouter);
app.use("/api", clientsRouter);

app.listen(PORT, () => {
  console.log(`Backend ${PORT} portunda calisiyor`);
});
