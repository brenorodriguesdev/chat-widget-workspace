import React from 'react';
import type { MessageStatus } from '../../types/message';
import { cn } from '../../lib/shadcn';

interface ReadStatusIndicatorProps {
  status?: MessageStatus;
  isRead?: boolean;
  readAt?: string | null;
  className?: string;
}

export function ReadStatusIndicator({
  status,
  isRead,
  className,
}: ReadStatusIndicatorProps) {
  if (isRead) {
    return (
      <span
        className={cn('text-[10px] text-slate-400', className)}
        title="Read"
      >
        Read
      </span>
    );
  }
  if (status === 'sent' || status === 'delivered') {
    return (
      <span
        className={cn('text-[10px] text-slate-400', className)}
        title="Sent"
      >
        Sent
      </span>
    );
  }
  if (status === 'sending' || status === 'pending') {
    return (
      <span
        className={cn('text-[10px] text-slate-400', className)}
        title="Sending"
      >
        Sending…
      </span>
    );
  }
  if (status === 'error') {
    return (
      <span
        className={cn('text-[10px] text-red-500', className)}
        title="Failed"
      >
        Failed
      </span>
    );
  }
  return null;
}
