export type MessageStatus =
  | 'pending'
  | 'sending'
  | 'sent'
  | 'delivered'
  | 'read'
  | 'error';

export interface AttachmentMetadata {
  id: string;
  name: string;
  type: string;
  size?: number;
  url?: string;
}

export interface AudioMetadata {
  id: string;
  durationSeconds?: number;
  url?: string;
  mimeType?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  attachments?: AttachmentMetadata[];
  audio?: AudioMetadata;
  status?: MessageStatus;
  readAt?: string | null;
  isRead?: boolean;
}
