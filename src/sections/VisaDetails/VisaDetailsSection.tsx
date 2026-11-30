import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Fingerprint, LogIn, Timer } from 'lucide-react';
import {
  BIOMETRIC_REQUIREMENT_CALLOUT,
  VISA_SPEC_CARDS,
} from '../../constants/content';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { trackCtaClick } from '../../tracking/trackingManager';

const SPEC_ICON_MAP = {
  calendar: Calendar,
  clock: Clock,
  logIn: LogIn,
  timer: Timer,
} as const;

export function VisaDetailsSection() {
  const [selectedSpecId, setSelectedSpecId] = useState<string | null>(null);

  return (
    <section
      id="visa-details"
      dir="rtl"
      aria-labelledby="visa-details-heading"
      className="relative w-full scroll-mt-20 overflow-hidden nashka-section bg-gradient-to-b from-[#F4F8FC] via-[#F7FAFF] to-[#F4F8FC] border-b border-[#E6ECF4]"
    >
      {/* Subtle Ambient Royal Blue & Gold Architectural Glow (Matching Hero, Why Nashka & Benefits) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 44%, rgba(197,229,255,0.34) 0%, rgba(201,161,59,0.06) 46%, rgba(244,248,252,0) 76%)',
        }}
      />

      {/* Full-Width Inner Frame with Matching Responsive Outer Margin */}
      <div className="relative z-10 nashka-shell-container">
        {/* 1. Centered Editorial Header Matching WhyNashka & Benefits */}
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
            id="visa-details-heading"
            className="font-heading text-[length:var(--text-h2)] font-extrabold text-[#161A8D] leading-[1.24] tracking-tight"
          >
            معلومات التأشيرة
          </h2>

          <p className="font-body mt-2 text-[14px] sm:text-[17px] font-medium text-[#525E73] leading-[1.65] md:[text-wrap:balance]">
            كل ما تحتاج معرفته عن التأشيرة
          </p>
        </NashkaReveal>

        {/* 2. Full-Width 4-Card Architectural Specification Stage (4-col Desktop / 2-col Mobile & Tablet) */}
        <NashkaReveal delay={0.05}>
          <div
            dir="rtl"
            className="w-full grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-2.5 sm:gap-5 lg:gap-6 items-stretch"
          >
            {VISA_SPEC_CARDS.map((spec, idx) => {
              const IconComponent = SPEC_ICON_MAP[spec.iconKey];
              const isSelected = selectedSpecId === spec.id;
              const stepNum = String(idx + 1).padStart(2, '0');

              return (
                <button
                  key={spec.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    setSelectedSpecId((prev) => (prev === spec.id ? null : spec.id))
                  }
                  className={[
                    'group relative w-full h-full sm:min-h-[228px] lg:min-h-[238px] rounded-[20px] sm:rounded-[22px] overflow-hidden text-right flex flex-col items-start justify-start p-3.5 sm:p-6 touch-manipulation select-none cursor-pointer transition-[background-color,border-color,box-shadow] duration-250 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A13B] motion-reduce:transition-none',
                    isSelected
                      ? 'bg-gradient-to-br from-[#161A8D] via-[#11156D] to-[#080B3B] text-white border border-[#C9A13B]/80 shadow-[0_12px_26px_-14px_rgba(16,20,95,0.3)]'
                      : 'bg-white/95 hover:bg-[#FAFDFE] text-[#17213B] border border-[#D8E6F8] hover:border-[#C9A13B]/75 shadow-[0_6px_18px_-12px_rgba(22,26,141,0.1)] hover:shadow-[0_10px_22px_-12px_rgba(22,26,141,0.16)]',
                  ].join(' ')}
                >
                  {/* Top Gold Accent Hairline */}
                  <span
                    aria-hidden="true"
                    className={[
                      'pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent transition-opacity duration-250',
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-70',
                    ].join(' ')}
                  />

                  {/* Subtle Architectural Rings Watermark on Selected Card */}
                  {isSelected && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 220 220"
                      className="pointer-events-none absolute -bottom-12 -left-12 w-48 h-48 text-[#C9A13B]/12"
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

                  {/* Top Row: Uniform Icon Emblem + Stepped Numeral */}
                  <div className="relative z-10 flex items-center justify-between gap-2 w-full">
                    <span
                      className={[
                        'inline-flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 rounded-xl transition-colors duration-250 shrink-0',
                        isSelected
                          ? 'bg-[#C9A13B] text-[#0D105A]'
                          : 'bg-[#F4F8FC] border border-[#DCE8F8] text-[#161A8D] group-hover:border-[#C9A13B]/75',
                      ].join(' ')}
                      aria-hidden="true"
                    >
                      <IconComponent className="w-4 h-4 sm:w-[22px] sm:h-[22px]" strokeWidth={1.9} />
                    </span>

                    <span
                      className={[
                        'font-heading text-xs sm:text-sm font-extrabold tabular-nums transition-colors duration-250 select-none',
                        isSelected
                          ? 'text-[#F2C96B]'
                          : 'text-[#876216]/80 group-hover:text-[#161A8D]',
                      ].join(' ')}
                    >
                      {stepNum}
                    </span>
                  </div>

                  {/* Primary Focal Zone: Prominent Value First + Clear Label + Supporting Note */}
                  <div className="relative z-10 w-full mt-2.5 sm:mt-5">
                    <p
                      className={[
                        'font-heading text-[20px] min-[375px]:text-[22px] sm:text-[32px] lg:text-[30px] xl:text-[36px] font-extrabold leading-[1.18] tabular-nums tracking-tight transition-colors duration-200',
                        isSelected
                          ? 'text-white'
                          : 'text-[#161A8D] group-hover:text-[#10145F]',
                      ].join(' ')}
                    >
                      {spec.value}
                    </p>

                    <h3
                      className={[
                        'font-heading mt-1 sm:mt-2 text-[13px] sm:text-[14.5px] font-bold leading-[1.35] transition-colors duration-200',
                        isSelected ? 'text-[#DCE9FF]' : 'text-[#17213B]',
                      ].join(' ')}
                    >
                      {spec.label}
                    </h3>

                    <p
                      className={[
                        'font-body mt-1 sm:mt-1.5 text-[11.5px] min-[375px]:text-[12px] sm:text-[13px] leading-[1.5] sm:leading-[1.55] transition-colors duration-200 w-full',
                        isSelected ? 'text-[#F2C96B]' : 'text-[#525E73]',
                      ].join(' ')}
                    >
                      {spec.note}
                    </p>
                  </div>

                  {/* Bottom Signature Track Pinned Uniformly */}
                  <div className="relative z-10 w-full mt-auto pt-2.5 sm:pt-4">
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

        {/* 3. Full-Width Sovereign Biometric Anchor Strip with Clear Visual Separation */}
        <NashkaReveal delay={0.08} className="mt-4 sm:mt-9">
          <div className="relative overflow-hidden rounded-[20px] sm:rounded-[22px] bg-gradient-to-br from-[#161A8D] via-[#11156D] to-[#080B3B] text-white border border-[#C9A13B]/75 px-4 py-4 sm:px-7 sm:py-6 lg:px-8 shadow-[0_14px_30px_-16px_rgba(16,20,95,0.34)] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5 sm:gap-5">
            {/* Top Gold Hairline */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent"
            />

            {/* Biometric Emblem & Copy */}
            <div className="relative z-10 flex items-center gap-3 sm:gap-4 min-w-0 w-full lg:w-auto">
              <span
                className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#C9A13B] text-[#0D105A] shadow-[0_8px_18px_-6px_rgba(201,161,59,0.5)] ring-4 ring-[#C9A13B]/20 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Fingerprint className="w-5 h-5 sm:w-7 sm:h-7" strokeWidth={2} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-0.5 sm:gap-x-2.5 sm:gap-y-1">
                  <h3 className="font-heading text-[15px] sm:text-lg font-extrabold text-[#F2C96B]">
                    {BIOMETRIC_REQUIREMENT_CALLOUT.title}
                  </h3>
                  <span className="hidden sm:inline text-[#C9A13B]/75" aria-hidden="true">·</span>
                  <p className="font-heading text-[13px] sm:text-base font-bold text-white leading-snug">
                    {BIOMETRIC_REQUIREMENT_CALLOUT.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Pill */}
            <Link
              to="/apply"
              onClick={() =>
                trackCtaClick({
                  button_name: 'visa_details_start_apply',
                  button_location: 'visa_details_biometric_bar',
                  section_name: 'visa_details',
                  event_source: 'visa_details',
                  target_path: '/apply',
                })
              }
              className="relative z-10 group inline-flex items-center justify-center gap-2 w-full sm:w-auto h-11 px-6 rounded-full bg-[#C9A13B] hover:bg-[#D8B252] text-[#0D105A] font-heading text-sm font-extrabold shadow-[0_8px_18px_-8px_rgba(201,161,59,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 self-stretch sm:self-start lg:self-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C96B]"
            >
              <span>ابدأ طلب التأشيرة</span>
              <ArrowLeft
                className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </Link>
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
