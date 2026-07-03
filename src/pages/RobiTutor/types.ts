export type VisualStep = {
  explanation: string;
  wolfram_query: string | null;
  llmAnswer?: any;
  fullResult?: any;
  imageResult?: string | null;
};

export type TranscriptEntry = {
  speaker: string;
  text: string;
  steps?: VisualStep[] | null;
  stepsFetching?: boolean;
};
