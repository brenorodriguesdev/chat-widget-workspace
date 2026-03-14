import { api } from './api';
import type { Message } from '../types/message';

export interface SendAiChatPayload {
  conversationId: string;
  message: string;
  attachments?: { id: string; name: string; type: string; size?: number; url?: string }[];
  audio?: { id: string; durationSeconds?: number; url?: string; mimeType?: string };
  tenantId?: string;
  secretId?: string;
}

export async function sendAiChat(payload: SendAiChatPayload): Promise<Message> {
  return api<Message>('/chat', {
    method: 'POST',
    body: payload,
  });
}
