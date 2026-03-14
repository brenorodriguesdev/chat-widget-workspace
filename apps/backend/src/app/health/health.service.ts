import { Injectable } from '@nestjs/common';
import { VectorStoreService } from '../openai/vector-store.service';

@Injectable()
export class HealthService {
  constructor(private readonly vectorStore: VectorStoreService) {}

  getStatus(): { status: string; vectorStoreInitialized: boolean } {
    const vectorStoreInitialized = this.vectorStore.hasVectorStore();
    return {
      status: 'ok',
      vectorStoreInitialized,
    };
  }
}
