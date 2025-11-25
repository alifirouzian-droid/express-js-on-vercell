import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

// Environment Variables تلگرام
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
  console.warn("Telegram ENV not set! Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel");
}

// API ساده برای ارسال پیام به تلگرام
app.post('/send', async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'message is required' });

    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
      return res.status(500).json({ error: 'Telegram ENV not set' });
    }

    const tgUrl = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const response = await fetch(tgUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message }),
    });

    const data = await response.json();
    res.status(200).json({ success: true, data });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Telegram API error', details: String(err) });
  }
});

// یک صفحه Home ساده
app.get('/', (req: Request, res: Response) => {
  res.send('<h1>Express on Vercel ✅</h1><p>Try POST /send with JSON {"message":"Hello"} </p>');
});

export default app;
