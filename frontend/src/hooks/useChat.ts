import { useState, useCallback } from 'react';
import { sendChatMessage } from '../lib/api';

export interface Message {
  id: string;
  role: 'user' | 'monokuma';
  text: string;
}

export interface UseChatReturn {
  messages: Message[];
  sendMessage: (text: string) => Promise<void>;
  isLoading: boolean;
  error: string | null;
}

export function useChat(): UseChatReturn {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;
    setError(null);

    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      text: text.trim(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await sendChatMessage(sessionId, text.trim());
      setSessionId(response.session_id);
      setMessages(prev => [
        ...prev,
        { id: crypto.randomUUID(), role: 'monokuma', text: response.reply },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }, [sessionId, isLoading]);

  return { messages, sendMessage, isLoading, error };
}
