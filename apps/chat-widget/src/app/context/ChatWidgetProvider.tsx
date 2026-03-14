import React, { useCallback, useMemo, useReducer } from 'react';
import type { Message } from '../types/message';
import type { Conversation } from '../types/conversation';
import type { WidgetConfig } from '../types/widget';
import type { WidgetThemeConfig } from '../types/theme';
import {
  chatWidgetReducer,
  initialChatWidgetState,
  type ChatWidgetAction,
} from './chat-widget.reducer';
import { ChatWidgetContext } from './chat-widget.context';
import { mergeWidgetConfig } from '../config/widget-config';

interface ChatWidgetProviderProps {
  children: React.ReactNode;
  config?: Partial<WidgetConfig>;
}

export function ChatWidgetProvider({ children, config: configOverrides }: ChatWidgetProviderProps) {
  const config = useMemo(() => mergeWidgetConfig(configOverrides), [configOverrides]);
  const [state, dispatch] = useReducer(chatWidgetReducer, {
    ...initialChatWidgetState,
    config,
    widgetOpen: config.defaultOpen ?? true,
  });

  const addMessage = useCallback((message: Message) => {
    dispatch({ type: 'ADD_MESSAGE', payload: message });
  }, []);

  const setMessages = useCallback((messages: Message[]) => {
    dispatch({ type: 'SET_MESSAGES', payload: messages });
  }, []);

  const createConversation = useCallback((conv: Conversation) => {
    dispatch({ type: 'SET_ACTIVE_CONVERSATION', payload: conv });
    dispatch({ type: 'SET_MESSAGES', payload: [] });
    dispatch({
      type: 'SET_CONVERSATIONS',
      payload: [conv],
    });
  }, []);

  const setActiveConversation = useCallback((conv: Conversation | null) => {
    dispatch({ type: 'SET_ACTIVE_CONVERSATION', payload: conv });
    dispatch({ type: 'SET_MESSAGES', payload: [] });
  }, []);

  const loadConversations = useCallback((convs: Conversation[]) => {
    dispatch({ type: 'SET_CONVERSATIONS', payload: convs });
  }, []);

  const loadMessages = useCallback((msgs: Message[]) => {
    dispatch({ type: 'SET_MESSAGES', payload: msgs });
  }, []);

  const setLoading = useCallback((loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  }, []);

  const setSending = useCallback((sending: boolean) => {
    dispatch({ type: 'SET_SENDING', payload: sending });
  }, []);

  const toggleCollapse = useCallback(() => {
    const expanding = state.widgetCollapsed;
    dispatch({ type: 'SET_WIDGET_COLLAPSED', payload: !state.widgetCollapsed });
    if (expanding) dispatch({ type: 'CLEAR_UNREAD' });
  }, [state.widgetCollapsed]);

  const closeWidget = useCallback(() => {
    dispatch({ type: 'SET_WIDGET_OPEN', payload: false });
  }, []);

  const openWidget = useCallback(() => {
    dispatch({ type: 'SET_WIDGET_OPEN', payload: true });
    dispatch({ type: 'CLEAR_UNREAD' });
  }, []);

  const incrementUnread = useCallback((preview?: string) => {
    dispatch({ type: 'INCREMENT_UNREAD', payload: { preview } });
  }, []);

  const clearUnread = useCallback(() => {
    dispatch({ type: 'CLEAR_UNREAD' });
  }, []);

  const markVisibleMessagesAsRead = useCallback(() => {
    dispatch({ type: 'CLEAR_UNREAD' });
  }, []);

  const handleIncomingAssistantMessage = useCallback(
    (message: Message) => {
      if (state.widgetOpen && !state.widgetCollapsed) return;
      const preview =
        message.text?.slice(0, 50)?.trim() ||
        (message.audio ? 'Voice message' : '');
      incrementUnread(preview);
    },
    [state.widgetOpen, state.widgetCollapsed, incrementUnread]
  );

  const setSelectedAttachments = useCallback((files: File[]) => {
    dispatch({ type: 'SET_SELECTED_ATTACHMENTS', payload: files });
  }, []);

  const removeSelectedAttachment = useCallback((index: number) => {
    dispatch({ type: 'REMOVE_SELECTED_ATTACHMENT', payload: index });
  }, []);

  const clearSelectedAttachments = useCallback(() => {
    dispatch({ type: 'CLEAR_SELECTED_ATTACHMENTS' });
  }, []);

  const setRecordedAudio = useCallback((blob: Blob | null) => {
    dispatch({ type: 'SET_RECORDED_AUDIO', payload: blob });
  }, []);

  const clearRecordedAudio = useCallback(() => {
    dispatch({ type: 'SET_RECORDED_AUDIO', payload: null });
  }, []);

  const updateConfig = useCallback((patch: Partial<WidgetConfig>) => {
    dispatch({ type: 'UPDATE_CONFIG', payload: patch });
  }, []);

  const updateTheme = useCallback((theme: Partial<WidgetThemeConfig>) => {
    dispatch({ type: 'UPDATE_THEME', payload: theme });
  }, []);

  const value = useMemo<React.ContextType<typeof ChatWidgetContext>>(
    () => ({
      state,
      dispatch,
      addMessage,
      setMessages,
      createConversation,
      setActiveConversation,
      loadConversations,
      loadMessages,
      setLoading,
      setSending,
      toggleCollapse,
      closeWidget,
      openWidget,
      setSelectedAttachments,
      removeSelectedAttachment,
      clearSelectedAttachments,
      setRecordedAudio,
      clearRecordedAudio,
      updateConfig,
      updateTheme,
      incrementUnread,
      clearUnread,
      markVisibleMessagesAsRead,
      handleIncomingAssistantMessage,
    }),
    [
      state,
      addMessage,
      setMessages,
      createConversation,
      setActiveConversation,
      loadConversations,
      loadMessages,
      setLoading,
      setSending,
      toggleCollapse,
      closeWidget,
      openWidget,
      setSelectedAttachments,
      removeSelectedAttachment,
      clearSelectedAttachments,
      setRecordedAudio,
      clearRecordedAudio,
      updateConfig,
      updateTheme,
      incrementUnread,
      clearUnread,
      markVisibleMessagesAsRead,
      handleIncomingAssistantMessage,
    ]
  );

  return (
    <ChatWidgetContext.Provider value={value}>
      {children}
    </ChatWidgetContext.Provider>
  );
}
