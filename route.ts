import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { category } = await req.json();

  const prompt = `Génère UNE seule affirmation positive en français sur le thème "${category}". 
L'affirmation doit être :
- Courte (1-2 phrases maximum)
- Bienveillante, douce et puissante
- À la première personne (Je suis, Je mérite, J'ai...)
- Sincère et profonde, pas banale
Réponds UNIQUEMENT avec l'affirmation, sans guillemets, sans explication.`;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY!,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 200,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();
  const text = data.content?.[0]?.text?.trim() || "Je suis digne d'amour et de bonheur. ✨";

  return NextResponse.json({ affirmation: text });
}
