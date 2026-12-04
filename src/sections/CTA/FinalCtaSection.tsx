import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { trackCtaClick } from '../../tracking/trackingManager';

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      dir="rtl"
      aria-labelledby="final-cta-heading"
      className="relative w-full bg-[#F7F8FB] py-[36px] md:py-[64px] lg:py-[80px]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        <NashkaReveal>
          <div
            data-testid="final-cta-card"
            className="bg-[#2E2F7F] border border-[#232466] rounded-[20px] py-[28px] px-[18px] sm:px-[24px] md:py-[48px] md:px-[48px] lg:py-[64px] lg:px-[64px] shadow-[0_16px_36px_-16px_rgba(46,47,127,0.36)] flex flex-col items-center justify-center text-center gap-[20px] md:gap-[32px]"
          >
            <h2
              id="final-cta-heading"
              className="m-0 font-cairo font-extrabold text-[#FFFFFF] leading-[1.24] whitespace-nowrap text-[clamp(22px,6.8vw,28px)] md:text-[36px] lg:text-[42px]"
            >
              جاهز لرحلتك القادمة؟
            </h2>

            <Link
              to="/apply"
              onClick={() =>
                trackCtaClick({
                  button_name: 'final_cta_apply',
                  button_location: 'final_cta_actions',
                  section_name: 'final_cta',
                  event_source: 'final_cta_section',
                  target_path: '/apply',
                })
              }
              className="group w-full sm:w-[288px] lg:w-[320px] h-[52px] md:h-[56px] px-[32px] rounded-[12px] bg-[#C9A13B] hover:bg-[#B8902E] active:bg-[#A68025] text-[#1B1C54] font-cairo font-extrabold leading-none whitespace-nowrap text-[16px] md:text-[18px] inline-flex items-center justify-center gap-[8px] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#FFFFFF]"
            >
              <span>ابدأ طلب التأشيرة</span>
              <ArrowLeft
                className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] transition-transform duration-200 group-hover:-translate-x-0.5 shrink-0"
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
