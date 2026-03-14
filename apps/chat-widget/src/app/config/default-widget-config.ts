import type { WidgetConfig } from '../types/widget';

export const defaultWidgetConfig: WidgetConfig = {
  apiBaseUrl: '/api',
  title: 'PDF Chat',
  subtitle: 'Ask me anything about your document',
  defaultOpen: true,
  allowFileAttachments: true,
  allowAudioMessages: true,
  theme: {
    primaryColor: '#2563eb',
    borderRadius: '12px',
  },
};
