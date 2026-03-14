import { useContext } from 'react';
import { ChatWidgetContext } from '../context/chat-widget.context';

export function useChatWidgetContext() {
  const ctx = useContext(ChatWidgetContext);
  if (!ctx) {
    throw new Error('useChatWidgetContext must be used within ChatWidgetProvider');
  }
  return ctx;
}
