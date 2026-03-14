import React from 'react';
import type { Message } from '../../types/message';
import { UserMessage } from '../user-message/UserMessage';
import { AssistantMessage } from '../assistant-message/AssistantMessage';
import { AudioMessage } from '../audio-message/AudioMessage';

interface MessageItemProps {
  message: Message;
}

export function MessageItem({ message }: MessageItemProps) {
  if (message.role === 'user') {
    if (message.audio && !message.text) {
      return <AudioMessage message={message} />;
    }
    return <UserMessage message={message} />;
  }
  if (message.role === 'assistant' && message.audio) {
    return <AudioMessage message={message} />;
  }
  return <AssistantMessage message={message} />;
}
