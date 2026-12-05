import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

/** Concentric horseshoe ANC waves with diagonal slash — Off mode (matches Moto Buds Android app) */
export function AncOffIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* Outer horseshoe arc broken around slash */}
      <path d="M6.4 17.6A7.6 7.6 0 0 1 6.1 7.4" />
      <path d="M9.6 5.4A7.6 7.6 0 0 1 18.8 15.4" />
      {/* Inner horseshoe arc broken around slash */}
      <path d="M9.1 15.7A4.4 4.4 0 0 1 8.6 10.4" />
      <path d="M12.3 8.1A4.4 4.4 0 0 1 16.2 13.5" />
      <circle cx="12" cy="12.6" r="1.45" fill="currentColor" stroke="none" />
      <line x1="4" y1="4" x2="20" y2="20" strokeWidth="1.95" />
    </svg>
  );
}

/** Sun icon — Transparency mode (matches Moto Buds Android app) */
export function AncTransparencyIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="3.9" />
      <line x1="12" y1="3.4" x2="12" y2="5.3" />
      <line x1="12" y1="18.7" x2="12" y2="20.6" />
      <line x1="3.4" y1="12" x2="5.3" y2="12" />
      <line x1="18.7" y1="12" x2="20.6" y2="12" />
      <line x1="5.9" y1="5.9" x2="7.3" y2="7.3" />
      <line x1="16.7" y1="16.7" x2="18.1" y2="18.1" />
      <line x1="18.1" y1="5.9" x2="16.7" y2="7.3" />
      <line x1="7.3" y1="16.7" x2="5.9" y2="18.1" />
    </svg>
  );
}

/** Concentric noise-cancelling horseshoe waves — Noise Cancellation mode (matches Moto Buds Android app) */
export function AncOnIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {/* Outer ~250deg concentric arch */}
      <path d="M6.4 17.6A7.6 7.6 0 1 1 17.6 17.6" />
      {/* Inner ~235deg concentric arch */}
      <path d="M8.9 15.6A4.4 4.4 0 1 1 15.1 15.6" />
      {/* Center dot */}
      <circle cx="12" cy="12.6" r="1.55" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Minimalist left earbud silhouette (angled stem matching Moto Buds Android battery badge) */
export function LeftBudIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M8.2 6.8a3.8 3.8 0 0 1 6.7-1.1c1.6 1.5 1.8 4 .5 5.7l-3.7 7.1a1.55 1.55 0 0 1-2.1.65 1.55 1.55 0 0 1-.65-2.05l2.3-4.7a3.8 3.8 0 0 1-3.05-5.6Z" />
      <path d="M15.4 7.6h1.3a1.4 1.4 0 0 1 0 2.8h-1.1" />
    </svg>
  );
}

/** Minimalist right earbud silhouette (mirrored angled stem matching Moto Buds Android battery badge) */
export function RightBudIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15.8 6.8a3.8 3.8 0 0 0-6.7-1.1c-1.6 1.5-1.8 4-.5 5.7l3.7 7.1a1.55 1.55 0 0 0 2.1.65 1.55 1.55 0 0 0 .65-2.05l-2.3-4.7a3.8 3.8 0 0 0 3.05-5.6Z" />
      <path d="M8.6 7.6H7.3a1.4 1.4 0 0 0 0 2.8h1.1" />
    </svg>
  );
}

/** Minimalist charging case outline */
export function CaseIcon({ size = 21, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4.2" y="5.5" width="15.6" height="13" rx="4.2" />
      <line x1="4.5" y1="10.5" x2="19.5" y2="10.5" />
      <circle cx="12" cy="14.5" r="0.95" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Sound tile waveform icon (5 vertical bars, matching Android Sound tile) */
export function SoundWaveIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
      <line x1="4.5" y1="10" x2="4.5" y2="14" />
      <line x1="8.25" y1="7" x2="8.25" y2="17" />
      <line x1="12" y1="4.5" x2="12" y2="19.5" />
      <line x1="15.75" y1="7" x2="15.75" y2="17" />
      <line x1="19.5" y1="10" x2="19.5" y2="14" />
    </svg>
  );
}

/** Gestures tile open-hand with tap wave (matching Android Gestures tile) */
export function GesturesHandIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 11.5V6.8a1.3 1.3 0 0 0-2.6 0v3.2" />
      <path d="M15.4 10V5.3a1.3 1.3 0 0 0-2.6 0V10" />
      <path d="M12.8 10V6.2a1.3 1.3 0 0 0-2.6 0v6.3" />
      <path d="M10.2 12.5 8.4 10.7a1.35 1.35 0 0 0-1.9 1.9l3.3 4.8a5 5 0 0 0 4.15 2.2h.75A4.6 4.6 0 0 0 19.3 15v-3.5a1.3 1.3 0 0 0-1.3-1.3" />
      <path d="M19.8 4.2a4.6 4.6 0 0 1 1.6 3.5" strokeWidth="1.5" />
    </svg>
  );
}

/** More tile 3x3 rounded dot grid (matching Android More tile) */
export function MoreDotsIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <circle cx="6.5" cy="6.5" r="1.7" />
      <circle cx="12" cy="6.5" r="1.7" />
      <circle cx="17.5" cy="6.5" r="1.7" />
      <circle cx="6.5" cy="12" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="17.5" cy="12" r="1.7" />
      <circle cx="6.5" cy="17.5" r="1.7" />
      <circle cx="12" cy="17.5" r="1.7" />
      <circle cx="17.5" cy="17.5" r="1.7" />
    </svg>
  );
}

/** Clean SOUND BY BOSE italicized logotype badge for Moto Buds+ */
export function SoundByBoseBadge({ className }: { className?: string }) {
  return (
    <div className={className} aria-label="Sound by Bose">
      <svg width="86" height="22" viewBox="0 0 132 34" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text
          x="10"
          y="11"
          fill="#EAEAEF"
          fontFamily="Inter, system-ui, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          fontStyle="italic"
          letterSpacing="1.2"
        >
          SOUND BY
        </text>
        <line x1="12" y1="15.5" x2="124" y2="15.5" stroke="#EAEAEF" strokeWidth="1.1" strokeOpacity="0.65" />
        <text
          x="42"
          y="29"
          fill="#FFFFFF"
          fontFamily="Outfit, Inter, system-ui, sans-serif"
          fontSize="16"
          fontWeight="800"
          fontStyle="italic"
          letterSpacing="2.2"
        >
          BOSE
        </text>
      </svg>
    </div>
  );
}
