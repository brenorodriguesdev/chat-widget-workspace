import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../../../components/ui/button';
import { healthCheck } from '../../services/api';
import { uploadPdf } from '../../services/upload.service';
import { cn } from '../../lib/shadcn';

interface PdfUploadPromptProps {
  onUploaded?: () => void;
  className?: string;
}

export function PdfUploadPrompt({ onUploaded, className }: PdfUploadPromptProps) {
  const [ready, setReady] = useState<boolean | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    healthCheck()
      .then((r) => setReady(r.vectorStoreInitialized))
      .catch(() => setReady(false));
  }, []);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || file.type !== 'application/pdf') {
      setError('Please select a PDF file.');
      return;
    }
    setError(null);
    setUploading(true);
    try {
      await uploadPdf(file);
      setReady(true);
      onUploaded?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  if (ready === null) {
    return (
      <div className={cn('flex justify-center py-12', className)}>
        <span className="text-sm text-slate-500">Checking…</span>
      </div>
    );
  }

  if (ready) {
    return (
      <div className={cn('flex flex-col items-center justify-center gap-2 py-12 px-4 text-center', className)}>
        <p className="text-sm font-medium text-slate-700">PDF ready</p>
        <p className="text-xs text-slate-500">Ask anything about your document below.</p>
      </div>
    );
  }

  return (
    <div className={cn('flex flex-col items-center justify-center gap-3 py-12 px-4', className)}>
      <p className="text-sm font-medium text-slate-700">Upload a PDF to get started</p>
      <p className="text-xs text-slate-500 text-center">
        Your document will be indexed so you can ask questions about it.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={handleFile}
        disabled={uploading}
      />
      <Button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
      >
        {uploading ? 'Uploading…' : 'Choose PDF'}
      </Button>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}
