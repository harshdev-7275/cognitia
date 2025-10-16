import { useCallback, useState } from 'react';
import type { Message } from '../types/chat';

interface UseChatAPIReturn {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
}

export const useChatAPI = (): UseChatAPIReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    // Create assistant message placeholder immediately
    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '',
      reasoning: '',
      isStreaming: true,
      phase: 'thinking',
    };

    setMessages((prev) => [...prev, assistantMessage]);


    try {
      const response = await fetch('http://localhost:5555/api/v1/chat/respond', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: userMessage.content,
          userId: '123e4567-e89b-12d3-a456-426614174000', // TODO: Replace with actual user ID from auth
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      // Handle Server-Sent Events stream
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body');
      }

      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep incomplete line in buffer

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6));
              
              if (data.error) {
                throw new Error(data.error);
              }

              // Handle different message types from backend
              if (data.type === 'thinking') {
                // Show thinking indicator
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, phase: 'thinking', isStreaming: true }
                      : msg
                  )
                );
              } else if (data.type === 'reasoning_complete') {
                // Transition to reasoning phase
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, reasoning: data.reasoning, phase: 'reasoning', isStreaming: true }
                      : msg
                  )
                );
              } else if (data.type === 'answer') {
                // Start showing answer
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, content: data.content, phase: 'answering', isStreaming: true }
                      : msg
                  )
                );
              } else if (data.type === 'complete') {
                // Mark streaming as complete
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { 
                          ...msg, 
                          content: data.answer || msg.content, 
                          reasoning: data.reasoning || msg.reasoning,
                          phase: 'complete',
                          isStreaming: false 
                        }
                      : msg
                  )
                );
                break;
              } else if (data.content && !data.type) {
                // Fallback for backward compatibility
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, content: msg.content + data.content, isStreaming: true }
                      : msg
                  )
                );
              }

              if (data.done) {
                // Mark streaming as complete
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMessageId
                      ? { ...msg, isStreaming: false, phase: 'complete' }
                      : msg
                  )
                );
                break;
              }
            } catch (parseError) {
              console.warn('Failed to parse SSE data:', parseError);
            }
          }
        }
      }
    } catch (error) {
      console.error('Error:', error);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
                ...msg,
                content: 'Error: Failed to get response. Please try again.',
                isStreaming: false,
                phase: 'complete',
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
  };
};

