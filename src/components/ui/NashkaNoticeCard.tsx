import React from 'react';
import { NashkaIconComponent } from './NashkaIcon';
import { NashkaIconBadge } from './NashkaIconBadge';

interface NashkaNoticeCardProps {
  icon: NashkaIconComponent;
  title?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
  surface?: 'white' | 'soft';
  centered?: boolean;
  stackActionOnDesktop?: boolean;
  className?: string;
}

/**
 * NashkaNoticeCard
 * Standardized NASHKA notice and commitment container:
 * Crisp white or soft-cloud frame with partial gold rim accent,
 * dual-ring Blue-Gold emblem, and subtle gold signature mark.
 */
export function NashkaNoticeCard({
  icon,
  title,
  children,
  action,
  surface = 'white',
  centered = false,
  stackActionOnDesktop = false,
  className = '',
}: NashkaNoticeCardProps) {
  const surfaceClass = surface === 'soft' ? 'bg-[#F3F7FC]' : 'bg-white';

  const outerLayoutClass = centered
    ? 'flex flex-row items-center justify-start sm:justify-center gap-3 text-right'
    : stackActionOnDesktop
      ? 'flex flex-col md:flex-row lg:flex-col items-stretch md:items-center lg:items-stretch justify-between gap-3.5 sm:gap-5'
      : 'flex flex-col sm:flex-row items-stretch sm:items-start justify-between gap-3 sm:gap-4';

  const contentLayoutClass = centered
    ? 'flex flex-row items-center gap-3 text-right min-w-0'
    : 'flex flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 text-right min-w-0';

  const actionWrapperClass = stackActionOnDesktop
    ? 'w-full md:w-auto lg:w-full shrink-0'
    : 'w-full sm:w-auto shrink-0';

  return (
    <div className={`group nashka-card nashka-card--notice ${surfaceClass} ${className}`}>
      <div className={outerLayoutClass}>
        <div className={contentLayoutClass}>
          <div className="shrink-0">
            <NashkaIconBadge icon={icon} size="compact" />
          </div>
          <div className="min-w-0 w-full">
            {title && (
              <h3 className="font-heading text-[length:var(--text-h3)] font-bold text-[#17213B] leading-[var(--lh-h3)] mb-1.5">
                {title}
              </h3>
            )}
            <div className="font-body text-[13.5px] sm:text-[length:var(--text-body)] font-normal text-[#475569] leading-[1.65] sm:leading-[var(--lh-body)] md:[text-wrap:balance]">
              {children}
            </div>
          </div>
        </div>

        {action && <div className={actionWrapperClass}>{action}</div>}
      </div>
    </div>
  );
}
