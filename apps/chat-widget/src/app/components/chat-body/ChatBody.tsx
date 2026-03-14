import React, { useEffect, useRef } from 'react';
import { ScrollArea } from '../../../components/ui/scroll-area';
import { MessageList } from '../message-list/MessageList';
import { useChatWidgetContext } from '../../hooks/useChatWidgetContext';
import { useMessages } from '../../hooks/useMessages';

export function ChatBody() {
  const { state } = useChatWidgetContext();
  const { loadMessages } = useMessages();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.activeConversation?.id) {
      loadMessages(state.activeConversation.id);
    } else {
      loadMessages('');
    }
  }, [state.activeConversation?.id, loadMessages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [state.messages.length]);

  const showPdfUpload =
    state.messages.length === 0 &&
    !state.loading &&
    !state.sending &&
    state.activeConversation == null;

  return (
    <ScrollArea
      ref={scrollRef}
      className="flex-1 min-h-0 overflow-y-auto"
    >
      <MessageList
        messages={state.messages}
        loading={state.sending}
        showEmpty={!state.loading && state.messages.length === 0}
        showPdfUpload={showPdfUpload}
      />
    </ScrollArea>
  );
}
