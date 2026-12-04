import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, BadgeCheck, Clock, Eye, ShieldCheck } from 'lucide-react';
import { GENERATED_IMAGES, HERO_TRUST_RAIL } from '../../constants/content';
import { trackCtaClick } from '../../tracking/trackingManager';
import { ArrowRtlLineIcon } from './HeroIcons';

const TRUST_RAIL_ICONS = {
  shieldCheck: ShieldCheck,
  award: Award,
  badgeCheck: BadgeCheck,
  clock: Clock,
} as const;

export function HeroSection() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <section
      id="hero"
      dir="rtl"
      aria-label="التأشيرة السياحية السعودية"
      className="relative w-full overflow-hidden bg-[#FFFFFF] text-[#161616] border-b border-[#DFE5EC]"
    >
      {/* Subtle Brand Ambient Light Behind Visual Showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 68% at 18% 46%, rgba(46, 47, 127, 0.045) 0%, rgba(201, 161, 59, 0.04) 44%, rgba(255, 255, 255, 0) 74%)',
        }}
      />

      {/* Main Split Editorial Stage — Canonical 1440px Grid */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px] pt-[var(--hero-stage-pt)] pb-[var(--hero-stage-pb)]">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_var(--hero-img-w)] items-center gap-[var(--hero-split-gap)]">
          {/* Right Column (RTL Start): Editorial Value Proposition & Conversion */}
          <div className="w-full flex flex-col items-center text-center lg:items-start lg:text-right min-w-0">
            <p className="m-0 w-full font-cairo font-bold leading-[1.3] whitespace-nowrap text-[#947221] text-center lg:text-right text-[clamp(15px,4.2vw,19px)] md:text-[21px] lg:text-[24px]">
              المملكة العربية السعودية
            </p>

            <div className="w-full mt-[6px] md:mt-[12px] [container-type:inline-size]">
              <h1 className="m-0 w-full font-cairo font-extrabold leading-[1.12] tracking-tight text-[#2E2F7F] whitespace-nowrap text-center lg:text-right text-[clamp(33px,11.2cqi,46px)] md:text-[clamp(48px,8.6vw,64px)] lg:text-[clamp(54px,11cqi,84px)]">
                تأشيرة السياحة
              </h1>
            </div>

            <p className="m-0 mt-[8px] md:mt-[16px] w-full font-cairo font-bold leading-[1.28] whitespace-nowrap text-[#161616] text-center lg:text-right text-[clamp(19px,5.8vw,26px)] md:text-[28px] lg:text-[34px]">
              رحلتك تبدأ مع <span className="text-[#947221]">نشكا</span>
            </p>

            <p className="m-0 mt-[8px] md:mt-[16px] w-full font-cairo font-medium leading-[1.6] text-[#374151] text-center lg:text-right lg:max-w-[46ch] text-[14.5px] md:text-[17px] lg:text-[19px]">
              <span className="md:hidden">نتولى إجراءات تأشيرتك باحترافية</span>
              <span className="hidden md:inline">
                نتولى إجراءات تأشيرتك، من تجهيز الملف إلى متابعة صدورها
              </span>
            </p>

            {/* Primary Conversion Action */}
            <div className="mt-[16px] md:mt-[24px] lg:mt-[32px] w-full flex justify-center lg:justify-start">
              <Link
                to="/apply"
                onClick={() =>
                  trackCtaClick({
                    button_name: 'hero_start_visa_application',
                    button_location: 'hero_primary_cta',
                    section_name: 'hero',
                    event_source: 'hero_section',
                    target_path: '/apply',
                  })
                }
                className="group inline-flex items-center justify-center gap-[10px] sm:gap-[12px] w-full sm:w-auto sm:min-w-[264px] lg:min-w-[288px] h-[50px] md:h-[56px] lg:h-[60px] px-[24px] md:px-[32px] rounded-[12px] bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] font-cairo font-bold leading-none text-[16px] md:text-[18px] border border-[#2E2F7F] shadow-[0_12px_28px_-12px_rgba(46,47,127,0.52)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F] whitespace-nowrap"
              >
                <span>قدّم طلبك الآن</span>
                <ArrowRtlLineIcon className="w-[20px] h-[20px] text-[#C9A13B] shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </div>

            {/* Single-Row Brand Values Directly Below CTA */}
            <div className="mt-[14px] md:mt-[24px] w-full flex items-center justify-center lg:justify-start gap-[10px] sm:gap-[12px] md:gap-[16px] font-cairo font-bold text-[#2E2F7F] text-[13.5px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-none whitespace-nowrap">
              <span className="inline-flex items-center gap-[6px] sm:gap-[8px] shrink-0">
                <Eye
                  className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] lg:w-[20px] lg:h-[20px] text-[#C9A13B] shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>شفافية</span>
              </span>
              <span aria-hidden="true" className="w-px h-[15px] bg-[#DFE5EC] shrink-0" />
              <span className="inline-flex items-center gap-[6px] sm:gap-[8px] shrink-0">
                <Award
                  className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] lg:w-[20px] lg:h-[20px] text-[#C9A13B] shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>احترافية</span>
              </span>
              <span aria-hidden="true" className="w-px h-[15px] bg-[#DFE5EC] shrink-0" />
              <span className="inline-flex items-center gap-[6px] sm:gap-[8px] shrink-0">
                <ShieldCheck
                  className="w-[17px] h-[17px] sm:w-[18px] sm:h-[18px] lg:w-[20px] lg:h-[20px] text-[#C9A13B] shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span>مصداقية</span>
              </span>
            </div>
          </div>

          {/* Left Column (RTL End): Featured Saudi Travel Visual — Full Prominence */}
          <div className="w-full max-w-[var(--hero-img-w)] lg:w-[var(--hero-img-w)] mx-auto lg:mx-0 min-w-0 shrink-0">
            <div className="relative aspect-square w-full flex items-center justify-center">
              {!heroImageFailed ? (
                <img
                  src={GENERATED_IMAGES.heroFeatured}
                  alt="حقيبة سفر وشماغ سعودي تحيط بهما أبرز معالم المملكة: الرياض والعلا والمسجد النبوي الشريف"
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setHeroImageFailed(true)}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_16px_32px_rgba(46,47,127,0.1)] nashka-fade-in"
                />
              ) : (
                <div className="w-full h-full rounded-[16px] bg-[#2E2F7F] flex items-center justify-center text-[#FFFFFF] font-cairo font-bold px-[24px] text-center">
                  التأشيرة السياحية السعودية — نشكا للسياحة
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Trust Rail (قسم الثقة) — Aligned to Canonical 1440px Grid */}
      <div
        id="trust"
        aria-label="قسم الثقة"
        className="relative z-10 border-t border-[#DFE5EC] bg-[#FFFFFF]"
      >
        <div className="w-full max-w-[1440px] mx-auto px-[14px] sm:px-[16px] md:px-[24px] lg:px-[32px]">
          <ul
            data-testid="hero-trust-rail"
            className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-px bg-[#DFE5EC] border-x border-[#DFE5EC] m-0 p-0 list-none"
          >
            {HERO_TRUST_RAIL.map((pillar) => {
              const IconComponent = TRUST_RAIL_ICONS[pillar.iconKey];

              return (
                <li
                  key={pillar.id}
                  className="group relative [container-type:inline-size] bg-[#FFFFFF] hover:bg-[#F7F8FB] transition-colors duration-200 h-full px-[10px] py-[14px] md:px-[16px] md:py-[24px] lg:px-[24px] flex flex-col items-center justify-center text-center"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-[36px] h-[36px] md:w-[44px] md:h-[44px] rounded-[10px] md:rounded-[12px] bg-[#FBF7EC] border border-[#E8D6A4] text-[#947221] group-hover:bg-[#2E2F7F] group-hover:border-[#2E2F7F] group-hover:text-[#C9A13B] transition-colors duration-200 shrink-0"
                  >
                    <IconComponent
                      className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]"
                      strokeWidth={1.9}
                    />
                  </span>

                  <p className="m-0 mt-[8px] md:mt-[12px] w-full font-cairo font-bold text-[#2E2F7F] leading-[1.3] whitespace-nowrap text-[clamp(12.5px,7.6cqi,14px)] md:text-[15px] lg:text-[16px]">
                    {pillar.title}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
