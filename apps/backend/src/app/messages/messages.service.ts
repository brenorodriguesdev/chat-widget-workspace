import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { StorageService } from '../storage/storage.service';
import type { AttachmentMetadata, AudioMetadata, MessageStatus } from '../storage/storage.service';

export interface CreateMessageInput {
  conversationId: string;
  role: 'user' | 'assistant';
  text: string;
  attachments?: AttachmentMetadata[];
  audio?: AudioMetadata;
  status?: MessageStatus;
  tenantId?: string;
  secretId?: string;
}

@Injectable()
export class MessagesService {
  constructor(private readonly storage: StorageService) {}

  create(input: CreateMessageInput) {
    const id = randomUUID();
    const createdAt = new Date().toISOString();
    return this.storage.createMessage(
      {
        ...input,
        createdAt,
        status: input.status ?? 'sent',
        isRead: false,
        readAt: null,
      },
      id,
    );
  }

  getById(id: string) {
    return this.storage.getMessage(id);
  }

  listByConversation(conversationId: string) {
    return this.storage.listMessages(conversationId);
  }

  markRead(id: string) {
    const msg = this.storage.getMessage(id);
    if (!msg) throw new NotFoundException('Message not found');
    const readAt = new Date().toISOString();
    return this.storage.updateMessage(id, { readAt, isRead: true, status: 'read' });
  }

  updateStatus(id: string, status: MessageStatus) {
    const msg = this.storage.getMessage(id);
    if (!msg) throw new NotFoundException('Message not found');
    const patch: { status: MessageStatus; readAt?: string | null; isRead?: boolean } = { status };
    if (status === 'read') {
      patch.readAt = new Date().toISOString();
      patch.isRead = true;
    }
    return this.storage.updateMessage(id, patch);
  }
}
