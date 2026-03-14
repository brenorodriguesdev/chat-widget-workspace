import type { WidgetConfig } from '../types/widget';
import { defaultWidgetConfig } from './default-widget-config';

/**
 * Merge external config (e.g. from future window.ChatWidget.init) with defaults.
 */
export function mergeWidgetConfig(overrides?: Partial<WidgetConfig>): WidgetConfig {
  if (!overrides) return { ...defaultWidgetConfig };
  return {
    ...defaultWidgetConfig,
    ...overrides,
    theme: {
      ...defaultWidgetConfig.theme,
      ...overrides.theme,
    },
  };
}
