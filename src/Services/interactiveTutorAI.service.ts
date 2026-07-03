/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosResponse } from 'axios';
import requests from './http.service';

export interface CreateSessionParams {
  initialProblem?: string;
  avatarConfig?: {
    poseId?: string;
    avatarName: string;
    posterUrl?: string;
  };
}

export interface Session {
  _id: string;
  sessionId: string;
  businessId: string;
  userId: string;
  status: 'active' | 'completed' | 'archived';
  startedAt: string;
  endedAt?: string;
  title?: string;
  description?: string;
  initialProblem?: string;
  problems?: string[];
  progress?: {
    totalSteps: number;
    completedSteps: number;
    percentage: number;
    allStepsCompleted: boolean;
    problems: Array<{
      problemIndex: number;
      problemText: string;
      totalSteps: number;
      completedSteps: number;
    }>;
    currentProblemIndex: number;
    currentStepNumber: number;
  };
  avatarConfig?: {
    poseId?: string;
    avatarName: string;
    posterUrl?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  _id: string;
  messageId: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  metadata?: {
    equations?: Array<{ latex: string; context: string }>;
    summary?: string;
    fileUrl?: string;
    fileType?: string;
  };
}

export interface Notes {
  _id: string;
  sessionId: string;
  userId: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Equation {
  _id: string;
  sessionId: string;
  messageId?: string;
  latex: string;
  context?: string;
  stepNumber?: number;
  imageUrl?: string;
  createdAt: string;
}

export interface SendMessageParams {
  message: string;
  fileUrl?: string;
  fileType?: string;
}

export interface SendMessageResponse {
  response: string;
  messageId: string;
  sessionId: string;
}

export interface InitiateConversationParams {
  userName?: string;
  initialProblem?: string;
}

export interface InitiateConversationResponse {
  sessionId: string;
  messageId: string;
  greeting: string;
}

export interface SessionListResponse {
  sessions: Session[];
  total: number;
}

const InteractiveTutorAIService = {
  /**
   * Create a new session
   */
  createSession(data: CreateSessionParams): Promise<AxiosResponse<{ data: Session }>> {
    return requests.post('/interactive-tutor-ai/session', data);
  },

  /**
   * Get list of user sessions
   */
  getSessions(params?: { page?: number; limit?: number }): Promise<AxiosResponse<{ data: SessionListResponse }>> {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', String(params.page));
    if (params?.limit) queryParams.append('limit', String(params.limit));
    const query = queryParams.toString();
    return requests.get(`/interactive-tutor-ai/sessions${query ? `?${query}` : ''}`);
  },

  /**
   * Get a single session by ID
   */
  getSessionById(sessionId: string): Promise<AxiosResponse<{ data: Session }>> {
    return requests.get(`/interactive-tutor-ai/session/${sessionId}`);
  },

  /**
   * Initiate conversation with initial greeting
   */
  initiateConversation(
    sessionId: string,
    data?: InitiateConversationParams
  ): Promise<AxiosResponse<{ data: InitiateConversationResponse }>> {
    return requests.post(`/interactive-tutor-ai/session/${sessionId}/initiate`, data || {});
  },

  resumeConversation(
    sessionId: string,
    data?: { userName?: string }
  ): Promise<AxiosResponse<{ data: InitiateConversationResponse }>> {
    return requests.post(`/interactive-tutor-ai/session/${sessionId}/resume`, data || {});
  },

  /**
   * Send a message to the tutor
   */
  sendMessage(
    sessionId: string,
    data: SendMessageParams,
    config?: { signal?: AbortSignal }
  ): Promise<AxiosResponse<{ data: SendMessageResponse }>> {
    return requests.post(`/interactive-tutor-ai/session/${sessionId}/message`, data, {
      signal: config?.signal,
    });
  },

  /**
   * Get all messages for a session
   */
  getMessages(sessionId: string, page: number = 1, limit: number = 1000): Promise<AxiosResponse<{ data: Message[] | { messages: Message[]; total: number; page: number; limit: number } }>> {
    return requests.get(`/interactive-tutor-ai/session/${sessionId}/messages`, {
      params: { page, limit },
    });
  },

  /**
   * Save or update notes for a session
   */
  saveNotes(sessionId: string, notes: string): Promise<AxiosResponse<{ data: Notes }>> {
    return requests.post(`/interactive-tutor-ai/session/${sessionId}/notes`, { notes });
  },

  /**
   * Get notes for a session
   */
  getNotes(sessionId: string): Promise<AxiosResponse<{ data: Notes | null }>> {
    return requests.get(`/interactive-tutor-ai/session/${sessionId}/notes`);
  },

  /**
   * Get equations for a session
   */
  getEquations(sessionId: string): Promise<AxiosResponse<{ data: Equation[] }>> {
    return requests.get(`/interactive-tutor-ai/session/${sessionId}/equations`);
  },

  /**
   * Get progress for a session
   */
  getProgress(sessionId: string): Promise<AxiosResponse<{ data: { progress: any; steps: any[]; currentStep: any } }>> {
    return requests.get(`/interactive-tutor-ai/session/${sessionId}/progress`);
  },

  /**
   * Update session status
   */
  updateSessionStatus(sessionId: string, status: 'active' | 'completed' | 'archived'): Promise<AxiosResponse<{ data: Session }>> {
    return requests.put(`/interactive-tutor-ai/session/${sessionId}/status`, { status });
  },
};

export default InteractiveTutorAIService;

