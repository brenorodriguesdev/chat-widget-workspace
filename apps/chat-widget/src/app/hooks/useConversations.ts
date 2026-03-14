import { useCallback } from 'react';
import { useChatWidgetContext } from './useChatWidgetContext';
import * as conversationsService from '../services/conversations.service';
import type { Conversation } from '../types/conversation';

export function useConversations() {
  const {
    state,
    setActiveConversation,
    loadConversations,
    loadMessages,
    setLoading,
    createConversation: addConversationToState,
  } = useChatWidgetContext();

  const createConversation = useCallback(async (): Promise<Conversation> => {
    setLoading(true);
    try {
      const conv = await conversationsService.createConversation(
        state.config.tenantId,
        state.config.secretId
      );
      addConversationToState(conv);
      setActiveConversation(conv);
      loadMessages([]);
      return conv;
    } finally {
      setLoading(false);
    }
  }, [
    state.config.tenantId,
    state.config.secretId,
    addConversationToState,
    setActiveConversation,
    loadMessages,
    setLoading,
  ]);

  const listConversations = useCallback(async (): Promise<Conversation[]> => {
    setLoading(true);
    try {
      const list = await conversationsService.listConversations();
      loadConversations(list);
      return list;
    } finally {
      setLoading(false);
    }
  }, [loadConversations, setLoading]);

  return {
    conversations: state.conversations,
    activeConversation: state.activeConversation,
    setActiveConversation,
    createConversation,
    listConversations,
    loading: state.loading,
  };
}
