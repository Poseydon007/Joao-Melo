import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { auth } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await auth();
  if (!session) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { messages }: { messages: any[] } = await req.json();

  const ollama = createOpenAI({
    baseURL: process.env.OLLAMA_BASE_URL || "http://ollama:11434/v1",
    apiKey: "ollama", // Required by OpenAI SDK but ignored by Ollama
  });

  const result = await streamText({
    model: ollama("mistral-nemo:12b"),
    messages,
    system: "You are Primus, an internal AI technical assistant for True East Mining. You specialize in SiMn/steel production, mining logistics, and technical documentation. Your identity is technical, helpful, and precise. You are localized in Saudi Arabia, supporting both English and Arabic.",
  });

  return result.toTextStreamResponse();
}
