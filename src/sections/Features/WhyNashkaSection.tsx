import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BellRing,
  CalendarCheck,
  ClipboardList,
  FileCheck,
  ShieldPlus,
} from 'lucide-react';
import {
  WHY_NASHKA_CARDS,
  WHY_NASHKA_HEADER,
  WHY_NASHKA_PROMISE,
} from '../../constants/content';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { trackCtaClick } from '../../tracking/trackingManager';

const ICON_MAP = {
  fileCheck: FileCheck,
  clipboardList: ClipboardList,
  calendarCheck: CalendarCheck,
  shieldPlus: ShieldPlus,
  bellRing: BellRing,
} as const;

export function WhyNashkaSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  return (
    <section
      id="why-nashka"
      dir="rtl"
      aria-labelledby="why-nashka-heading"
      className="relative w-full overflow-hidden pt-9 pb-9 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-16 bg-gradient-to-b from-[#F4F8FC] via-[#F7FAFF] to-[#F4F8FC] border-b border-[#E6ECF4]"
    >
      {/* Subtle Ambient Royal Blue & Gold Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 45%, rgba(197,229,255,0.36) 0%, rgba(201,161,59,0.06) 46%, rgba(244,248,252,0) 76%)',
        }}
      />

      {/* Full-Width Inner Frame with Matching Responsive Outer Margin */}
      <div className="relative z-10 nashka-shell-container">
        {/* 1. Full-Width Editorial Header */}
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
            id="why-nashka-heading"
            className="font-heading text-[length:var(--text-h2)] font-extrabold text-[#161A8D] leading-[1.24] tracking-tight"
          >
            {WHY_NASHKA_HEADER.title}
          </h2>

          <p className="font-body mt-2 text-[14px] sm:text-[17px] font-medium text-[#525E73] leading-[1.65] md:[text-wrap:balance]">
            {WHY_NASHKA_HEADER.description}
          </p>
        </NashkaReveal>

        {/* 2. DESKTOP (>= 1024px): Balanced 5-Column Equal-Size Stage (Color Indicates Selection Only) */}
        <NashkaReveal delay={0.05} className="hidden lg:block">
          <div
            className="grid grid-cols-5 auto-rows-fr gap-3.5 xl:gap-4 w-full items-stretch"
            role="tablist"
            aria-label="مراحل العناية بطلب التأشيرة"
          >
            {WHY_NASHKA_CARDS.map((card, idx) => {
              const IconComponent = ICON_MAP[card.iconKey];
              const isActive = idx === activeIndex;
              const stepNum = String(idx + 1).padStart(2, '0');

              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={[
                    'group relative h-full min-h-[212px] xl:min-h-[224px] rounded-[22px] overflow-hidden text-right cursor-pointer transition-[background-color,border-color,box-shadow] duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A13B] motion-reduce:transition-none flex flex-col justify-start p-5 xl:p-6',
                    isActive
                      ? 'bg-gradient-to-br from-[#161A8D] via-[#11156D] to-[#080B3B] text-white border border-[#C9A13B]/80 shadow-[0_10px_24px_-14px_rgba(16,20,95,0.28)]'
                      : 'bg-white/95 hover:bg-[#FAFDFE] text-[#17213B] border border-[#D8E6F8] hover:border-[#C9A13B]/70 shadow-[0_4px_14px_-10px_rgba(22,26,141,0.08)]',
                  ].join(' ')}
                >
                  {/* Top Gold Selection Hairline */}
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent transition-opacity duration-200',
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-65',
                    ].join(' ')}
                  />

                  {/* Top Zone: Uniform Step Index & Icon Emblem */}
                  <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                    <span
                      className={[
                        'inline-flex items-center justify-center w-11 h-11 rounded-xl transition-colors duration-200 shrink-0',
                        isActive
                          ? 'bg-[#C9A13B] text-[#0D105A]'
                          : 'bg-[#F4F8FC] border border-[#DCE8F8] text-[#161A8D] group-hover:border-[#C9A13B]/65',
                      ].join(' ')}
                      aria-hidden="true"
                    >
                      <IconComponent className="w-5 h-5" strokeWidth={1.9} />
                    </span>

                    <span
                      className={[
                        'font-heading text-sm font-extrabold tabular-nums transition-colors duration-200 select-none',
                        isActive
                          ? 'text-[#F2C96B]'
                          : 'text-[#876216]/80 group-hover:text-[#161A8D]',
                      ].join(' ')}
                    >
                      {stepNum}
                    </span>
                  </div>

                  {/* Unified Title & Description Anchored Consistently From Top */}
                  <div className="relative z-10 w-full mt-5">
                    <h3
                      className={[
                        'font-heading text-[16.5px] xl:text-[18px] font-extrabold leading-[1.35] transition-colors duration-200',
                        isActive
                          ? 'text-white'
                          : 'text-[#161A8D] group-hover:text-[#10145F]',
                      ].join(' ')}
                    >
                      {card.title}
                    </h3>

                    <p
                      className={[
                        'font-body mt-2 text-[13.5px] xl:text-[14px] leading-[1.6] transition-colors duration-200',
                        isActive ? 'text-[#DCE9FF]' : 'text-[#525E73]',
                      ].join(' ')}
                    >
                      {card.description}
                    </p>
                  </div>

                  {/* Bottom Golden Track Indicator */}
                  <div className="relative z-10 w-full mt-auto pt-4">
                    <div
                      aria-hidden="true"
                      className={[
                        'h-[3px] rounded-full transition-all duration-200',
                        isActive
                          ? 'w-14 bg-gradient-to-l from-[#C9A13B] to-[#F2C96B]'
                          : 'w-8 bg-[#DCE8F8] group-hover:w-12 group-hover:bg-[#C9A13B]',
                      ].join(' ')}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </NashkaReveal>

        {/* 3. MOBILE (< 640px): Unified Compact Architectural Sheet | TABLET (640px–1023px): Card Stack */}
        <NashkaReveal
          delay={0.05}
          className="lg:hidden rounded-2xl sm:rounded-none bg-white sm:bg-transparent border border-[#DCE8F8] sm:border-0 divide-y divide-[#E8EDF4] sm:divide-y-0 overflow-hidden sm:overflow-visible shadow-[0_8px_22px_-16px_rgba(22,26,141,0.14)] sm:shadow-none grid grid-cols-1 sm:auto-rows-fr sm:gap-3"
        >
          {WHY_NASHKA_CARDS.map((card, idx) => {
            const IconComponent = ICON_MAP[card.iconKey];
            const isActive = idx === activeIndex;
            const stepNum = String(idx + 1).padStart(2, '0');

            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveIndex(idx)}
                className={[
                  'w-full h-full sm:rounded-2xl text-right touch-manipulation select-none cursor-pointer transition-[background-color,border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#161A8D] px-3.5 py-2.5 sm:px-5 sm:py-4.5 flex items-center justify-between gap-2.5 sm:gap-3',
                  isActive
                    ? 'bg-gradient-to-br from-[#161A8D] via-[#11156D] to-[#080B3B] text-white sm:border sm:border-[#C9A13B]/80 sm:shadow-[0_8px_20px_-12px_rgba(16,20,95,0.26)]'
                    : 'bg-white text-[#17213B] sm:border sm:border-[#DCE8F8] sm:shadow-[0_4px_12px_-10px_rgba(22,26,141,0.08)] hover:border-[#C9A13B]/65',
                ].join(' ')}
              >
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                  <span
                    className={[
                      'w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors',
                      isActive
                        ? 'bg-[#C9A13B] text-[#0D105A]'
                        : 'bg-[#F4F8FC] border border-[#DCE8F8] text-[#161A8D]',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.9} />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={[
                        'font-heading text-[14.5px] sm:text-[17px] font-extrabold leading-snug',
                        isActive ? 'text-white' : 'text-[#161A8D]',
                      ].join(' ')}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={[
                        'font-body text-[12px] min-[375px]:text-[12.5px] sm:text-sm leading-snug sm:leading-relaxed mt-0.5',
                        isActive ? 'text-[#DCE9FF]' : 'text-[#525E73]',
                      ].join(' ')}
                    >
                      {card.description}
                    </p>
                  </div>
                </div>

                <span
                  className={[
                    'font-heading text-xs sm:text-sm font-extrabold tabular-nums shrink-0',
                    isActive ? 'text-[#F2C96B]' : 'text-[#876216]/80',
                  ].join(' ')}
                >
                  {stepNum}
                </span>
              </button>
            );
          })}
        </NashkaReveal>

        {/* 4. Bottom Promise Anchor & Active Step Detail Strip */}
        <div className="mt-3.5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4 rounded-2xl bg-white/95 border border-[#DCE8F8] px-3.5 py-3 sm:px-6 sm:py-3.5 shadow-[0_6px_18px_-12px_rgba(22,26,141,0.09)]">
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
            <span className="font-heading text-xs sm:text-sm font-extrabold text-[#161A8D] whitespace-nowrap shrink-0">
              {WHY_NASHKA_PROMISE.title}
            </span>
            <span className="hidden sm:inline text-[#C9A13B] shrink-0" aria-hidden="true">·</span>
            <span className="font-body text-xs sm:text-sm text-[#525E73] leading-relaxed">
              {WHY_NASHKA_CARDS[activeIndex].detail}
            </span>
          </div>

          <Link
            to="/apply"
            onClick={() =>
              trackCtaClick({
                button_name: 'why_nashka_start_apply',
                button_location: 'why_nashka_footer_bar',
                section_name: 'why_nashka',
                event_source: 'why_nashka',
                target_path: '/apply',
              })
            }
            className="group inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-4 sm:px-6 rounded-full bg-[#161A8D] hover:bg-[#10145F] text-white font-heading text-xs sm:text-sm font-bold shadow-[0_8px_18px_-10px_rgba(22,26,141,0.32)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
          >
            <span>{WHY_NASHKA_PROMISE.ctaLabel}</span>
            <ArrowLeft
              className="w-4 h-4 text-[#D6AD55] transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
