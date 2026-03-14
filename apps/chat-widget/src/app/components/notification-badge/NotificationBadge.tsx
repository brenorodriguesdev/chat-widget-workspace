import React from 'react';
import { cn } from '../../lib/shadcn';

interface NotificationBadgeProps {
  count: number;
  className?: string;
  /** Compact: show dot only when count > 0; otherwise show number (capped). */
  compact?: boolean;
}

const MAX_DISPLAY = 99;

export function NotificationBadge({
  count,
  className,
  compact = false,
}: NotificationBadgeProps) {
  if (count <= 0) return null;

  const display = count > MAX_DISPLAY ? `${MAX_DISPLAY}+` : String(count);

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-red-500 text-white font-medium shrink-0',
        compact
          ? 'min-w-[8px] h-2 text-[10px] px-1'
          : 'min-w-[18px] h-[18px] text-xs px-1.5',
        className
      )}
      aria-label={`${count} unread message${count !== 1 ? 's' : ''}`}
    >
      {compact ? (count > MAX_DISPLAY ? `${MAX_DISPLAY}+` : display) : display}
    </span>
  );
}
