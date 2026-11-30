import React from 'react';
import { Link } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { NashkaIcon, NashkaIconComponent, NashkaIconSize } from './NashkaIcon';

export type ButtonVariant =
  | 'primary'
  | 'gold'
  | 'darkGlass'
  | 'secondary'
  | 'ghost'
  | 'whatsapp'
  | 'destructive'
  | 'white'
  | 'outline';

export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  leadingIcon?: NashkaIconComponent;
  trailingIcon?: NashkaIconComponent;
  leadingIconClassName?: string;
  trailingIconClassName?: string;
  children: React.ReactNode;
  className?: string;
}

type ActionButtonProps = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    to?: undefined;
    href?: undefined;
  };

type RouterLinkButtonProps = BaseButtonProps & {
  to: string;
  href?: undefined;
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
};

type ExternalLinkButtonProps = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ActionButtonProps | RouterLinkButtonProps | ExternalLinkButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-[#161A8D] text-white hover:bg-[#10145F] active:bg-[#0C104D] border border-transparent shadow-xs focus-visible:outline-[#161A8D]',
  gold:
    'bg-[#DFBA68] text-[#10145F] hover:bg-[#D6AD55] active:bg-[#C99F45] border border-[#C9A45C]/45 shadow-xs focus-visible:outline-[#161A8D]',
  darkGlass:
    'bg-white/[0.1] backdrop-blur-md text-white hover:bg-white/[0.18] active:bg-white/[0.24] border border-white/30 shadow-xs focus-visible:outline-[#D6AD55]',
  secondary:
    'bg-[#C5E5FF]/45 text-[#161A8D] hover:bg-[#C5E5FF]/85 active:bg-[#97C2FA]/45 border border-[#C5E5FF] focus-visible:outline-[#161A8D]',
  ghost:
    'bg-transparent text-[#0B0B0D] hover:text-[#161A8D] hover:bg-[#F4F8FC] active:bg-[#E8EDF4] border border-transparent focus-visible:outline-[#161A8D]',
  whatsapp:
    'bg-[#161A8D] text-white hover:bg-[#10145F] active:bg-[#0C104D] border border-[#D6AD55]/70 shadow-xs focus-visible:outline-[#D6AD55]',
  destructive:
    'bg-[#FDECEE] text-[#DC3545] hover:bg-[#DC3545] hover:text-white active:bg-[#B82534] active:text-white border border-[#DC3545]/35 focus-visible:outline-[#DC3545]',
  white:
    'bg-white text-[#161A8D] hover:bg-[#C5E5FF] active:bg-[#DDE8FF] border border-transparent font-bold shadow-xs focus-visible:outline-[#D6AD55]',
  outline:
    'bg-white text-[#161A8D] border border-[#E8EDF4] hover:border-[#161A8D]/45 hover:bg-[#F4F8FC] active:bg-[#E8EDF4] focus-visible:outline-[#161A8D]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] md:min-h-[var(--btn-h-sm)] px-3.5 py-1.5 text-[13px] md:text-sm font-bold rounded-[var(--radius-btn)] gap-2',
  md: 'min-h-[var(--btn-h-md)] px-5 py-2.5 text-[length:var(--text-btn)] font-bold rounded-[var(--radius-btn)] gap-2',
  lg: 'min-h-[var(--btn-h-lg)] px-6 py-3 text-[length:var(--text-btn)] font-bold rounded-[var(--radius-btn)] gap-2',
};

const buttonIconSizes: Record<ButtonSize, NashkaIconSize> = {
  sm: 'sm',
  md: 'md',
  lg: 'lg',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    isLoading = false,
    disabled = false,
    leadingIcon: LeadingIcon,
    trailingIcon: TrailingIcon,
    leadingIconClassName = '',
    trailingIconClassName = '',
    children,
    className = '',
  } = props;

  const isDisabled = disabled || isLoading;
  const iconSize = buttonIconSizes[size];

  const baseClass = [
    'inline-flex items-center justify-center font-bold transition-colors duration-150',
    'whitespace-nowrap shrink-0 cursor-pointer select-none',
    'focus-visible:outline-2 focus-visible:outline-offset-2',
    'active:translate-y-[0.5px]',
    isDisabled ? 'opacity-60 cursor-not-allowed pointer-events-none' : '',
    'disabled:opacity-60 disabled:cursor-not-allowed',
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {isLoading ? (
        <Loader2
          className={`animate-spin shrink-0 ${
            size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-[22px] h-[22px]' : 'w-[18px] h-[18px]'
          }`}
          strokeWidth={1.85}
          aria-hidden="true"
        />
      ) : (
        LeadingIcon && (
          <NashkaIcon
            icon={LeadingIcon}
            size={iconSize}
            tone="inherit"
            className={leadingIconClassName}
          />
        )
      )}
      {children}
      {!isLoading && TrailingIcon && (
        <NashkaIcon
          icon={TrailingIcon}
          size={iconSize}
          tone="inherit"
          className={trailingIconClassName}
        />
      )}
    </>
  );

  if ('to' in props && props.to !== undefined) {
    return (
      <Link
        to={props.to}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={(e) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          props.onClick?.(e);
        }}
        className={baseClass}
      >
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const {
      href,
      variant: _v,
      size: _s,
      fullWidth: _fw,
      isLoading: _il,
      disabled: _d,
      leadingIcon: _li,
      trailingIcon: _ti,
      leadingIconClassName: _lic,
      trailingIconClassName: _tic,
      children: _c,
      className: _cn,
      onClick,
      ...anchorRest
    } = props;
    return (
      <a
        href={href}
        aria-disabled={isDisabled || undefined}
        aria-busy={isLoading || undefined}
        tabIndex={isDisabled ? -1 : anchorRest.tabIndex}
        onClick={(e) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          onClick?.(e);
        }}
        className={baseClass}
        {...anchorRest}
      >
        {content}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _fw,
    isLoading: _il,
    disabled: _d,
    leadingIcon: _li,
    trailingIcon: _ti,
    leadingIconClassName: _lic,
    trailingIconClassName: _tic,
    children: _c,
    className: _cn,
    type = 'button',
    ...buttonRest
  } = props;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={baseClass}
      {...buttonRest}
    >
      {content}
    </button>
  );
}
