import React, { useState } from 'react';
import { VISA_BENEFIT_CARDS } from '../../constants/content';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { BENEFIT_ICON_MAP } from './BenefitIcons';

export function VisaBenefitsSection() {
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  return (
    <section
      id="benefits"
      dir="rtl"
      aria-labelledby="benefits-section-heading"
      className="relative w-full scroll-mt-20 overflow-hidden nashka-section bg-gradient-to-b from-[#FFFFFF] via-[#F9FBFF] to-[#FFFFFF] border-b border-[#E6ECF4]"
    >
      {/* Subtle Ambient Royal Blue & Gold Architectural Glow (Matching Hero & Why Nashka) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(197,229,255,0.28) 0%, rgba(201,161,59,0.05) 45%, rgba(255,255,255,0) 76%)',
        }}
      />

      {/* Full-Width Inner Frame with Matching Responsive Outer Margin */}
      <div className="relative z-10 nashka-shell-container">
        {/* 1. Centered Editorial Header Matching WhyNashkaSection & Hero Language */}
        <NashkaReveal className="text-center max-w-2xl mx-auto mb-5 sm:mb-10">
          <div
            className="inline-flex items-center justify-center gap-2.5 mb-2"
            aria-hidden="true"
          >
            <span className="w-8 h-[1.5px] bg-gradient-to-r from-transparent to-[#C9A13B] rounded-full shrink-0" />
            <span className="w-2.5 h-2.5 rotate-45 border border-[#C9A13B] bg-[#D6AD55]/25 shrink-0" />
            <span className="w-8 h-[1.5px] bg-gradient-to-l from-transparent to-[#C9A13B] rounded-full shrink-0" />
          </div>

          <h2
            id="benefits-section-heading"
            className="font-heading text-[length:var(--text-h2)] font-extrabold text-[#161A8D] leading-[1.24] tracking-tight"
          >
            مزايا التأشيرة
          </h2>

          <p className="font-body mt-2 text-[14px] sm:text-[17px] font-medium text-[#525E73] leading-[1.65] md:[text-wrap:balance]">
            اكتشف مزايا تأشيرتك لرحلة مميزة للمملكة
          </p>
        </NashkaReveal>

        {/* 2. Full-Width 6-Card Architectural Interactive Grid:
            - Desktop (lg+): 3 columns × 2 rows with overlapping medallions
            - Tablet (sm–md): 2 columns × 3 rows with overlapping medallions
            - Mobile (< sm): 2 columns × 3 rows compact bento tiles with inline medallions */}
        <NashkaReveal delay={0.05}>
          <div
            dir="rtl"
            className="w-full pt-0 sm:pt-12 grid grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-2.5 sm:gap-x-6 lg:gap-x-7 sm:gap-y-[74px] lg:gap-y-[78px] items-stretch"
          >
            {VISA_BENEFIT_CARDS.map((card) => {
              const IconComponent = BENEFIT_ICON_MAP[card.iconKey];
              const isSelected = selectedCardId === card.id;

              return (
                <button
                  key={card.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedCardId((prev) => (prev === card.id ? null : card.id))
                  }
                  className={[
                    'group relative w-full h-full sm:min-h-[196px] lg:min-h-[204px] rounded-[18px] sm:rounded-[24px] overflow-hidden sm:overflow-visible text-right flex flex-col items-start justify-start p-3.5 sm:pt-[66px] sm:pb-7 sm:px-7 touch-manipulation select-none cursor-pointer transition-[background-color,border-color,box-shadow] duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A13B] motion-reduce:transition-none',
                    isSelected
                      ? 'bg-gradient-to-br from-[#161A8D] via-[#11156D] to-[#080B3B] text-white border border-[#C9A13B]/80 shadow-[0_12px_26px_-14px_rgba(16,20,95,0.3)]'
                      : 'bg-white/95 hover:bg-[#FAFDFE] text-[#17213B] border border-[#D8E6F8] hover:border-[#C9A13B]/75 shadow-[0_6px_18px_-12px_rgba(22,26,141,0.1)] hover:shadow-[0_12px_24px_-14px_rgba(22,26,141,0.16)]',
                  ].join(' ')}
                >
                  {/* Clipped Inner Background Decor Wrapper (Top Gold Hairline + Concentric Watermark) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[24px] overflow-hidden"
                  >
                    <span
                      className={[
                        'absolute top-0 inset-x-0 h-[3px] transition-opacity duration-250',
                        isSelected
                          ? 'bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent opacity-100'
                          : 'bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent opacity-0 group-hover:opacity-75',
                      ].join(' ')}
                    />

                    {isSelected && (
                      <svg
                        viewBox="0 0 220 220"
                        className="absolute -bottom-12 -left-12 w-48 h-48 text-[#C9A13B]/12"
                      >
                        <circle
                          cx="110"
                          cy="110"
                          r="94"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeDasharray="6 6"
                        />
                        <circle
                          cx="110"
                          cy="110"
                          r="64"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1"
                        />
                      </svg>
                    )}
                  </span>

                  {/* Mobile Inline Header Row (< sm) / Overlapping Sovereign Medallion (sm+) */}
                  <div className="relative sm:static z-20 flex items-center justify-between w-full sm:block">
                    <span
                      aria-hidden="true"
                      className={[
                        'relative sm:absolute sm:-top-11 sm:right-7 z-20 inline-flex items-center justify-center w-11 h-11 sm:w-[92px] sm:h-[92px] rounded-full transition-[border-color,box-shadow] duration-250 ease-out motion-reduce:transition-none shrink-0',
                        isSelected
                          ? 'bg-gradient-to-br from-white via-[#FCF9F0] to-[#F5E9C8] border-[1.5px] sm:border-2 border-[#D6AD55] shadow-[0_6px_14px_-8px_rgba(16,20,95,0.28)] sm:shadow-[0_10px_22px_-10px_rgba(16,20,95,0.34)] sm:ring-[6px] sm:ring-[#0D114D]/15'
                          : 'bg-gradient-to-br from-white via-[#F9FBFF] to-[#EEF5FF] border-[1.5px] sm:border-2 border-[#C9A13B]/80 shadow-[0_6px_14px_-8px_rgba(22,26,141,0.14)] sm:shadow-[0_8px_20px_-10px_rgba(22,26,141,0.16)] sm:ring-[6px] sm:ring-[#F9FBFF] group-hover:border-[#C9A13B] sm:group-hover:shadow-[0_10px_22px_-10px_rgba(201,161,59,0.28)]',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'pointer-events-none absolute inset-[3px] sm:inset-[5px] rounded-full border transition-colors duration-250',
                          isSelected
                            ? 'border-[#C9A13B]/45'
                            : 'border-[#161A8D]/12 group-hover:border-[#C9A13B]/40',
                        ].join(' ')}
                      />
                      <IconComponent className="relative z-10 w-7 h-7 sm:w-[60px] sm:h-[60px]" />
                    </span>

                    <span
                      className={[
                        'sm:hidden font-heading text-xs font-extrabold tabular-nums transition-colors duration-250 select-none',
                        isSelected
                          ? 'text-[#F2C96B]'
                          : 'text-[#876216]/85 group-hover:text-[#161A8D]',
                      ].join(' ')}
                    >
                      {card.numberLabel}
                    </span>
                  </div>

                  {/* Stepped Gold Numeral Anchored Uniformly Opposite Medallion (sm+) */}
                  <span
                    className={[
                      'hidden sm:inline absolute top-5 left-6 sm:left-7 z-10 font-heading text-sm sm:text-base font-extrabold tabular-nums transition-colors duration-250 select-none',
                      isSelected
                        ? 'text-[#F2C96B]'
                        : 'text-[#876216]/85 group-hover:text-[#161A8D]',
                    ].join(' ')}
                  >
                    {card.numberLabel}
                  </span>

                  {/* Top-Aligned Title & Description Zone (Uniform Baseline Across All Cards) */}
                  <div className="relative z-10 w-full mt-2.5 sm:mt-0">
                    <h3
                      className={[
                        'font-heading text-[15px] min-[375px]:text-[16px] sm:text-[21px] xl:text-[22px] font-extrabold leading-[1.3] tracking-tight transition-colors duration-200',
                        isSelected
                          ? 'text-white'
                          : 'text-[#161A8D] group-hover:text-[#10145F]',
                      ].join(' ')}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={[
                        'font-body mt-1 sm:mt-2 text-[12px] min-[375px]:text-[12.5px] sm:text-[14.5px] xl:text-[15px] font-medium leading-[1.52] sm:leading-[1.6] transition-colors duration-200',
                        isSelected ? 'text-[#DCE9FF]' : 'text-[#525E73]',
                      ].join(' ')}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Signature Gold Track Pinned Uniformly at Card Base */}
                  <div className="relative z-10 w-full mt-auto pt-3 sm:pt-4">
                    <div
                      aria-hidden="true"
                      className={[
                        'h-[2.5px] sm:h-[3px] rounded-full transition-all duration-250',
                        isSelected
                          ? 'w-12 sm:w-16 bg-gradient-to-l from-[#C9A13B] to-[#F2C96B]'
                          : 'w-7 sm:w-9 bg-[#DCE8F8] group-hover:w-14 group-hover:bg-[#C9A13B]',
                      ].join(' ')}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
