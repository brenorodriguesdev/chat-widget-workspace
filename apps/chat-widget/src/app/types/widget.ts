import type { WidgetThemeConfig } from './theme';

export interface WidgetConfig {
  tenantId?: string;
  secretId?: string;
  apiBaseUrl: string;
  title?: string;
  subtitle?: string;
  logoUrl?: string;
  defaultOpen?: boolean;
  allowFileAttachments?: boolean;
  allowAudioMessages?: boolean;
  theme?: WidgetThemeConfig;
}
