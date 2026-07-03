export interface ICreateCall {
    assistantName?: string;
    fileIds: string[];
    firstMessage: string;
    number: string;
    systemPrompt: string;
    voicemailMessage: string;
}