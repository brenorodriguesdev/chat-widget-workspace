import { useChatWidgetContext } from './useChatWidgetContext';

/**
 * Notification state and helpers for unread assistant messages
 * when the widget is minimized or closed.
 */
export function useNotifications() {
  const {
    state,
    incrementUnread,
    clearUnread,
    markVisibleMessagesAsRead,
    handleIncomingAssistantMessage,
  } = useChatWidgetContext();

  return {
    unreadCount: state.unreadCount,
    hasUnread: state.unreadCount > 0,
    lastUnreadMessagePreview: state.lastUnreadMessagePreview,
    incrementUnread,
    clearUnread,
    markVisibleMessagesAsRead,
    handleIncomingAssistantMessage,
  };
}
