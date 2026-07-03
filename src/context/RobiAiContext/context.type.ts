export interface robiAction {
  role: string;
  time: any;
  secondsFromStart: Number;
  name: string;
  result: any;
  toolCallId: string;
}

export interface IApplicationRoute {
  name: string;
  path: string;
  disabledRobiAfterRedirection?: boolean;
  modifier?: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatApiResponse {
  id: string;
  assistantId: string;
  messages: ChatMessage[];
  output: ChatMessage[];
  createdAt: string;
  updatedAt: string;
  orgId?: string;
  sessionId?: string;
  name?: string;
}

export interface ChatResponse {
  chatId: string;
  response: string;
  fullData?: ChatApiResponse;
}

export interface StreamCallback {
  onChunk?: (delta: string) => void;
  onToolCall?: (toolName: string) => void;
  onToolComplete?: () => void;
  onComplete?: (fullContent: string, chatId: string) => void;
  onError?: (error: Error) => void;
}

export type AssistantOverrides = {
  variableValues: Record<string, any>;
  clientMessages: any; // maybe this type exists
  serverMessages: any;
};