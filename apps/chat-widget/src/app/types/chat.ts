import type { Message } from './message';
import type { Conversation } from './conversation';

export interface ChatState {
  activeConversation: Conversation | null;
  conversations: Conversation[];
  messages: Message[];
  loading: boolean;
  sending: boolean;
  uploadProgress: number | null;
  selectedAttachments: File[];
  recordedAudio: Blob | null;
  widgetOpen: boolean;
  widgetCollapsed: boolean;
}
