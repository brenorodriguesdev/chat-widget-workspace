import React from 'react';
import { cn } from '../../lib/shadcn';

interface EmptyStateProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

export function EmptyState({
  className,
  title = 'Start a conversation',
  subtitle = 'Upload a PDF, then ask anything about it.',
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center gap-2 py-12 px-4 text-center',
        className
      )}
    >
      <p className="text-sm font-medium text-slate-700">{title}</p>
      <p className="text-xs text-slate-500">{subtitle}</p>
    </div>
  );
}
