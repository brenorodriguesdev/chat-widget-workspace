import { BadRequestException, Body, Controller, Post } from '@nestjs/common';
import { ChatService } from './chat.service';
import { AiChatMessageDto } from './dto/ai-chat-message.dto';
import { VectorStoreService } from '../openai/vector-store.service';

@Controller('chat')
export class ChatController {
  constructor(
    private readonly chat: ChatService,
    private readonly vectorStore: VectorStoreService,
  ) {}

  @Post()
  async aiChat(@Body() dto: AiChatMessageDto) {
    if (!this.vectorStore.hasVectorStore()) {
      throw new BadRequestException(
        'No PDF has been uploaded yet. Please upload a PDF first.',
      );
    }
    const message = (dto.message ?? '').trim();
    if (!message) {
      throw new BadRequestException('Message is required');
    }
    return this.chat.sendAiMessage(dto.conversationId, message, {
      tenantId: dto.tenantId,
      secretId: dto.secretId,
    });
  }
}
