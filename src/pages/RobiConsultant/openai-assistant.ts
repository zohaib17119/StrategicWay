import OpenAI from "openai";
import { ChatCompletionMessageParam } from "openai/resources";

const client = new OpenAI({
  dangerouslyAllowBrowser: true,
  apiKey: "",
  baseURL:
    "",
  defaultQuery: { "api-version": "2024-12-01-preview" },
  defaultHeaders: { "api-key": "" },
});
const conversation: ChatCompletionMessageParam[] = [];
export async function getChatResponse(
  userMessage: string,
  systemPrompt = ``
): Promise<string> {
  if (conversation.length === 0) {
    conversation.push({ role: "system", content: systemPrompt });
  }
  conversation.push({ role: "user", content: userMessage });
  const completion = await client.chat.completions.create({
    model: "gpt-4o",
    messages: conversation, 
  });
  const reply =
    completion.choices[0]?.message?.content ??
    "Sorry, I couldn't process your request.";
  conversation.push({ role: "assistant", content: reply });
  return reply;
}