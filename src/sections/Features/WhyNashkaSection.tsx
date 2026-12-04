import React from 'react';
import {
  BellRing,
  CalendarCheck,
  ClipboardList,
  FileCheck,
  ShieldPlus,
} from 'lucide-react';
import {
  WHY_NASHKA_CARDS,
  WHY_NASHKA_HEADER,
} from '../../constants/content';
import { NashkaReveal } from '../../components/ui/NashkaReveal';

const ICON_MAP = {
  fileCheck: FileCheck,
  clipboardList: ClipboardList,
  calendarCheck: CalendarCheck,
  shieldPlus: ShieldPlus,
  bellRing: BellRing,
} as const;

export function WhyNashkaSection() {
  return (
    <section
      id="why-nashka"
      dir="rtl"
      aria-labelledby="why-nashka-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#F7F8FB] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Clean Centered Editorial Header */}
        <NashkaReveal className="text-center max-w-2xl mx-auto mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="why-nashka-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            {WHY_NASHKA_HEADER.title}
          </h2>

          <p className="m-0 font-cairo mt-[8px] md:mt-[12px] text-[14.5px] md:text-[17px] lg:text-[18px] font-medium text-[#374151] leading-[1.6]">
            {WHY_NASHKA_HEADER.description}
          </p>
        </NashkaReveal>

        {/* Geometrically Balanced Equal-Width 3 + 2 Centered Architecture */}
        <NashkaReveal delay={0.04}>
          <ul className="flex flex-wrap justify-center items-stretch gap-[10px] sm:gap-[12px] md:gap-[16px] lg:gap-[24px] m-0 p-0 list-none">
            {WHY_NASHKA_CARDS.map((card) => {
              const IconComponent = ICON_MAP[card.iconKey];

              return (
                <li
                  key={card.id}
                  className="group relative w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/3)] rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] hover:border-[#C9A13B]/75 shadow-[0_2px_10px_-6px_rgba(46,47,127,0.06)] hover:shadow-[0_10px_24px_-14px_rgba(46,47,127,0.14)] transition-all duration-200 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none p-[14px] sm:p-[20px] md:p-[24px] lg:p-[32px] text-right flex flex-row sm:flex-col items-start gap-[12px] sm:gap-[16px]"
                >
                  {/* Crisp Unified Architectural Icon Tile */}
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-[42px] h-[42px] md:w-[48px] md:h-[48px] rounded-[12px] bg-[#FBF7EC] border border-[#E8D6A4] text-[#947221] group-hover:bg-[#2E2F7F] group-hover:border-[#2E2F7F] group-hover:text-[#C9A13B] transition-colors duration-200 shrink-0"
                  >
                    <IconComponent className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]" strokeWidth={1.9} />
                  </span>

                  {/* Concise Title & Summary */}
                  <div className="min-w-0 flex-1 w-full">
                    <h3 className="m-0 font-cairo text-[16px] md:text-[18px] lg:text-[20px] font-bold text-[#2E2F7F] leading-[1.35]">
                      {card.title}
                    </h3>

                    <p className="m-0 font-cairo mt-[6px] sm:mt-[8px] text-[13.5px] md:text-[15px] lg:text-[15.5px] text-[#374151] leading-[1.6]">
                      {card.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </NashkaReveal>
      </div>
    </section>
  );
}
