import express from "express";
import { getGeminiAnswer } from "../services/gemini.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { message } = req.body;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Du må skrive et spørsmål.",
      });
    }

    if (message.length > 1000) {
      return res.status(400).json({
        error: "Spørsmålet kan ikke være lengre enn 1000 tegn.",
      });
    }

    const answer = await getGeminiAnswer(message.trim());

    return res.json({ answer });
  } catch (error) {
    console.error("Chat API error:", error);

    if (error.message === "MISSING_API_KEY") {
      return res.status(503).json({
        error: "AI-tjenesten er ikke konfigurert.",
      });
    }

    return res.status(502).json({
      error: "Kunne ikke hente svar fra AI-tjenesten.",
    });
  }
});

export default router;
