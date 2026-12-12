import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";

import chatRouter from "./routes/chat.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);

app.use(express.json({ limit: "10kb" }));

const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: "For mange forespørsler. Prøv igjen senere.",
  },
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Boligvelgeren backend kjører.",
  });
});

app.use("/api/chat", chatLimiter, chatRouter);

app.listen(PORT, () => {
  console.log(`Backend kjører på http://localhost:${PORT}`);
});
