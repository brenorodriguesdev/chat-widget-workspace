import React from 'react';
import type { Message } from '../../types/message';
import { MessageItem } from '../message-item/MessageItem';
import { TypingIndicator } from '../typing-indicator/TypingIndicator';
import { EmptyState } from '../empty-state/EmptyState';
import { PdfUploadPrompt } from '../empty-state/PdfUploadPrompt';

interface MessageListProps {
  messages: Message[];
  loading?: boolean;
  showEmpty?: boolean;
  showPdfUpload?: boolean;
}

export function MessageList({
  messages,
  loading,
  showEmpty,
  showPdfUpload,
}: MessageListProps) {
  if (showPdfUpload && messages.length === 0 && !loading) {
    return <PdfUploadPrompt />;
  }
  if (showEmpty && messages.length === 0 && !loading) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3 px-3 py-4">
      {messages.map((msg) => (
        <MessageItem key={msg.id} message={msg} />
      ))}
      {loading && <TypingIndicator />}
    </div>
  );
}
