import React from 'react';
import { Button } from '../../../components/ui/button';
import { formatFileSize } from '../../utils/file';
import { cn } from '../../lib/shadcn';

interface FileAttachmentPreviewProps {
  files: File[];
  onRemove: (index: number) => void;
  className?: string;
}

export function FileAttachmentPreview({
  files,
  onRemove,
  className,
}: FileAttachmentPreviewProps) {
  if (files.length === 0) return null;

  return (
    <div
      className={cn(
        'flex flex-wrap gap-2 p-2 border-t border-slate-200 bg-slate-50',
        className
      )}
    >
      {files.map((file, i) => (
        <div
          key={`${file.name}-${i}`}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs"
        >
          <span className="text-slate-700 truncate max-w-[120px]">
            {file.name}
          </span>
          <span className="text-slate-400">{formatFileSize(file.size)}</span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-6 w-6"
            onClick={() => onRemove(i)}
            aria-label="Remove attachment"
          >
            ×
          </Button>
        </div>
      ))}
    </div>
  );
}
