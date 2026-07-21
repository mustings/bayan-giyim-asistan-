import express from "express";
import cors from "cors";
import "./db";
import { profileRouter } from "./routes/profile";
import { recommendationsRouter } from "./routes/recommendations";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", profileRouter);
app.use("/api", recommendationsRouter);

app.listen(PORT, () => {
  console.log(`Backend ${PORT} portunda calisiyor`);
});
