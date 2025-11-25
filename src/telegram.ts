import { Router, Request, Response } from "express";

const router = Router();

router.post("/send", async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: "message is required" });

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("Telegram ENV missing");
      return res.status(500).json({ error: "Telegram ENV not set" });
    }

    // چک کردن پشتیبانی fetch
    if (typeof fetch !== "function") {
      console.error("fetch not available in this Node version");
      return res.status(500).json({ error: "fetch not available" });
    }

    const tgUrl = `https://api.telegram.org/bot${token}/sendMessage`;
    const response = await fetch(tgUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    const data = await response.json();
    res.status(200).json({ success: true, data });
  } catch (err) {
    console.error("Telegram API error:", err);
    res.status(500).json({ error: "Telegram API error" });
  }
});

export default router;
