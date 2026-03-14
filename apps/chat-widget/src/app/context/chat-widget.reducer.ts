import type { Conversation } from '../types/conversation';
import type { Message } from '../types/message';
import type { WidgetConfig } from '../types/widget';
import type { WidgetThemeConfig } from '../types/theme';

export type ChatWidgetAction =
  | { type: 'SET_ACTIVE_CONVERSATION'; payload: Conversation | null }
  | { type: 'SET_CONVERSATIONS'; payload: Conversation[] }
  | { type: 'SET_MESSAGES'; payload: Message[] }
  | { type: 'ADD_MESSAGE'; payload: Message }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_SENDING'; payload: boolean }
  | { type: 'SET_UPLOAD_PROGRESS'; payload: number | null }
  | { type: 'SET_SELECTED_ATTACHMENTS'; payload: File[] }
  | { type: 'REMOVE_SELECTED_ATTACHMENT'; payload: number }
  | { type: 'CLEAR_SELECTED_ATTACHMENTS' }
  | { type: 'SET_RECORDED_AUDIO'; payload: Blob | null }
  | { type: 'SET_WIDGET_OPEN'; payload: boolean }
  | { type: 'SET_WIDGET_COLLAPSED'; payload: boolean }
  | { type: 'UPDATE_CONFIG'; payload: Partial<WidgetConfig> }
  | { type: 'UPDATE_THEME'; payload: Partial<WidgetThemeConfig> }
  | { type: 'INCREMENT_UNREAD'; payload: { preview?: string } }
  | { type: 'CLEAR_UNREAD' };

export interface ChatWidgetState {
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
  config: WidgetConfig;
  /** Number of assistant messages received while widget was minimized/closed. */
  unreadCount: number;
  /** Preview of last unread assistant message (e.g. first 50 chars). */
  lastUnreadMessagePreview: string | null;
}

const defaultConfig: WidgetConfig = {
  apiBaseUrl: '/api',
  title: 'PDF Chat',
  subtitle: 'Ask me anything',
  defaultOpen: true,
  allowFileAttachments: true,
  allowAudioMessages: true,
};

export const initialChatWidgetState: ChatWidgetState = {
  activeConversation: null,
  conversations: [],
  messages: [],
  loading: false,
  sending: false,
  uploadProgress: null,
  selectedAttachments: [],
  recordedAudio: null,
  widgetOpen: defaultConfig.defaultOpen ?? true,
  widgetCollapsed: false,
  config: defaultConfig,
  unreadCount: 0,
  lastUnreadMessagePreview: null,
};

export function chatWidgetReducer(
  state: ChatWidgetState,
  action: ChatWidgetAction
): ChatWidgetState {
  switch (action.type) {
    case 'SET_ACTIVE_CONVERSATION':
      return { ...state, activeConversation: action.payload };
    case 'SET_CONVERSATIONS':
      return { ...state, conversations: action.payload };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_SENDING':
      return { ...state, sending: action.payload };
    case 'SET_UPLOAD_PROGRESS':
      return { ...state, uploadProgress: action.payload };
    case 'SET_SELECTED_ATTACHMENTS':
      return { ...state, selectedAttachments: action.payload };
    case 'REMOVE_SELECTED_ATTACHMENT':
      return {
        ...state,
        selectedAttachments: state.selectedAttachments.filter((_, i) => i !== action.payload),
      };
    case 'CLEAR_SELECTED_ATTACHMENTS':
      return { ...state, selectedAttachments: [] };
    case 'SET_RECORDED_AUDIO':
      return { ...state, recordedAudio: action.payload };
    case 'SET_WIDGET_OPEN':
      return { ...state, widgetOpen: action.payload };
    case 'SET_WIDGET_COLLAPSED':
      return { ...state, widgetCollapsed: action.payload };
    case 'UPDATE_CONFIG':
      return {
        ...state,
        config: { ...state.config, ...action.payload },
      };
    case 'UPDATE_THEME':
      return {
        ...state,
        config: {
          ...state.config,
          theme: { ...state.config.theme, ...action.payload },
        },
      };
    case 'INCREMENT_UNREAD':
      return {
        ...state,
        unreadCount: state.unreadCount + 1,
        lastUnreadMessagePreview: action.payload.preview ?? state.lastUnreadMessagePreview,
      };
    case 'CLEAR_UNREAD':
      return {
        ...state,
        unreadCount: 0,
        lastUnreadMessagePreview: null,
      };
    default:
      return state;
  }
}
