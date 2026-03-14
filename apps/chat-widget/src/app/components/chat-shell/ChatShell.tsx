import React from 'react';
import { ChatHeader } from '../chat-header/ChatHeader';
import { ChatBody } from '../chat-body/ChatBody';
import { ChatFooter } from '../chat-footer/ChatFooter';
import { useChatWidgetContext } from '../../hooks/useChatWidgetContext';
import { cn } from '../../lib/shadcn';

export function ChatShell() {
  const { state, toggleCollapse, closeWidget } = useChatWidgetContext();
  const collapsed = state.widgetCollapsed;
  const config = state.config;

  return (
    <div
      className={cn(
        'flex flex-col w-full max-w-md h-[520px] md:h-[600px] bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden',
        collapsed && 'h-auto max-h-[60px]'
      )}
    >
      <ChatHeader
        title={config.title}
        subtitle={config.subtitle}
        logoUrl={config.logoUrl}
        onCollapse={toggleCollapse}
        onClose={closeWidget}
        collapsed={collapsed}
        unreadCount={state.unreadCount}
      />
      {!collapsed && (
        <>
          <ChatBody />
          <ChatFooter />
        </>
      )}
    </div>
  );
}
