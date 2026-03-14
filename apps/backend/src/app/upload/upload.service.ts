import {
  BadRequestException,
  Injectable,
} from '@nestjs/common';
import { OpenAIService } from '../openai/openai.service';
import { VectorStoreService } from '../openai/vector-store.service';

const PDF_MIME = 'application/pdf';
const MAX_POLL_MS = 120_000;
const POLL_INTERVAL_MS = 2000;

@Injectable()
export class UploadService {
  constructor(
    private readonly openai: OpenAIService,
    private readonly vectorStore: VectorStoreService,
  ) {}

  async uploadAndIndexPdf(
    file: Express.Multer.File,
  ): Promise<{ vectorStoreId: string; fileId: string }> {
    if (!file || !file.buffer) {
      throw new BadRequestException('No file provided');
    }
    if (file.mimetype !== PDF_MIME) {
      throw new BadRequestException('File must be a PDF');
    }

    let vectorStoreId = this.vectorStore.getVectorStoreId();
    if (!vectorStoreId) {
      vectorStoreId = await this.openai.createVectorStore();
    }

    const fileId = await this.openai.uploadFileToVectorStore(
      vectorStoreId,
      file.buffer,
      file.originalname || 'document.pdf',
    );

    const deadline = Date.now() + MAX_POLL_MS;
    while (Date.now() < deadline) {
      const status = await this.openai.getVectorStoreFileStatus(
        vectorStoreId,
        fileId,
      );
      if (status === 'completed') {
        return { vectorStoreId, fileId };
      }
      if (status === 'failed') {
        throw new BadRequestException('PDF indexing failed');
      }
      await new Promise((r) => setTimeout(r, POLL_INTERVAL_MS));
    }
    throw new BadRequestException('PDF indexing timed out');
  }
}
