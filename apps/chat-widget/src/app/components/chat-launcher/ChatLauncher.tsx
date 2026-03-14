import React from 'react';
import { useChatWidgetContext } from '../../hooks/useChatWidgetContext';
import { NotificationBadge } from '../notification-badge/NotificationBadge';
import { cn } from '../../lib/shadcn';

interface ChatLauncherProps {
  className?: string;
  /** Optional title for accessibility. */
  title?: string;
}

/**
 * Floating launcher button shown when the chat widget is closed.
 * Prepared for future embeddable use (e.g. target container, theme from init).
 */
export function ChatLauncher({ className, title = 'Open chat' }: ChatLauncherProps) {
  const { openWidget, state } = useChatWidgetContext();
  const unreadCount = state.unreadCount;
  const hasUnread = unreadCount > 0;

  return (
    <button
      type="button"
      onClick={openWidget}
      className={cn(
        'fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full shadow-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors',
        className
      )}
      aria-label={title}
      title={title}
    >
      <span className="relative inline-flex">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        {hasUnread && (
          <span className="absolute -top-1 -right-1">
            <NotificationBadge count={unreadCount} compact />
          </span>
        )}
      </span>
    </button>
  );
}
