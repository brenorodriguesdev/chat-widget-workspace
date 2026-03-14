import { createContext } from 'react';
import type { ChatWidgetAction, ChatWidgetState } from './chat-widget.reducer';

export interface ChatWidgetContextValue {
  state: ChatWidgetState;
  dispatch: React.Dispatch<ChatWidgetAction>;
  addMessage: (message: import('../types/message').Message) => void;
  setMessages: (messages: import('../types/message').Message[]) => void;
  createConversation: (conv: import('../types/conversation').Conversation) => void;
  setActiveConversation: (conv: import('../types/conversation').Conversation | null) => void;
  loadConversations: (convs: import('../types/conversation').Conversation[]) => void;
  loadMessages: (msgs: import('../types/message').Message[]) => void;
  setLoading: (loading: boolean) => void;
  setSending: (sending: boolean) => void;
  toggleCollapse: () => void;
  closeWidget: () => void;
  openWidget: () => void;
  setSelectedAttachments: (files: File[]) => void;
  removeSelectedAttachment: (index: number) => void;
  clearSelectedAttachments: () => void;
  setRecordedAudio: (blob: Blob | null) => void;
  clearRecordedAudio: () => void;
  updateConfig: (config: Partial<import('../types/widget').WidgetConfig>) => void;
  updateTheme: (theme: Partial<import('../types/theme').WidgetThemeConfig>) => void;
  /** Notification: increment unread (e.g. new assistant message while widget hidden). */
  incrementUnread: (preview?: string) => void;
  /** Notification: clear unread when user opens/expands widget. */
  clearUnread: () => void;
  /** Mark messages currently visible as read (e.g. when widget becomes visible). */
  markVisibleMessagesAsRead: () => void;
  /** Call when an assistant message arrives; bumps unread only if widget is minimized/closed. */
  handleIncomingAssistantMessage: (message: import('../types/message').Message) => void;
}

export const ChatWidgetContext = createContext<ChatWidgetContextValue | null>(null);
