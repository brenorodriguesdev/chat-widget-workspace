import { useCallback } from 'react';
import { useChatWidgetContext } from './useChatWidgetContext';
import * as messagesService from '../services/messages.service';

export function useMessages() {
  const { state, loadMessages, setLoading } = useChatWidgetContext();

  const fetchMessages = useCallback(
    async (conversationId: string) => {
      if (!conversationId) {
        loadMessages([]);
        return [];
      }
      setLoading(true);
      try {
        const list = await messagesService.listMessages(conversationId);
        loadMessages(list);
        return list;
      } finally {
        setLoading(false);
      }
    },
    [loadMessages, setLoading]
  );

  return {
    messages: state.messages,
    loadMessages: fetchMessages,
  };
}
