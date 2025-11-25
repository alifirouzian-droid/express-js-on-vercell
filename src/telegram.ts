import express, { Request, Response } from "express";
import axios from "axios";

const router = express.Router();

// =============== تنظیمات تلگرام ===============
const BOT_TOKEN = process.env.BOT_TOKEN!;
const CHAT_ID = process.env.CHAT_ID!;
const TELEGRAM_URL = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

// =============== API برای دریافت درخواست ESP32 ===============
router.post("/send", async (req: Request, res: Response) => {
  const { message } = req.body;

  if (!message)
    return res.status(400).json({ error: "message is required" });

  try {
    await axios.post(TELEGRAM_URL, {
      chat_id: CHAT_ID,
      text: message,
    });

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Telegram error" });
  }
});

export default router;
