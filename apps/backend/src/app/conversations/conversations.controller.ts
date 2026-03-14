import {
  BadRequestException,
  Body,
  Controller,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { ConversationsService } from './conversations.service';
import { CreateConversationDto } from './dto/create-conversation.dto';
import { MessagesService } from '../messages/messages.service';
import { SendMessageDto } from '../messages/dto/send-message.dto';

@Controller('conversations')
export class ConversationsController {
  constructor(
    private readonly conversations: ConversationsService,
    private readonly messages: MessagesService,
  ) {}

  @Post()
  create(@Body() dto: CreateConversationDto) {
    const conv = this.conversations.create(dto.tenantId, dto.secretId);
    return this.normalizeConversation(conv);
  }

  @Get()
  list() {
    const list = this.conversations.list();
    return list.map((c) => this.normalizeConversation(c));
  }

  @Get(':conversationId/messages')
  listMessages(@Param('conversationId', ParseUUIDPipe) conversationId: string) {
    const conv = this.conversations.getById(conversationId);
    if (!conv) throw new NotFoundException('Conversation not found');
    const list = this.messages.listByConversation(conversationId);
    return list.map((m) => this.normalizeMessage(m));
  }

  @Post(':conversationId/messages')
  async sendMessage(
    @Param('conversationId', ParseUUIDPipe) conversationId: string,
    @Body() dto: SendMessageDto,
  ) {
    const conv = this.conversations.getById(conversationId);
    if (!conv) throw new NotFoundException('Conversation not found');
    const text = (dto.text ?? '').trim();
    const hasAttachment = (dto.attachments?.length ?? 0) > 0;
    const hasAudio = !!dto.audio;
    if (!text && !hasAttachment && !hasAudio) {
      throw new BadRequestException('Message must have text, attachments, or audio');
    }
    const userMessage = this.messages.create({
      conversationId,
      role: 'user',
      text: text || '(attachment)',
      attachments: dto.attachments,
      audio: dto.audio,
      status: 'sent',
      tenantId: dto.tenantId,
      secretId: dto.secretId,
    });
    return this.normalizeMessage(userMessage);
  }

  private normalizeMessage(m: {
    id: string;
    conversationId: string;
    role: string;
    text: string;
    createdAt: string;
    attachments?: unknown[];
    audio?: unknown;
    status?: string;
    readAt?: string | null;
    isRead?: boolean;
  }) {
    return {
      id: m.id,
      conversationId: m.conversationId,
      role: m.role,
      text: m.text,
      createdAt: m.createdAt,
      attachments: m.attachments,
      audio: m.audio,
      status: m.status,
      readAt: m.readAt,
      isRead: m.isRead,
    };
  }

  private normalizeConversation(c: {
    id: string;
    createdAt: string;
    tenantId?: string;
    secretId?: string;
  }) {
    return {
      id: c.id,
      createdAt: c.createdAt,
      tenantId: c.tenantId,
      secretId: c.secretId,
    };
  }
}
