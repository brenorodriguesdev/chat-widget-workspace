import React from 'react';
import type { Message } from '../../types/message';
import { formatMessageTime } from '../../utils/date';
import { ReadStatusIndicator } from '../read-status-indicator/ReadStatusIndicator';
import { cn } from '../../lib/shadcn';

interface UserMessageProps {
  message: Message;
  className?: string;
}

export function UserMessage({ message, className }: UserMessageProps) {
  return (
    <div className={cn('flex justify-end', className)}>
      <div className="flex flex-col items-end gap-0.5 max-w-[85%]">
        <div className="rounded-2xl rounded-tr-sm px-4 py-2 bg-blue-600 text-white text-sm">
          {message.text}
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-slate-400">
            {formatMessageTime(message.createdAt)}
          </span>
          {message.role === 'user' && (
            <ReadStatusIndicator
              status={message.status}
              isRead={message.isRead}
              readAt={message.readAt}
            />
          )}
        </div>
      </div>
    </div>
  );
}
