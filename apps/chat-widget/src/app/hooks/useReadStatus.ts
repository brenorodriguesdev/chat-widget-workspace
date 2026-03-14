import { useCallback } from 'react';
import { useChatWidgetContext } from './useChatWidgetContext';
import * as messagesService from '../services/messages.service';
import type { Message } from '../types/message';

export function useReadStatus() {
  const { state, dispatch } = useChatWidgetContext();

  const markAsRead = useCallback(async (messageId: string): Promise<Message | null> => {
    try {
      const updated = await messagesService.markMessageRead(messageId);
      const messages = state.messages.map((m) =>
        m.id === messageId ? updated : m
      );
      dispatch({ type: 'SET_MESSAGES', payload: messages });
      return updated;
    } catch {
      return null;
    }
  }, [state.messages, dispatch]);

  const isRead = useCallback(
    (message: Message): boolean => {
      return message.isRead === true;
    },
    []
  );

  return {
    markAsRead,
    isRead,
    messages: state.messages,
  };
}
