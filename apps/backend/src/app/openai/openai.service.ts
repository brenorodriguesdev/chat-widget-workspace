import { Injectable } from '@nestjs/common';
import OpenAI, { toFile } from 'openai';
import { env, requireOpenAIKey } from '../config/env';
import { VectorStoreService } from './vector-store.service';

@Injectable()
export class OpenAIService {
  private client: OpenAI | null = null;

  constructor(private readonly vectorStore: VectorStoreService) {}

  private getClient(): OpenAI {
    if (!this.client) {
      const key = env.OPENAI_API_KEY || requireOpenAIKey();
      this.client = new OpenAI({ apiKey: key });
    }
    return this.client;
  }

  async createVectorStore(): Promise<string> {
    const client = this.getClient();
    const vs = await client.vectorStores.create({ name: 'pdf-chat-mvp' });
    this.vectorStore.setVectorStore(vs.id);
    return vs.id;
  }

  async uploadFileToVectorStore(
    vectorStoreId: string,
    file: Buffer,
    filename: string,
  ): Promise<string> {
    const client = this.getClient();
    const fileObj = await toFile(file, filename, { type: 'application/pdf' });
    const uploaded = await client.files.create({
      file: fileObj,
      purpose: 'assistants',
    });
    await client.vectorStores.files.create(vectorStoreId, {
      file_id: uploaded.id,
    });
    this.vectorStore.addFileId(uploaded.id);
    return uploaded.id;
  }

  async getVectorStoreFileStatus(
    vectorStoreId: string,
    fileId: string,
  ): Promise<'completed' | 'failed' | 'in_progress'> {
    const client = this.getClient();
    const vsFile = await client.vectorStores.files.retrieve(
      vectorStoreId,
      fileId,
    );
    return vsFile.status as 'completed' | 'failed' | 'in_progress';
  }

  async runFileSearch(
    userMessage: string,
    _options?: { tenantId?: string; secretId?: string },
  ): Promise<string> {
    const vsId = this.vectorStore.getVectorStoreId();
    if (!vsId) {
      throw new Error('No vector store initialized. Upload a PDF first.');
    }
    const client = this.getClient();
    const systemPrompt = `You are a helpful assistant. Answer questions using ONLY the content from the uploaded PDF document. If the answer cannot be found in the document, say clearly: "I could not find the answer in the document." Do not make up information.`;
    const response = await client.responses.create({
      model: 'gpt-4o',
      input: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMessage },
      ],
      tools: [{ type: 'file_search', vector_store_ids: [vsId] }],
    });
    const output = response.output;
    if (!output || output.length === 0) {
      return 'I could not generate a response.';
    }
    const last = output[output.length - 1];
    if (last && 'content' in last && Array.isArray((last as { content?: unknown[] }).content)) {
      const content = (last as { content: Array<{ type?: string; text?: string }> }).content;
      const textParts = content
        .filter((c): c is { type: 'output_text'; text: string } => c.type === 'output_text')
        .map((c) => c.text);
      return textParts.join('\n') || 'I could not generate a response.';
    }
    return 'I could not generate a response.';
  }
}
