import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Clock,
  Crown,
  FileCheck2,
  Fingerprint,
  Info,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { VISA_SERVICE_CONFIG } from '../../constants/brand';
import { PACKAGE_INCLUSIONS } from '../../constants/content';
import { formatEgpAmount } from '../../utils/formatters';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { trackCtaClick } from '../../tracking/trackingManager';

const INCLUSION_ICONS = [
  Fingerprint,
  ShieldCheck,
  Plane,
  Building2,
  FileCheck2,
  Clock,
] as const;

export function PricingSection() {
  return (
    <section
      id="pricing"
      dir="rtl"
      aria-labelledby="pricing-heading"
      className="relative w-full scroll-mt-20 overflow-hidden nashka-section bg-gradient-to-b from-[#FFFFFF] via-[#F9FBFF] to-[#FFFFFF] border-b border-[#E6ECF4]"
    >
      {/* Subtle Ambient Royal Blue & Gold Architectural Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(197,229,255,0.28) 0%, rgba(201,161,59,0.06) 46%, rgba(255,255,255,0) 76%)',
        }}
      />

      {/* Full-Width Inner Frame with Matching Responsive Outer Margin */}
      <div className="relative z-10 nashka-shell-container">
        {/* 1. Centered Editorial Header Matching Unified Architecture */}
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
            id="pricing-heading"
            className="font-heading text-[length:var(--text-h2)] font-extrabold text-[#161A8D] leading-[1.24] tracking-tight"
          >
            رسوم التأشيرة
          </h2>

          <p className="font-body mt-2 text-[14px] sm:text-[17px] font-medium text-[#525E73] leading-[1.65] md:[text-wrap:balance]">
            وتشمل الخدمات التالية:
          </p>
        </NashkaReveal>

        {/* 2. Balanced Full-Width Split Showcase: Royal Sovereign Fee Anchor + 6 Service Inclusions */}
        <NashkaReveal delay={0.05} className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {/* Right/Start: Sovereign Royal Blue Fee Card */}
          <article className="lg:col-span-5 relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-[#161A8D] via-[#11156D] to-[#080B3B] text-white border border-[#C9A13B]/80 shadow-[0_14px_30px_-16px_rgba(16,20,95,0.3)] flex flex-col justify-between p-4.5 sm:p-8">
            {/* Top Gold Hairline */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent"
            />

            {/* Decorative Architectural Rings */}
            <svg
              aria-hidden="true"
              viewBox="0 0 240 240"
              className="pointer-events-none absolute -bottom-14 -left-14 w-60 h-60 text-[#C9A13B]/12"
            >
              <circle
                cx="120"
                cy="120"
                r="102"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <circle
                cx="120"
                cy="120"
                r="70"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </svg>

            {/* Card Top Crest */}
            <header className="relative z-10 flex items-center justify-between gap-3 pb-3.5 sm:pb-5 border-b border-white/12">
              <div className="inline-flex items-center gap-3">
                <span
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#C9A13B] text-[#0D105A] shadow-[0_6px_16px_-6px_rgba(201,161,59,0.5)] ring-4 ring-[#C9A13B]/20 flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Crown className="w-4.5 h-4.5 sm:w-5 sm:h-5" strokeWidth={2.1} />
                </span>
                <div>
                  <p className="font-heading text-sm sm:text-base font-extrabold text-white">
                    الباقة الشاملة للفرد
                  </p>
                  <p className="font-body text-xs text-[#DCE9FF]/85">
                    شاملة الرسوم والخدمات الموضحة
                  </p>
                </div>
              </div>
            </header>

            {/* Centerpiece Price Display */}
            <div className="relative z-10 py-5 sm:py-11 flex flex-col items-center text-center my-auto">
              <div
                dir="ltr"
                aria-label={`${formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)} جنيه مصري (${VISA_SERVICE_CONFIG.currencyCode})`}
                className="inline-flex items-baseline justify-center gap-3"
              >
                <span className="font-heading text-[3.5rem] sm:text-[clamp(3.75rem,6.5vw,5.4rem)] font-extrabold text-white tracking-tight leading-none tabular-nums">
                  {formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)}
                </span>
                <span className="inline-flex flex-col items-start leading-tight">
                  <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#F2C96B]">
                    جنيه
                  </span>
                  <span className="font-en text-xs font-bold text-[#DCE9FF]/75 tracking-wider">
                    {VISA_SERVICE_CONFIG.currencyCode}
                  </span>
                </span>
              </div>

              <div className="inline-flex items-center gap-2 w-32 sm:w-36 my-3.5 sm:my-5" aria-hidden="true">
                <span className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[#C9A13B]/75" />
                <span className="w-2 h-2 rotate-45 border border-[#C9A13B] bg-[#080B3B]" />
                <span className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[#C9A13B]/75" />
              </div>

              <p className="font-heading text-sm sm:text-base font-bold text-[#F2C96B]">
                التكلفة الإجمالية للفرد الواحد
              </p>
            </div>

            {/* Bottom Action Controls */}
            <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-2.5 sm:gap-3 pt-4 sm:pt-7 border-t border-white/12">
              <Link
                to="/apply"
                onClick={() =>
                  trackCtaClick({
                    button_name: 'pricing_start_visa_application',
                    button_location: 'pricing_offer_cta',
                    section_name: 'pricing',
                    event_source: 'pricing_section',
                    target_path: '/apply',
                  })
                }
                className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto lg:w-full xl:flex-1 h-12 px-6 rounded-full bg-[#C9A13B] hover:bg-[#D8B252] text-[#0D105A] font-heading text-sm sm:text-[15px] font-extrabold shadow-[0_8px_18px_-8px_rgba(201,161,59,0.45)] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C96B]"
              >
                <span>ابدأ طلب التأشيرة الآن</span>
                <ArrowLeft
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </Link>

              <Link
                to="/faq"
                onClick={() =>
                  trackCtaClick({
                    button_name: 'pricing_faq_link',
                    button_location: 'pricing_footer_strip',
                    section_name: 'pricing',
                    event_source: 'pricing_section',
                    target_path: '/faq',
                  })
                }
                className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto lg:w-full xl:w-auto h-12 px-5 rounded-full bg-white/10 hover:bg-white/18 border border-white/25 text-white font-heading text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>الأسئلة الشائعة</span>
              </Link>
            </div>
          </article>

          {/* Left/End: Unified Compact Checklist on Mobile (< sm) | 6 Equal-Height White Cards on Tablet/Desktop (sm+) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3 sm:gap-4">
            <div className="rounded-[18px] sm:rounded-none bg-white sm:bg-transparent border border-[#D8E6F8] sm:border-0 divide-y divide-[#E8EDF4] sm:divide-y-0 overflow-hidden sm:overflow-visible shadow-[0_6px_18px_-14px_rgba(22,26,141,0.12)] sm:shadow-none grid grid-cols-1 sm:grid-cols-2 sm:auto-rows-fr sm:gap-4 flex-1 items-stretch">
              {PACKAGE_INCLUSIONS.map((item, idx) => {
                const IconComponent = INCLUSION_ICONS[idx % INCLUSION_ICONS.length];
                const stepNum = String(idx + 1).padStart(2, '0');

                return (
                  <article
                    key={item}
                    className="group relative h-full sm:min-h-[154px] sm:rounded-[20px] bg-white/95 hover:bg-[#FAFDFE] sm:border sm:border-[#D8E6F8] sm:hover:border-[#C9A13B]/75 px-3.5 py-2.5 sm:p-6 sm:shadow-[0_4px_14px_-10px_rgba(22,26,141,0.08)] sm:hover:shadow-[0_8px_18px_-12px_rgba(22,26,141,0.12)] transition-[background-color,border-color,box-shadow] duration-200 flex flex-row sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2.5 sm:gap-0"
                  >
                    <span
                      aria-hidden="true"
                      className="hidden sm:block pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent opacity-0 group-hover:opacity-75 transition-opacity duration-200"
                    />

                    <div className="flex items-center sm:justify-between gap-2.5 sm:gap-3 flex-1 sm:flex-initial sm:w-full min-w-0">
                      <span
                        className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#F4F8FC] border border-[#DCE8F8] text-[#161A8D] group-hover:border-[#C9A13B]/70 transition-colors duration-200 flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.9} />
                      </span>

                      <h3 className="sm:hidden font-heading text-[13.5px] min-[375px]:text-[14px] font-bold text-[#17213B] leading-snug">
                        {item}
                      </h3>

                      <span className="hidden sm:inline font-heading text-sm font-extrabold text-[#876216]/85 group-hover:text-[#161A8D] tabular-nums select-none transition-colors">
                        {stepNum}
                      </span>
                    </div>

                    <span className="sm:hidden font-heading text-xs font-extrabold text-[#876216]/85 tabular-nums select-none shrink-0">
                      {stepNum}
                    </span>

                    <h3 className="hidden sm:block font-heading mt-4 text-base font-bold text-[#17213B] leading-[1.45] group-hover:text-[#161A8D] transition-colors w-full">
                      {item}
                    </h3>

                    <div className="hidden sm:block w-full mt-auto pt-3">
                      <div
                        aria-hidden="true"
                        className="h-[2.5px] w-8 rounded-full bg-[#DCE8F8] group-hover:w-14 group-hover:bg-[#C9A13B] transition-all duration-200"
                      />
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Calm Provisional Reservation Disclosure Strip */}
            <div
              data-testid="pricing-provisional-disclosure"
              className="flex items-center sm:items-start gap-2 sm:gap-3 rounded-2xl bg-[#F4F8FC] border border-[#DCE8F8] px-2.5 py-2.5 sm:px-5 sm:py-3.5"
            >
              <span
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-white border border-[#DCE8F8] text-[#876216] flex items-center justify-center shrink-0 sm:mt-0.5"
                aria-hidden="true"
              >
                <Info className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2} />
              </span>
              <p className="font-body text-[11px] min-[360px]:text-[12px] min-[390px]:text-[12.5px] sm:text-[13px] text-[#525E73] leading-[1.6] sm:leading-[1.65]">
                <span className="sm:hidden">
                  حجز للملف فقط، قابل للإلغاء دون رسوم أو التزامات
                </span>
                <span className="hidden sm:inline">
                  <strong className="font-heading font-bold text-[#17213B]">توضيح الحجز المبدئي:</strong>{' '}
                  الحجز المبدئي لتذاكر الطيران والإقامة بالفندق يُعد لاستيفاء متطلبات ملف التقديم فقط،
                  وهو <strong className="font-semibold text-[#161A8D]">قابل للإلغاء بالكامل</strong>{' '}
                  ولا يترتب عليه أي تكاليف أو التزامات مالية إضافية على العميل
                </span>
              </p>
            </div>
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
