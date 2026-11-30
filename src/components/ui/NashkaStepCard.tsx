import React from 'react';
import { NashkaIconComponent } from './NashkaIcon';
import { NashkaIconBadge } from './NashkaIconBadge';

interface NashkaStepCardProps {
  icon: NashkaIconComponent;
  stepNumber: string;
  title: string;
  description: string;
  className?: string;
}

export function NashkaStepCard({
  icon,
  stepNumber,
  title,
  description,
  className = '',
}: NashkaStepCardProps) {
  return (
    <article
      className={`group relative h-full w-full rounded-[16px] sm:rounded-[20px] bg-white border border-[#D8E6F8] hover:border-[#C9A13B]/80 p-3 sm:p-5 lg:p-6 flex flex-col items-stretch justify-between text-right overflow-hidden shadow-[0_6px_18px_-12px_rgba(22,26,141,0.09)] hover:shadow-[0_12px_26px_-12px_rgba(22,26,141,0.14)] transition-[border-color,box-shadow,transform] duration-200 sm:hover:-translate-y-0.5 ${className}`}
    >
      {/* Top Gold Accent Hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-l from-transparent via-[#D6AD55]/75 to-transparent opacity-65 group-hover:opacity-100 transition-opacity duration-200"
      />

      {/* Mobile Header (< sm): Clean Top Row Icon + Prominent Stage Number */}
      <div className="sm:hidden relative z-10 w-full flex items-center justify-between gap-2">
        <div className="shrink-0">
          <NashkaIconBadge icon={icon} size="compact" />
        </div>

        <span className="inline-flex items-center justify-center min-w-[28px] h-[24px] px-1.5 rounded-lg bg-[#161A8D] border border-[#D6AD55] text-white font-heading text-[11px] font-extrabold tabular-nums shrink-0 shadow-[0_3px_8px_-3px_rgba(22,26,141,0.35)]">
          {stepNumber}
        </span>
      </div>

      {/* Tablet & Desktop Header (sm+): Uniform Aligned Icon Badge + Prominent Refined Stage Number */}
      <div className="hidden sm:flex relative z-10 w-full items-center justify-between gap-3 mb-4">
        <div className="shrink-0">
          <NashkaIconBadge icon={icon} size="standard" />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-heading text-[11px] font-bold text-[#876216] tracking-tight">
            المرحلة
          </span>
          <span
            aria-hidden="true"
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#161A8D] to-[#10145F] text-white border border-[#D6AD55] font-heading text-base font-extrabold inline-flex items-center justify-center tabular-nums shadow-[0_6px_14px_-5px_rgba(22,26,141,0.42)] group-hover:scale-105 transition-transform duration-200"
          >
            {stepNumber}
          </span>
        </div>
      </div>

      {/* Aligned Title & Description Body */}
      <div className="relative z-10 w-full flex-1 flex flex-col items-start justify-start mt-2.5 sm:mt-0">
        <h3 className="font-heading text-[14.5px] min-[375px]:text-[15px] sm:text-[18px] lg:text-[19px] font-extrabold text-[#161A8D] leading-[1.35] w-full">
          {title}
        </h3>

        <p className="font-body mt-1 sm:mt-1.5 text-[12px] min-[375px]:text-[12.5px] sm:text-[15px] text-[#525E73] leading-[1.5] sm:leading-[1.6] w-full">
          {description}
        </p>
      </div>

      {/* Subtle Uniform Bottom Gold Bar */}
      <div className="relative z-10 mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-[#E8EDF4]/85 w-full flex items-center justify-between">
        <span
          aria-hidden="true"
          className="block w-7 sm:w-9 h-[2.5px] rounded-full bg-[#D6AD55]/85 group-hover:w-14 transition-[width] duration-200"
        />
        <span className="font-heading text-[10.5px] sm:text-[11px] font-bold text-[#876216]/90 tabular-nums">
          {stepNumber} / 04
        </span>
      </div>
    </article>
  );
}
