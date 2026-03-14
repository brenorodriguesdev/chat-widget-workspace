import React from 'react';
import { Button } from '../../../components/ui/button';
import { NotificationBadge } from '../notification-badge/NotificationBadge';
import { cn } from '../../lib/shadcn';

interface ChatHeaderProps {
  title?: string;
  subtitle?: string;
  logoUrl?: string;
  onCollapse: () => void;
  onClose: () => void;
  collapsed?: boolean;
  unreadCount?: number;
  className?: string;
}

export function ChatHeader({
  title = 'PDF Chat',
  subtitle = 'Ask me anything',
  logoUrl,
  onCollapse,
  onClose,
  collapsed,
  unreadCount = 0,
  className,
}: ChatHeaderProps) {
  return (
    <header
      className={cn(
        'flex items-center gap-3 px-4 py-3 bg-slate-900 text-white rounded-t-2xl shrink-0',
        className
      )}
    >
      {logoUrl && (
        <img
          src={logoUrl}
          alt=""
          className="w-8 h-8 rounded-full object-cover shrink-0"
        />
      )}
      <div className="flex flex-col min-w-0 flex-1">
        <h2 className="font-semibold text-sm truncate">{title}</h2>
        <p className="text-xs text-slate-300 truncate">{subtitle}</p>
      </div>
      {collapsed && unreadCount > 0 && (
        <NotificationBadge count={unreadCount} className="text-[10px] min-w-[20px] h-5" />
      )}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onCollapse}
        className="text-white hover:bg-white/10 shrink-0"
        aria-label={collapsed ? 'Expand' : 'Collapse'}
      >
        {collapsed ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m18 15-6-6-6 6" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6" />
          </svg>
        )}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="text-white hover:bg-white/10 shrink-0"
        aria-label="Close"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </Button>
    </header>
  );
}
