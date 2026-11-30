import React, { useId } from 'react';

export type NashkaFlowVariant =
  | 'golden-arc'
  | 'royal-wave'
  | 'flight-trail'
  | 'horizon-skyline';

interface NashkaFlowDividerProps {
  variant: NashkaFlowVariant;
  fromColor: string;
  toColor: string;
  mirror?: boolean;
}

export function NashkaFlowDivider({
  variant,
  fromColor,
  toColor,
  mirror = false,
}: NashkaFlowDividerProps) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const isFooterTarget =
    toColor.toUpperCase() === '#13186D' ||
    toColor.toUpperCase() === '#0E134F' ||
    toColor.toUpperCase() === '#10145F';

  return (
    <div
      aria-hidden="true"
      data-flow-variant={variant}
      data-flow-mirror={mirror ? 'true' : 'false'}
      style={{ backgroundColor: fromColor }}
      className={`nashka-flow-divider nashka-flow-divider--${variant} ${
        mirror ? 'nashka-flow-divider--mirror' : ''
      } ${isFooterTarget ? 'nashka-flow-divider--footer' : ''}`}
    >
      {/* Gentle, whisper-light architectural curve transitions */}
      {variant === 'golden-arc' && (
        <svg
          className="nashka-flow-svg nashka-flow-svg--stretch"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 24 C420 50, 960 6, 1440 30 L1440 56 L0 56 Z"
            fill={toColor}
          />
          <path
            className="nashka-flow-gold-stroke"
            d="M0 24 C420 50, 960 6, 1440 30"
            stroke={`url(#nashkaSoftLine-${uid})`}
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`nashkaSoftLine-${uid}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D6AD55" stopOpacity="0.06" />
              <stop offset="50%" stopColor="#D6AD55" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#D6AD55" stopOpacity="0.06" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {variant === 'royal-wave' && (
        <svg
          className="nashka-flow-svg nashka-flow-svg--stretch"
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {!isFooterTarget && (
            <path
              className="nashka-flow-wave-mist"
              d="M0 16 C420 54, 960 10, 1440 38 L1440 64 L0 64 Z"
              fill="#C5E5FF"
              fillOpacity="0.22"
            />
          )}
          <path
            d="M0 24 C420 56, 980 14, 1440 42 L1440 64 L0 64 Z"
            fill={toColor}
          />
          <path
            className="nashka-flow-gold-stroke"
            d="M0 24 C420 56, 980 14, 1440 42"
            stroke={`url(#nashkaWaveSoft-${uid})`}
            strokeWidth={isFooterTarget ? '1.5' : '1.15'}
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`nashkaWaveSoft-${uid}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D6AD55" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#D6AD55" stopOpacity={isFooterTarget ? '0.52' : '0.28'} />
              <stop offset="100%" stopColor="#D6AD55" stopOpacity="0.08" />
            </linearGradient>
          </defs>
        </svg>
      )}

      {(variant === 'flight-trail' || variant === 'horizon-skyline') && (
        <svg
          className="nashka-flow-svg nashka-flow-svg--stretch"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 34 C460 10, 960 48, 1440 22 L1440 56 L0 56 Z"
            fill={toColor}
          />
          <path
            className="nashka-flow-gold-stroke"
            d="M0 34 C460 10, 960 48, 1440 22"
            stroke={`url(#nashkaHorizonSoft-${uid})`}
            strokeWidth="1.15"
            vectorEffect="non-scaling-stroke"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`nashkaHorizonSoft-${uid}`} x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C5E5FF" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#C5E5FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#C5E5FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </div>
  );
}
