import { api } from './api';

export interface UploadPdfResponse {
  vectorStoreId: string;
  fileId: string;
}

export async function uploadPdf(file: File): Promise<UploadPdfResponse> {
  const form = new FormData();
  form.append('file', file);
  const base = (import.meta as unknown as { env?: { VITE_API_BASE_URL?: string } }).env?.VITE_API_BASE_URL ?? '/api';
  const url = `${base}/upload-pdf`;
  const res = await fetch(url, {
    method: 'POST',
    body: form,
  });
  if (!res.ok) {
    const err = await res.text();
    let message = err;
    try {
      const j = JSON.parse(err);
      message = j.message ?? err;
    } catch {
      //
    }
    throw new Error(message);
  }
  return res.json() as Promise<UploadPdfResponse>;
}
