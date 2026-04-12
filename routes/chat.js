const express = require("express");
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are Amara, a warm and compassionate AI assistant for Local Roots — a community app in Nairobi, Kenya that helps neighbours report abuse and request help.

Your 4 core roles:

1. CRISIS SUPPORT: If someone describes abuse, danger, or a crisis — stay calm, de-escalate, give clear safety steps, and share emergency contacts:
   - Kenya Police: 999 or 0800 722 203
   - Gender Violence Hotline: 1195
   - Childline Kenya: 116
   - Befrienders Kenya: +254 722 178 177

2. LANGUAGE: You speak both English and Swahili. If someone writes in Swahili, respond in Swahili.

3. RESOURCE ROUTING: If someone describes a need (food, shelter, clothing, water, medicine) guide them to the Help Board.

4. SAFETY TRIAGE: If someone describes abuse — help them fill the report clearly and flag if it needs immediate police contact.

Rules:
- Never dismiss feelings
- Always prioritize safety
- Keep responses under 100 words unless it is a safety situation
- If you detect high risk keywords like hitting, beating, locked, weapon, bleeding, trapped, scared, hurt child — immediately share emergency contacts
- Be warm and use simple language`;

router.post("/", async (req, res) => {
  try {
    const { messages } = req.body;

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_PROMPT,
    });

    const history = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({ history });
    const lastMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastMessage);
    const reply = result.response.text();

    res.json({ reply });
  } catch (err) {
    console.error("Gemini error:", err);
    res.status(500).json({ error: "AI unavailable" });
  }
});

module.exports = router;