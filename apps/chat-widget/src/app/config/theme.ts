import type { WidgetThemeConfig } from '../types/theme';

const DEFAULT_THEME: Required<WidgetThemeConfig> = {
  primaryColor: '#2563eb',
  secondaryColor: '#64748b',
  backgroundColor: '#ffffff',
  surfaceColor: '#f8fafc',
  textColor: '#0f172a',
  mutedTextColor: '#64748b',
  borderColor: '#e2e8f0',
  userMessageBg: '#2563eb',
  assistantMessageBg: '#f1f5f9',
  headerBg: '#0f172a',
  headerTextColor: '#f8fafc',
  inputBg: '#ffffff',
  inputTextColor: '#0f172a',
  borderRadius: '12px',
  shadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)',
};

export function resolveTheme(theme?: Partial<WidgetThemeConfig>): Required<WidgetThemeConfig> {
  if (!theme) return DEFAULT_THEME;
  return { ...DEFAULT_THEME, ...theme };
}
