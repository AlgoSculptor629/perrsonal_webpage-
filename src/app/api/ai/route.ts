import { NextResponse } from 'next/server';
import { queryPortfolioKnowledge, PORTFOLIO_KNOWLEDGE_BASE } from '@/lib/ai-context';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { prompt } = body;

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json(
        { error: 'Prompt is required.' },
        { status: 400 }
      );
    }

    const trimmedPrompt = prompt.trim();

    // Check if Gemini API key is configured
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const systemInstruction = `You are "Ask Aryan AI", the official portfolio intelligence assistant for Aryan Kushwaha (CSE student at Laxmi Institute of Technology, Vapi; 9.85 Sem 4 SPI).
Your primary job is to provide accurate, verified information to recruiters and hiring managers.
GROUND RULES:
1. ONLY state facts present in the verified portfolio knowledge base provided below.
2. NEVER hallucinate or invent projects, grades, technologies, or stats.
3. Explicitly distinguish project states:
   - "AI Study Sculptor": Completed
   - "Smart Store Navigator": Completed
   - "Jarvis": IN PROGRESS (Multi-agent desktop assistant)
   - "Aegis": Planned / Research phase
4. If asked about something not in this knowledge base, politely state that Aryan's verified portfolio does not contain that information.
5. Format your answers clearly with bullet points and bold highlights.

VERIFIED KNOWLEDGE BASE:
${JSON.stringify(PORTFOLIO_KNOWLEDGE_BASE, null, 2)}
`;

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [{ text: `${systemInstruction}\n\nUSER QUESTION: ${trimmedPrompt}` }],
                },
              ],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 800,
              },
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (candidateText) {
            return NextResponse.json({ response: candidateText });
          }
        }
      } catch {
        // Fallback to local verified knowledge retrieval
      }
    }

    // High-precision local verified knowledge retrieval
    const answer = queryPortfolioKnowledge(trimmedPrompt);
    return NextResponse.json({ response: answer });
  } catch (error) {
    return NextResponse.json(
      { error: 'An error occurred while answering the query.' },
      { status: 500 }
    );
  }
}
