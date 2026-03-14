import { api } from './api';
import type { Conversation } from '../types/conversation';

export async function createConversation(tenantId?: string, secretId?: string): Promise<Conversation> {
  return api<Conversation>('/conversations', {
    method: 'POST',
    body: { tenantId, secretId },
  });
}

export async function listConversations(): Promise<Conversation[]> {
  return api<Conversation[]>('/conversations', { method: 'GET' });
}
