import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { StorageService } from '../storage/storage.service';

@Injectable()
export class ConversationsService {
  constructor(private readonly storage: StorageService) {}

  create(tenantId?: string, secretId?: string) {
    const id = randomUUID();
    return this.storage.createConversation(id, { tenantId, secretId });
  }

  list() {
    return this.storage.listConversations();
  }

  getById(id: string) {
    return this.storage.getConversation(id);
  }
}
