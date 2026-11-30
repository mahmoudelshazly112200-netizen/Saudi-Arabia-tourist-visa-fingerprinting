import React from 'react';
import { NashkaIcon, NashkaIconComponent } from './NashkaIcon';

export type BadgeIconComponent = NashkaIconComponent;
export type NashkaBadgeSize = 'standard' | 'compact' | 'detailed';

interface NashkaIconBadgeProps {
  icon: NashkaIconComponent;
  size?: NashkaBadgeSize;
  iconSize?: NashkaBadgeSize;
  className?: string;
}

const BADGE_SIZE_CLASSES: Record<NashkaBadgeSize, string> = {
  standard: 'nashka-icon-badge--standard',
  compact: 'nashka-icon-badge--compact',
  detailed: 'nashka-icon-badge--standard',
};

/**
 * NashkaIconBadge
 * Signature Nashka Dual-Ring Circular Emblem:
 * - Inner light radial cushion framed by subtle Royal Blue hairline
 * - Outer Gold perimeter border (#D5A43B)
 * - Two-tone Royal Blue & Gold architectural SVG artwork
 */
export function NashkaIconBadge({
  icon,
  size = 'standard',
  iconSize,
  className = '',
}: NashkaIconBadgeProps) {
  return (
    <span
      aria-hidden="true"
      className={`nashka-icon-badge ${BADGE_SIZE_CLASSES[size]} ${className}`}
    >
      <span className="nashka-icon-badge-inner" />
      <NashkaIcon icon={icon} size={iconSize ?? size} className="relative z-10" />
    </span>
  );
}
