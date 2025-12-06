import { google } from "@ai-sdk/google";
import { streamText, createUIMessageStreamResponse, convertToModelMessages } from "ai";
import { SYSTEM_PROMPT } from "@/lib/ai-prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Convert UIMessages to ModelMessages for streamText
  const modelMessages = convertToModelMessages(messages);

  const result = streamText({
    model: google("gemini-2.0-flash"),
    system: SYSTEM_PROMPT,
    messages: modelMessages,
  });

  return createUIMessageStreamResponse({
    stream: result.toUIMessageStream(),
  });
}
