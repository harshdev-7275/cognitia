export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  reasoning?: string;
  isStreaming?: boolean;
  phase?: 'thinking' | 'reasoning' | 'answering' | 'complete';
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}

