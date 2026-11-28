import { useId } from 'react';
import { APP_NAME } from 'constants/app';
import { THEME } from 'theme';

// Placeholder mark: the app's initial on the primary → secondary gradient. Swap for your own
// artwork (e.g. next/image with /logo.png) once the app has one.
export function Logo({ size = 110 }: { size?: number }) {
  const initial = APP_NAME.trim().charAt(0).toUpperCase();
  // Unique per instance: with a shared id, a copy inside a hidden (display:none)
  // parent — the mobile bar on desktop — would leave the others without a fill.
  const gradientId = useId();

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={APP_NAME}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={THEME.primary[500]} />
          <stop offset="100%" stopColor={THEME.secondary[500]} />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="92" height="92" rx="24" fill={`url(#${gradientId})`} />
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Noto Sans, sans-serif"
        fontWeight="700"
        fontSize="52"
        fill="#ffffff"
      >
        {initial}
      </text>
    </svg>
  );
}
