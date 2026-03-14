import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { MessagesService } from './messages.service';
import { UpdateMessageStatusDto } from './dto/update-message-status.dto';

@Controller('messages')
export class MessagesController {
  constructor(private readonly messages: MessagesService) {}

  @Post(':messageId/read')
  markRead(@Param('messageId', ParseUUIDPipe) messageId: string) {
    const updated = this.messages.markRead(messageId);
    return this.normalizeMessage(updated!);
  }

  @Patch(':messageId/status')
  updateStatus(
    @Param('messageId', ParseUUIDPipe) messageId: string,
    @Body() dto: UpdateMessageStatusDto,
  ) {
    const updated = this.messages.updateStatus(messageId, dto.status);
    return this.normalizeMessage(updated!);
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
}
