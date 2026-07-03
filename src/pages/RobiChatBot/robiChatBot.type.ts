export type ConversationRole = "human" | "ai" | "tool";

export interface ConversationEntry {
  msg: string;
  role: ConversationRole;
  toolName?: string;
  toolStatus?: "running" | "executed";
}