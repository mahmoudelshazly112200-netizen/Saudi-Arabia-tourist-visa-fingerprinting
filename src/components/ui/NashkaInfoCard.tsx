import React from 'react';
import { NashkaIconComponent } from './NashkaIcon';
import { NashkaIconBadge } from './NashkaIconBadge';
import { NashkaCardIndex } from './NashkaCardIndex';
import type { NashkaCardShape } from './NashkaFeatureCard';

interface NashkaInfoCardProps {
  icon: NashkaIconComponent;
  label: string;
  value: string;
  cardIndex?: string;
  shapeVariant?: NashkaCardShape;
  className?: string;
}

/**
 * NashkaInfoCard
 * NASHKA Visa Specification Card:
 * - Mobile (< 768px): Crisp 2x2 architectural matrix cell (top emblem + inline gold index, clear label, bold Royal Blue value & gold hairline)
 * - Tablet (768px–1199px) & Desktop (>= 1200px): Uniform height architectural cards with Cairo labels, Cairo royal-blue values, gold index medallion & signature bar
 */
export function NashkaInfoCard({
  icon,
  label,
  value,
  cardIndex,
  shapeVariant = 'balanced',
  className = '',
}: NashkaInfoCardProps) {
  return (
    <article
      data-nashka-shape={shapeVariant}
      className={`group nashka-card nashka-card--info h-full ${className}`}
    >
      {cardIndex && (
        <NashkaCardIndex
          numberLabel={cardIndex}
          className="nashka-card-info-desktop-index"
        />
      )}

      <div className="nashka-card-info-inner">
        <div className="nashka-card-info-main">
          <div className="nashka-card-info-toprow">
            <div className="nashka-card-icon-slot">
              <NashkaIconBadge icon={icon} size="compact" />
            </div>
            {cardIndex && (
              <NashkaCardIndex
                numberLabel={cardIndex}
                className="md:hidden nashka-card-index--inline"
              />
            )}
          </div>

          <div className="min-w-0 w-full">
            <h3 className="font-heading text-[13px] sm:text-[length:var(--text-body)] font-bold text-[#475569] leading-[1.35]">
              {label}
            </h3>

            <p
              dir="rtl"
              className="hidden md:block font-heading mt-2 text-[clamp(1.25rem,1.8vw,1.5rem)] font-bold text-[#171C91] leading-[1.3] tabular-nums"
            >
              {value}
            </p>
          </div>
        </div>

        {/* Mobile Matrix Value Row */}
        <div className="nashka-card-info-mobile-val">
          <p
            dir="rtl"
            className="font-heading text-[17px] min-[390px]:text-[18px] font-extrabold text-[#161A8D] leading-[1.25] tabular-nums"
          >
            {value}
          </p>
          <span className="nashka-card-signature nashka-card-signature--inline" aria-hidden="true" />
        </div>

        {/* Tablet/Desktop Bottom Gold Signature */}
        <span className="nashka-card-signature nashka-card-signature--desktop" aria-hidden="true" />
      </div>
    </article>
  );
}
