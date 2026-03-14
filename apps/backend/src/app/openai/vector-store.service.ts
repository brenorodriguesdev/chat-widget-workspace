import { Injectable } from '@nestjs/common';

@Injectable()
export class VectorStoreService {
  private vectorStoreId: string | null = null;
  private fileIds: string[] = [];

  setVectorStore(id: string): void {
    this.vectorStoreId = id;
  }

  getVectorStoreId(): string | null {
    return this.vectorStoreId;
  }

  hasVectorStore(): boolean {
    return this.vectorStoreId != null;
  }

  addFileId(id: string): void {
    this.fileIds.push(id);
  }

  getFileIds(): string[] {
    return [...this.fileIds];
  }
}
