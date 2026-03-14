import { Module, Global } from '@nestjs/common';
import { OpenAIService } from './openai.service';
import { VectorStoreService } from './vector-store.service';

@Global()
@Module({
  providers: [OpenAIService, VectorStoreService],
  exports: [OpenAIService, VectorStoreService],
})
export class OpenAIModule {}
