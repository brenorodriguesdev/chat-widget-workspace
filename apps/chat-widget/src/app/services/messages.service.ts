import { api } from './api';
import type { Message } from '../types/message';
import type { AttachmentMetadata, AudioMetadata } from '../types/message';

export interface SendMessagePayload {
  text: string;
  attachments?: AttachmentMetadata[];
  audio?: AudioMetadata;
  tenantId?: string;
  secretId?: string;
}

export async function listMessages(conversationId: string): Promise<Message[]> {
  return api<Message[]>(`/conversations/${conversationId}/messages`, { method: 'GET' });
}

export async function sendConversationMessage(
  conversationId: string,
  payload: SendMessagePayload
): Promise<Message> {
  return api<Message>(`/conversations/${conversationId}/messages`, {
    method: 'POST',
    body: payload,
  });
}

export async function markMessageRead(messageId: string): Promise<Message> {
  return api<Message>(`/messages/${messageId}/read`, { method: 'POST' });
}
