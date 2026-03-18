const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export interface ChatResponse {
  reply: string;
  session_id: string;
}

export async function sendChatMessage(
  sessionId: string | null,
  message: string
): Promise<ChatResponse> {
  const res = await fetch(`${API_BASE}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId ?? '', message }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to get response from Monokuma');
  }
  return res.json();
}
