import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Clock,
  FileCheck2,
  Fingerprint,
  Info,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { VISA_SERVICE_CONFIG } from '../../constants/brand';
import { formatEgpAmount } from '../../utils/formatters';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { trackCtaClick } from '../../tracking/trackingManager';

const INCLUDED_SERVICES = [
  { id: 'fingerprint', title: 'حجز موعد البصمة', Icon: Fingerprint },
  { id: 'medical-insurance', title: 'التأمين الطبي', Icon: ShieldCheck },
  { id: 'flight-booking', title: 'حجز طيران مبدئي', Icon: Plane },
  { id: 'hotel-booking', title: 'حجز فندقي مبدئي', Icon: Building2 },
  { id: 'document-review', title: 'مراجعة المستندات', Icon: FileCheck2 },
  { id: 'application-followup', title: 'متابعة الطلب', Icon: Clock },
] as const;

export function PricingSection() {
  const formattedPrice = formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp);

  return (
    <section
      id="pricing"
      dir="rtl"
      aria-labelledby="pricing-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#FFFFFF] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="pricing-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            رسوم التأشيرة
          </h2>
        </NashkaReveal>

        {/* Harmonized Split: Dominant Price Anchor + 6 Included Services */}
        <NashkaReveal
          delay={0.04}
          className="grid grid-cols-1 lg:grid-cols-[380px_1fr] xl:grid-cols-[440px_1fr] gap-[16px] md:gap-[24px] lg:gap-[32px] items-stretch"
        >
          {/* Price Card */}
          <article className="[container-type:inline-size] rounded-[20px] bg-[#2E2F7F] border border-[#232466] text-[#FFFFFF] p-[20px] sm:p-[24px] md:p-[32px] lg:p-[48px] shadow-[0_14px_32px_-14px_rgba(46,47,127,0.36)] flex flex-col items-center justify-center text-center gap-[16px] sm:gap-[20px] lg:gap-[32px]">
            <h3 className="m-0 font-cairo font-bold leading-[1.3] text-[#FFFFFF]/95 whitespace-nowrap text-[17px] sm:text-[18px] md:text-[20px] lg:text-[22px]">
              رسوم التأشيرة للفرد
            </h3>

            {/* Price + Currency Strictly Aligned on One Baseline */}
            <div
              aria-label={`${formattedPrice} جنيه`}
              className="inline-flex items-baseline justify-center gap-[8px] md:gap-[12px] whitespace-nowrap"
            >
              <span className="font-cairo font-extrabold leading-none text-[#FFFFFF] tabular-nums tracking-tight text-[clamp(56px,22cqi,72px)] md:text-[84px] lg:text-[clamp(76px,26cqi,96px)]">
                {formattedPrice}
              </span>
              <span className="font-cairo font-bold leading-none text-[#C9A13B] text-[clamp(20px,7cqi,24px)] md:text-[26px] lg:text-[28px]">
                جنيه
              </span>
            </div>

            {/* Primary Conversion CTA */}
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
              className="group inline-flex items-center justify-center gap-[8px] w-full sm:w-auto lg:w-full min-w-[240px] h-[52px] md:h-[56px] px-[32px] rounded-[12px] bg-[#C9A13B] hover:bg-[#B8902E] text-[#1B1C54] font-cairo text-[16px] md:text-[18px] font-extrabold leading-none transition-colors duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
            >
              <span>ابدأ طلب التأشيرة</span>
              <ArrowLeft
                className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] transition-transform duration-200 group-hover:-translate-x-0.5 shrink-0"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </Link>
          </article>

          {/* Included Services Panel */}
          <div className="my-auto w-full max-w-[480px] md:max-w-[540px] mx-auto flex flex-col items-center justify-center gap-[12px] md:gap-[16px]">
            <div className="w-full flex flex-col items-center">
              <h3 className="m-0 mb-[12px] md:mb-[16px] font-cairo font-bold leading-[1.3] text-[#2E2F7F] text-[17px] md:text-[18px] lg:text-[20px] text-center">
                الخدمات المشمولة
              </h3>

              {/* 6 Equal Cards: 2x3 Mobile, 3x2 Tablet & Desktop */}
              <div
                data-testid="pricing-services-grid"
                className="w-full grid grid-cols-2 md:grid-cols-3 auto-rows-fr gap-[8px] md:gap-[12px]"
              >
                {INCLUDED_SERVICES.map(({ id, title, Icon }) => (
                  <article
                    key={id}
                    className="group h-full rounded-[14px] bg-[#F7F8FB] hover:bg-[#FFFFFF] border border-[#DFE5EC] hover:border-[#C9A13B]/75 p-[12px] md:p-[16px] shadow-[0_2px_10px_-6px_rgba(46,47,127,0.04)] hover:shadow-[0_10px_22px_-12px_rgba(46,47,127,0.12)] transition-all duration-200 flex flex-col items-center justify-center text-center gap-[8px]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center w-[36px] h-[36px] md:w-[40px] md:h-[40px] rounded-[10px] bg-[#FFFFFF] border border-[#E8D6A4] text-[#947221] group-hover:bg-[#2E2F7F] group-hover:border-[#2E2F7F] group-hover:text-[#C9A13B] transition-colors duration-200 shrink-0"
                    >
                      <Icon
                        className="w-[18px] h-[18px] md:w-[20px] md:h-[20px]"
                        strokeWidth={1.9}
                      />
                    </span>

                    <h4 className="m-0 w-full font-cairo font-bold leading-[1.35] text-[#161616] whitespace-nowrap text-[12px] sm:text-[12.5px] md:text-[13px]">
                      {title}
                    </h4>
                  </article>
                ))}
              </div>
            </div>

            {/* Concise Provisional Reservation Note */}
            <div
              data-testid="pricing-provisional-disclosure"
              className="w-full flex items-center justify-center text-center gap-[8px] rounded-[12px] bg-[#F7F8FB] border border-[#DFE5EC] px-[16px] py-[12px]"
            >
              <Info
                aria-hidden="true"
                className="w-[18px] h-[18px] text-[#947221] shrink-0"
                strokeWidth={2}
              />
              <p className="m-0 font-cairo text-[12.5px] md:text-[13px] font-semibold text-[#2E2F7F] leading-[1.5]">
                الحجوزات مبدئية لتجهيز الملف فقط.
              </p>
            </div>
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
