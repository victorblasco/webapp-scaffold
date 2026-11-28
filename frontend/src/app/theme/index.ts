// The app's three colours, set by bin/create-app (or edit theme.json by hand).
// Each is a Tailwind palette name ("indigo") or a full 50–950 scale of hex
// values. Tailwind exposes them as `primary-*`, `secondary-*` and `base-*`
// (tailwind.config.ts); THEME is for the few places that need raw hex (SVG, loader).
import colors from 'tailwindcss/colors';
import theme from './theme.json';

export type Scale = Record<'50' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | '950', string>;

function resolve(color: string | Scale): Scale {
  if (typeof color !== 'string') return color;
  const scale = (colors as unknown as Record<string, Scale>)[color];
  if (!scale) throw new Error(`theme.json: "${color}" is not a Tailwind colour`);
  return scale;
}

export const THEME = {
  primary: resolve(theme.primary),
  secondary: resolve(theme.secondary),
  base: resolve(theme.base),
};
