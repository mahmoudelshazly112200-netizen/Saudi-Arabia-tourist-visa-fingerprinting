import React from 'react';
import { Calendar, Clock, LogIn, Timer } from 'lucide-react';
import { NashkaReveal } from '../../components/ui/NashkaReveal';

const VISA_SPEC_ITEMS = [
  {
    id: 'validity',
    value: '90',
    unit: 'يومًا',
    title: 'صلاحية التأشيرة',
    Icon: Calendar,
  },
  {
    id: 'stay-duration',
    value: '90',
    unit: 'يومًا',
    title: 'مدة الإقامة',
    Icon: Clock,
  },
  {
    id: 'entries',
    value: '1',
    unit: 'مرة',
    title: 'عدد مرات الدخول',
    Icon: LogIn,
  },
  {
    id: 'processing-time',
    value: '3',
    unit: 'أيام عمل',
    title: 'مدة الإصدار المتوقعة',
    Icon: Timer,
  },
] as const;

export function VisaDetailsSection() {
  return (
    <section
      id="visa-details"
      dir="rtl"
      aria-labelledby="visa-details-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#F7F8FB] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="visa-details-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            تفاصيل التأشيرة
          </h2>
        </NashkaReveal>

        {/* 4 Equal Balanced KPI Cards — Numbers & Durations as Primary Visual Focus */}
        <NashkaReveal delay={0.04}>
          <div
            dir="rtl"
            data-testid="visa-details-grid"
            className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-[10px] sm:gap-[12px] md:gap-[16px] lg:gap-[24px]"
          >
            {VISA_SPEC_ITEMS.map(({ id, value, unit, title, Icon }) => (
              <article
                key={id}
                className="[container-type:inline-size] w-full h-full bg-[#FFFFFF] border border-[#DFE5EC] hover:border-[#C9A13B]/75 rounded-[16px] p-[14px] sm:p-[16px] md:p-[24px] lg:p-[32px] shadow-[0_2px_10px_-6px_rgba(46,47,127,0.05)] hover:shadow-[0_10px_24px_-14px_rgba(46,47,127,0.14)] transition-all duration-200 flex flex-col justify-between items-start gap-[12px] sm:gap-[16px] md:gap-[24px] text-right"
              >
                {/* Top-Right Architectural Icon Tile */}
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-[38px] h-[38px] md:w-[44px] md:h-[44px] rounded-[10px] md:rounded-[12px] bg-[#FBF7EC] border border-[#E8D6A4] text-[#947221] shrink-0"
                >
                  <Icon className="w-[19px] h-[19px] md:w-[22px] md:h-[22px]" strokeWidth={1.9} />
                </span>

                {/* Dominant Number + Unit Single-Baseline Lockup & Card Title */}
                <div className="w-full">
                  <div className="flex items-baseline gap-[6px] sm:gap-[8px] whitespace-nowrap">
                    <span className="font-cairo font-extrabold leading-none text-[#2E2F7F] tabular-nums tracking-tight text-[clamp(34px,24cqi,46px)] md:text-[56px] lg:text-[clamp(52px,24cqi,68px)]">
                      {value}
                    </span>
                    <span className="font-cairo font-bold leading-none text-[#2E2F7F] text-[clamp(13px,9.4cqi,16px)] md:text-[18px] lg:text-[20px]">
                      {unit}
                    </span>
                  </div>

                  <h3 className="m-0 mt-[8px] sm:mt-[12px] w-full font-cairo font-bold leading-[1.35] text-[#161616] whitespace-nowrap text-[clamp(12.5px,8.8cqi,14.5px)] md:text-[16px] lg:text-[17.5px]">
                    {title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
