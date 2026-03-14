import React from 'react';
import type { Message } from '../../types/message';
import { formatMessageTime } from '../../utils/date';
import { cn } from '../../lib/shadcn';

interface AssistantMessageProps {
  message: Message;
  className?: string;
}

export function AssistantMessage({ message, className }: AssistantMessageProps) {
  return (
    <div className={cn('flex justify-start', className)}>
      <div className="flex flex-col items-start gap-0.5 max-w-[85%]">
        <div className="rounded-2xl rounded-tl-sm px-4 py-2 bg-slate-100 text-slate-800 text-sm">
          {message.text}
        </div>
        <span className="text-[10px] text-slate-400">
          {formatMessageTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
}
