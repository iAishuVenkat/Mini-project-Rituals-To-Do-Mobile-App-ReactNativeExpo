import { ColorPrimary, ColorSecondary, ColorAccent } from './tokens';

type Theme = 'light' | 'dark';

/**
 * Returns a resolver that picks the correct value for the current theme.
 * Usage:
 *   const { resolve } = useThemeTokens(theme);
 *   const bg = resolve(ColorSecondary[100]); // '#F2F2F7' in light, '#1C1C1E' in dark
 */
export function useThemeTokens(theme: Theme) {
  function resolve(token: { light: string; dark: string }): string {
    return token[theme];
  }

  return { theme, resolve, ColorPrimary, ColorSecondary, ColorAccent };
}
