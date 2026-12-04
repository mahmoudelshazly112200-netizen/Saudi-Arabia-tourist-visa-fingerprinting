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
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#FFFFFF] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Clean Centered Editorial Header */}
        <NashkaReveal className="text-center max-w-2xl mx-auto mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="benefits-section-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            مزايا التأشيرة
          </h2>

          <p className="m-0 font-cairo mt-[8px] md:mt-[12px] text-[14.5px] md:text-[17px] lg:text-[18px] font-medium text-[#374151] leading-[1.6]">
            اكتشف مزايا تأشيرتك لرحلة مميزة للمملكة
          </p>
        </NashkaReveal>

        {/* Architectural 3x2 Interactive Benefit Cards */}
        <NashkaReveal delay={0.04}>
          <div
            dir="rtl"
            data-testid="visa-benefits-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-fr gap-[10px] sm:gap-[12px] md:gap-[16px] lg:gap-[24px]"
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
                    'group relative w-full h-full overflow-hidden rounded-[16px] p-[14px] sm:p-[20px] md:p-[24px] lg:p-[32px] flex flex-row sm:flex-col items-start gap-[12px] sm:gap-[16px] text-right touch-manipulation select-none cursor-pointer transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B] motion-reduce:transition-none motion-reduce:transform-none',
                    isSelected
                      ? 'bg-[#2E2F7F] text-[#FFFFFF] border border-[#2E2F7F] shadow-[0_12px_28px_-14px_rgba(46,47,127,0.34)]'
                      : 'bg-[#F7F8FB] hover:bg-[#FFFFFF] text-[#161616] border border-[#DFE5EC] hover:border-[#C9A13B]/75 shadow-[0_2px_10px_-6px_rgba(46,47,127,0.05)] hover:shadow-[0_10px_24px_-14px_rgba(46,47,127,0.14)]',
                  ].join(' ')}
                >
                  {/* Crisp Architectural SVG Icon Stage */}
                  <span
                    aria-hidden="true"
                    className={[
                      'inline-flex items-center justify-center w-[50px] h-[50px] sm:w-[64px] sm:h-[64px] lg:w-[72px] lg:h-[72px] rounded-[12px] transition-colors duration-200 shrink-0',
                      isSelected
                        ? 'bg-[#FFFFFF] border border-[#C9A13B]/70'
                        : 'bg-[#FFFFFF] border border-[#DFE5EC] group-hover:border-[#E8D6A4]',
                    ].join(' ')}
                  >
                    <IconComponent className="w-[36px] h-[36px] sm:w-[46px] sm:h-[46px] lg:w-[52px] lg:h-[52px]" />
                  </span>

                  {/* Concise Title & Description */}
                  <div className="min-w-0 flex-1 w-full">
                    <h3
                      className={[
                        'm-0 font-cairo text-[16px] md:text-[18px] lg:text-[20px] font-bold leading-[1.35] transition-colors duration-200',
                        isSelected ? 'text-[#FFFFFF]' : 'text-[#2E2F7F]',
                      ].join(' ')}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={[
                        'm-0 font-cairo mt-[6px] sm:mt-[8px] text-[13.5px] md:text-[15px] lg:text-[15.5px] leading-[1.6] transition-colors duration-200',
                        isSelected ? 'text-[#FFFFFF]/90' : 'text-[#374151]',
                      ].join(' ')}
                    >
                      {card.description}
                    </p>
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
