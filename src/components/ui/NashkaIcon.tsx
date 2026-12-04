import React from 'react';

export type NashkaIconComponent = React.ComponentType<{
  className?: string;
  strokeWidth?: number | string;
  role?: string;
  'aria-label'?: string;
  'aria-hidden'?: boolean | 'true' | 'false';
}>;

export type NashkaIconSize = 'sm' | 'md' | 'lg' | 'compact' | 'standard' | 'detailed';
export type NashkaIconTone =
  | 'primary'
  | 'gold'
  | 'white'
  | 'muted'
  | 'black'
  | 'destructive'
  | 'inherit';

interface NashkaIconProps {
  icon: NashkaIconComponent;
  size?: NashkaIconSize;
  tone?: NashkaIconTone;
  strokeWidth?: number;
  label?: string;
  className?: string;
}

const ICON_SIZE_CLASSES: Record<NashkaIconSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-[18px] h-[18px]',
  lg: 'w-[22px] h-[22px]',
  compact: 'w-[18px] h-[18px] sm:w-5 sm:h-5',
  standard: 'w-5 h-5 sm:w-[22px] sm:h-[22px] lg:w-6 lg:h-6',
  detailed: 'w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10',
};

const ICON_TONE_CLASSES: Record<NashkaIconTone, string> = {
  primary: 'text-[#2E2F7F]',
  gold: 'text-[#C9A13B]',
  white: 'text-[#FFFFFF]',
  muted: 'text-[#4B5565]',
  black: 'text-[#161616]',
  destructive: 'text-[#DC3545]',
  inherit: 'text-current',
};

/**
 * NashkaIcon
 * Unified Lucide outline icon wrapper enforcing consistent sizes (16/18/22px),
 * uniform stroke weight (1.75-2px), brand palette tones, and accessibility attributes.
 */
export function NashkaIcon({
  icon: IconComponent,
  size = 'md',
  tone = 'primary',
  strokeWidth = 1.85,
  label,
  className = '',
}: NashkaIconProps) {
  const a11yProps = label
    ? { role: 'img', 'aria-label': label }
    : { 'aria-hidden': 'true' as const };

  return (
    <IconComponent
      className={`shrink-0 ${ICON_TONE_CLASSES[tone]} ${ICON_SIZE_CLASSES[size]} ${className}`}
      strokeWidth={strokeWidth}
      {...a11yProps}
    />
  );
}

export type NashkaIconBoxSize = 'sm' | 'md' | 'lg';
export type NashkaIconBoxTone = 'soft' | 'gold' | 'primary';

interface NashkaIconBoxProps {
  icon: NashkaIconComponent;
  size?: NashkaIconBoxSize;
  iconSize?: NashkaIconSize;
  iconTone?: NashkaIconTone;
  tone?: NashkaIconBoxTone;
  label?: string;
  className?: string;
}

const BOX_SIZE_CLASSES: Record<NashkaIconBoxSize, string> = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10',
  lg: 'w-11 h-11',
};

const BOX_TONE_CLASSES: Record<NashkaIconBoxTone, string> = {
  soft: 'bg-[#F7F8FB] border-[#DFE5EC]',
  gold: 'bg-[#FBF7EC] border-[#E8D6A4]',
  primary: 'bg-[#2E2F7F] border-[#2E2F7F]',
};

const DEFAULT_BOX_ICON_SIZE: Record<NashkaIconBoxSize, NashkaIconSize> = {
  sm: 'sm',
  md: 'md',
  lg: 'lg',
};

/**
 * NashkaIconBox
 * Unified 36-44px rounded icon container (10px radius) with soft background & subtle border.
 */
export function NashkaIconBox({
  icon,
  size = 'sm',
  iconSize,
  iconTone,
  tone = 'soft',
  label,
  className = '',
}: NashkaIconBoxProps) {
  const resolvedIconTone: NashkaIconTone =
    iconTone ?? (tone === 'primary' ? 'white' : 'primary');

  return (
    <span
      className={`inline-flex items-center justify-center rounded-[10px] border shrink-0 select-none ${BOX_SIZE_CLASSES[size]} ${BOX_TONE_CLASSES[tone]} ${className}`}
      aria-hidden={label ? undefined : 'true'}
    >
      <NashkaIcon
        icon={icon}
        size={iconSize ?? DEFAULT_BOX_ICON_SIZE[size]}
        tone={resolvedIconTone}
        label={label}
      />
    </span>
  );
}
