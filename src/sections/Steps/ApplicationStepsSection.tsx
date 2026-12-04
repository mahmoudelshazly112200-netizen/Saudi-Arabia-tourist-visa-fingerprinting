import React from 'react';
import {
  CalendarCheck,
  Clock,
  FileCheck2,
  Fingerprint,
  ShieldCheck,
} from 'lucide-react';
import { NashkaReveal } from '../../components/ui/NashkaReveal';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'تقديم طلب إنجاز',
    Icon: FileCheck2,
  },
  {
    number: '02',
    title: 'حجز موعد البصمة',
    Icon: CalendarCheck,
  },
  {
    number: '03',
    title: 'إصدار التأمين الطبي',
    Icon: ShieldCheck,
  },
  {
    number: '04',
    title: 'متابعة التأشيرة',
    Icon: Clock,
  },
] as const;

export function ApplicationStepsSection() {
  return (
    <section
      id="steps"
      dir="rtl"
      aria-labelledby="steps-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#F7F8FB] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="steps-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            خطوات التقديم
          </h2>
        </NashkaReveal>

        {/* Architectural Process Timeline */}
        <NashkaReveal delay={0.04}>
          <ol
            data-testid="steps-timeline"
            className="m-0 p-0 list-none flex flex-col md:grid md:grid-cols-4 md:auto-rows-fr gap-[12px] md:gap-[16px] lg:gap-[24px] w-full"
          >
            {PROCESS_STEPS.map(({ number, title, Icon }, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === PROCESS_STEPS.length - 1;

              return (
                <li
                  key={number}
                  className="relative flex flex-row md:flex-col items-stretch gap-[12px] md:gap-0"
                >
                  {/* Step Number Node & High-Clarity 3px Gold Connectors */}
                  <div className="relative flex items-center justify-center shrink-0 w-[40px] md:w-full md:h-[44px] lg:h-[48px] md:mb-[16px]">
                    {/* Mobile Vertical Gold Connectors */}
                    {!isFirst && (
                      <span
                        aria-hidden="true"
                        className="md:hidden pointer-events-none absolute top-0 bottom-1/2 left-1/2 -translate-x-1/2 w-[3px] bg-[#C9A13B]"
                      />
                    )}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="md:hidden pointer-events-none absolute top-1/2 -bottom-[12px] left-1/2 -translate-x-1/2 w-[3px] bg-[#C9A13B]"
                      />
                    )}

                    {/* Tablet & Desktop Horizontal Gold Connectors (RTL right-to-left) */}
                    {!isFirst && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block pointer-events-none absolute top-1/2 -translate-y-1/2 right-0 left-1/2 h-[3px] bg-[#C9A13B]"
                      />
                    )}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className="hidden md:block pointer-events-none absolute top-1/2 -translate-y-1/2 right-1/2 -left-[16px] lg:-left-[24px] h-[3px] bg-[#C9A13B]"
                      />
                    )}

                    {/* Unified Step Number Circle */}
                    <span className="relative z-10 w-[40px] h-[40px] md:w-[44px] md:h-[44px] lg:w-[48px] lg:h-[48px] rounded-full bg-[#2E2F7F] text-[#FFFFFF] ring-[4px] ring-[#F7F8FB] font-cairo font-extrabold leading-none text-[15px] md:text-[16px] lg:text-[18px] tabular-nums flex items-center justify-center shrink-0 shadow-[0_4px_12px_-4px_rgba(46,47,127,0.38)]">
                      {number}
                    </span>
                  </div>

                  {/* Clean Unified Step Card */}
                  <article className="[container-type:inline-size] group flex-1 bg-[#FFFFFF] border border-[#DFE5EC] hover:border-[#C9A13B]/75 rounded-[16px] p-[14px] sm:p-[16px] md:p-[24px] lg:p-[32px] shadow-[0_2px_10px_-6px_rgba(46,47,127,0.05)] hover:shadow-[0_10px_24px_-14px_rgba(46,47,127,0.14)] transition-all duration-200 flex flex-row md:flex-col items-center md:justify-center text-right md:text-center gap-[12px] sm:gap-[16px]">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-[42px] h-[42px] md:w-[48px] md:h-[48px] rounded-[12px] bg-[#FBF7EC] border border-[#E8D6A4] text-[#947221] group-hover:bg-[#2E2F7F] group-hover:border-[#2E2F7F] group-hover:text-[#C9A13B] transition-colors duration-200 shrink-0"
                    >
                      <Icon className="w-[20px] h-[20px] md:w-[24px] md:h-[24px]" strokeWidth={1.9} />
                    </span>

                    <h3 className="m-0 font-cairo font-bold leading-[1.35] text-[#161616] whitespace-nowrap text-[clamp(14.5px,6.8cqi,17px)] md:text-[clamp(13px,9.6cqi,17px)] lg:text-[clamp(15px,9.6cqi,19px)]">
                      {title}
                    </h3>
                  </article>
                </li>
              );
            })}
          </ol>
        </NashkaReveal>

        {/* Compact Horizontal Biometric Notice Strip */}
        <NashkaReveal delay={0.08} className="mt-[16px] md:mt-[24px]">
          <aside
            data-testid="steps-biometric-notice"
            className="w-full rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] px-[16px] py-[16px] md:px-[24px] flex items-center justify-center gap-[12px]"
          >
            <Fingerprint
              aria-hidden="true"
              className="w-[22px] h-[22px] text-[#C9A13B] shrink-0"
              strokeWidth={1.9}
            />
            <p className="m-0 font-cairo font-bold leading-[1.35] text-[#2E2F7F] text-[14px] md:text-[16px] lg:text-[17px] text-center">
              الحضور الشخصي لإجراء البصمة إلزامي
            </p>
          </aside>
        </NashkaReveal>
      </div>
    </section>
  );
}
