import { Injectable } from '@nestjs/common';

export interface ConversationRecord {
  id: string;
  createdAt: string;
  tenantId?: string;
  secretId?: string;
}

export interface AttachmentMetadata {
  id: string;
  name: string;
  type: string;
  size?: number;
  url?: string;
}

export interface AudioMetadata {
  id: string;
  durationSeconds?: number;
  url?: string;
  mimeType?: string;
}

export type MessageStatus =
  | 'pending'
  | 'sending'
  | 'sent'
  | 'delivered'
  | 'read'
  | 'error';

export interface MessageRecord {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  attachments?: AttachmentMetadata[];
  audio?: AudioMetadata;
  status?: MessageStatus;
  readAt?: string | null;
  isRead?: boolean;
  tenantId?: string;
  secretId?: string;
}

@Injectable()
export class StorageService {
  private conversations = new Map<string, ConversationRecord>();
  private messages = new Map<string, MessageRecord>();
  private messageIdsByConversation = new Map<string, string[]>();

  // Conversation
  createConversation(
    id: string,
    data: Partial<ConversationRecord> = {},
  ): ConversationRecord {
    const record: ConversationRecord = {
      id,
      createdAt: new Date().toISOString(),
      ...data,
    };
    this.conversations.set(id, record);
    this.messageIdsByConversation.set(id, []);
    return record;
  }

  getConversation(id: string): ConversationRecord | undefined {
    return this.conversations.get(id);
  }

  listConversations(): ConversationRecord[] {
    return Array.from(this.conversations.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  // Messages
  createMessage(data: Omit<MessageRecord, 'id'>, id: string): MessageRecord {
    const record: MessageRecord = {
      ...data,
      id,
    };
    this.messages.set(id, record);
    const list = this.messageIdsByConversation.get(data.conversationId) ?? [];
    list.push(id);
    this.messageIdsByConversation.set(data.conversationId, list);
    return record;
  }

  getMessage(id: string): MessageRecord | undefined {
    return this.messages.get(id);
  }

  listMessages(conversationId: string): MessageRecord[] {
    const ids = this.messageIdsByConversation.get(conversationId) ?? [];
    return ids
      .map((id) => this.messages.get(id))
      .filter((m): m is MessageRecord => m != null)
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      );
  }

  updateMessage(
    id: string,
    patch: Partial<Pick<MessageRecord, 'status' | 'readAt' | 'isRead'>>,
  ): MessageRecord | undefined {
    const existing = this.messages.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...patch };
    this.messages.set(id, updated);
    return updated;
  }
}
