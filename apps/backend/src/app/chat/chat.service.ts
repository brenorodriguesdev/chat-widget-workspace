import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { OpenAIService } from '../openai/openai.service';
import { MessagesService } from '../messages/messages.service';
import { ConversationsService } from '../conversations/conversations.service';

@Injectable()
export class ChatService {
  constructor(
    private readonly openai: OpenAIService,
    private readonly messages: MessagesService,
    private readonly conversations: ConversationsService,
  ) {}

  async sendAiMessage(
    conversationId: string,
    message: string,
    options?: { tenantId?: string; secretId?: string },
  ): Promise<{
    id: string;
    conversationId: string;
    role: 'assistant';
    text: string;
    createdAt: string;
    status?: string;
    isRead?: boolean;
    readAt?: string | null;
  }> {
    const conv = this.conversations.getById(conversationId);
    if (!conv) throw new NotFoundException('Conversation not found');
    const trimmed = message?.trim();
    if (!trimmed) throw new BadRequestException('Message is required');

    const answer = await this.openai.runFileSearch(trimmed, options);
    const assistantMessage = this.messages.create({
      conversationId,
      role: 'assistant',
      text: answer,
      status: 'sent',
      tenantId: options?.tenantId,
      secretId: options?.secretId,
    });
    return {
      id: assistantMessage.id,
      conversationId: assistantMessage.conversationId,
      role: 'assistant',
      text: assistantMessage.text,
      createdAt: assistantMessage.createdAt,
      status: assistantMessage.status,
      isRead: assistantMessage.isRead,
      readAt: assistantMessage.readAt,
    };
  }
}
