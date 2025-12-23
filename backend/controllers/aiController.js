import OpenAI from "openai";

const apiKey = process.env.OPENAI_API_KEY;
let client = null;
if (apiKey) {
  client = new OpenAI({ apiKey });
}

export async function getAIResponse(req, res) {
  const { question } = req.body || {};
  if (!question) return res.status(400).json({ error: "Question is required" });

  if (!client) {
    // Mock fallback
    const mock = `Based on your description, consider rest, hydration, and over-the-counter pain relief. If symptoms persist or worsen, consult a doctor. This is not medical advice.`;
    return res.json({ reply: mock });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: question }]
    });
    return res.json({ reply: completion.choices[0].message.content });
  } catch (err) {
    return res.status(500).json({ error: "AI service failed" });
  }
}


