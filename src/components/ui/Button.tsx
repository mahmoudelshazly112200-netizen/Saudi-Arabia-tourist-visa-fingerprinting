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
    'bg-[#2E2F7F] text-[#FFFFFF] hover:bg-[#232466] active:bg-[#1B1C54] border border-transparent focus-visible:outline-[#2E2F7F]',
  gold:
    'bg-[#C9A13B] text-[#1B1C54] hover:bg-[#B8902E] active:bg-[#A68025] border border-transparent focus-visible:outline-[#2E2F7F]',
  darkGlass:
    'bg-white/[0.1] backdrop-blur-md text-[#FFFFFF] hover:bg-white/[0.18] active:bg-white/[0.24] border border-white/25 focus-visible:outline-[#C9A13B]',
  secondary:
    'bg-[#EEF1FA] text-[#2E2F7F] hover:bg-[#DCE3F5] active:bg-[#CFD8F0] border border-[#DCE3F5] focus-visible:outline-[#2E2F7F]',
  ghost:
    'bg-transparent text-[#161616] hover:text-[#2E2F7F] hover:bg-[#F7F8FB] active:bg-[#EEF1FA] border border-transparent focus-visible:outline-[#2E2F7F]',
  whatsapp:
    'bg-[#2E2F7F] text-[#FFFFFF] hover:bg-[#232466] active:bg-[#1B1C54] border border-[#C9A13B]/60 focus-visible:outline-[#C9A13B]',
  destructive:
    'bg-[#FEF2F2] text-[#DC3545] hover:bg-[#DC3545] hover:text-[#FFFFFF] active:bg-[#B82534] active:text-[#FFFFFF] border border-[#DC3545]/30 focus-visible:outline-[#DC3545]',
  white:
    'bg-[#FFFFFF] text-[#2E2F7F] hover:bg-[#F7F8FB] active:bg-[#EEF1FA] border border-transparent font-bold focus-visible:outline-[#C9A13B]',
  outline:
    'bg-[#FFFFFF] text-[#2E2F7F] border border-[#DFE5EC] hover:border-[#2E2F7F]/45 hover:bg-[#F7F8FB] active:bg-[#EEF1FA] focus-visible:outline-[#2E2F7F]',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] md:min-h-[40px] px-3.5 md:px-4 py-2 text-[13px] md:text-[13.5px] font-bold rounded-[10px] gap-2',
  md: 'min-h-[46px] px-5 py-2.5 text-[14px] md:text-[15px] font-bold rounded-[10px] gap-2',
  lg: 'min-h-[52px] px-6 py-3 text-[15px] md:text-[16px] font-bold rounded-[10px] gap-2',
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
