import React from 'react';
import { ChatShell } from '../chat-shell/ChatShell';
import { ChatLauncher } from '../chat-launcher/ChatLauncher';
import { useChatWidgetContext } from '../../hooks/useChatWidgetContext';
import { cn } from '../../lib/shadcn';

interface ChatWidgetProps {
  className?: string;
}

/**
 * Top-level chat widget container. Ready for future embeddable use
 * (target, tenantId, secretId, theme from window.ChatWidget.init).
 * When closed, shows ChatLauncher with unread badge; when open, shows ChatShell.
 */
export function ChatWidget({ className }: ChatWidgetProps) {
  const { state } = useChatWidgetContext();

  return (
    <>
      {!state.widgetOpen && (
        <ChatLauncher title={state.config.title ?? 'Open chat'} />
      )}
      {state.widgetOpen && (
        <div
          className={cn(
            'fixed bottom-6 right-6 z-50 flex flex-col items-end',
            className
          )}
          role="dialog"
          aria-label="Chat widget"
        >
          <ChatShell />
        </div>
      )}
    </>
  );
}
