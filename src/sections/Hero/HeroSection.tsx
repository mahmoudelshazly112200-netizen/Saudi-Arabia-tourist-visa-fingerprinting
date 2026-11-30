import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { VISA_SERVICE_CONFIG } from '../../constants/brand';
import { GENERATED_IMAGES } from '../../constants/content';
import { trackCtaClick } from '../../tracking/trackingManager';
import { formatEgpAmount } from '../../utils/formatters';
import { ArrowRtlLineIcon } from './HeroIcons';

const HERO_FACT_RAIL = [
  {
    num: '01',
    value: `${formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)} ${VISA_SERVICE_CONFIG.currencyLabelAr}`,
    label: 'تكلفة واضحة للفرد شاملة التأمين والحجوزات',
  },
  {
    num: '02',
    value: '90 يومًا',
    label: 'صلاحية التأشيرة وإقامة داخل المملكة',
  },
  {
    num: '03',
    value: 'جواز + صورة فقط',
    label: 'مطلوبتان للبدء وكشف الحساب عند البصمة',
  },
  {
    num: '04',
    value: '3 أيام عمل',
    label: 'متوسط مدة الإصدار بعد إتمام البصمة',
  },
] as const;

export function HeroSection() {
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  return (
    <section
      id="hero"
      dir="rtl"
      aria-label="التأشيرة السياحية السعودية"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F7FAFE] to-[#FFFFFF] text-[#17213B] border-b border-[#E8EDF4]"
    >
      {/* Subtle Architectural Sky Glow Behind Visual Showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 62% 70% at 18% 42%, rgba(197, 229, 255, 0.42) 0%, rgba(214, 173, 85, 0.06) 45%, rgba(255, 255, 255, 0) 74%)',
        }}
      />

      {/* Main Split Editorial Stage */}
      <div className="relative z-10 nashka-shell-container pt-[var(--hero-stage-pt)] pb-[var(--hero-stage-pb)]">
        <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_var(--hero-img-w)] items-center gap-[var(--hero-split-gap)]">
          {/* Right Column (RTL Start): Editorial Value Proposition & Conversion */}
          <div className="w-full flex flex-col items-start text-right min-w-0">
            <div className="flex items-center gap-3 text-[length:var(--hero-eyebrow-fs)] font-heading font-bold text-[#876216]">
              <span className="w-[var(--hero-eyebrow-line-w)] h-[2px] bg-[#D6AD55] shrink-0" aria-hidden="true" />
              <span>المملكة العربية السعودية</span>
            </div>

            <h1 className="font-heading mt-[var(--hero-mt-h1)] text-[length:var(--hero-h1-fs)] font-black leading-[1.15] tracking-tight text-[#161A8D] [text-wrap:balance]">
              <span className="md:hidden">تأشيرة السياحة</span>
              <span className="hidden md:inline">تأشيــــــرة السياحة</span>
            </h1>

            <p className="font-heading mt-[var(--hero-mt-lead)] text-[length:var(--hero-lead-fs)] font-bold leading-[1.35] text-[#17213B]">
              رحلتك تبدأ <span className="text-[#876216]">مع نشكا</span>
            </p>

            <p className="font-body mt-[var(--hero-mt-desc)] text-[length:var(--hero-desc-fs)] leading-[1.75] text-[#525E73] max-w-[54ch] [text-wrap:balance]">
              نتولى إجراءات تأشيرتك، من تجهيز الملف إلى متابعة صدورها
            </p>

            {/* Primary Action */}
            <div className="mt-[var(--hero-mt-cta)] w-full sm:w-auto flex items-center">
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
                className="group inline-flex items-center justify-center gap-2 sm:gap-2.5 w-full sm:w-auto sm:min-w-[235px] h-[var(--hero-btn-h)] px-[var(--hero-cta-px)] rounded-xl bg-[#161A8D] hover:bg-[#10145F] text-white font-heading text-[length:var(--hero-cta-fs)] font-extrabold border border-[#D6AD55]/55 shadow-[0_14px_28px_-12px_rgba(22,26,141,0.45)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D] whitespace-nowrap"
              >
                <span>قدّم طلبك الآن</span>
                <ArrowRtlLineIcon className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-[#D6AD55] shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
              </Link>
            </div>

            {/* Clean Unboxed Typographic Trust Line */}
            <div className="mt-[var(--hero-mt-trust)] flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1 text-[length:var(--hero-trust-fs)] font-medium text-[#525E73]">
              <span>مراجعة شاملة للملف</span>
              <span aria-hidden="true" className="text-[#D6AD55]">·</span>
              <span>بدون كفيل أو فحص طبي</span>
              <span aria-hidden="true" className="text-[#D6AD55]">·</span>
              <span>إشراف حتى استلام التأشيرة</span>
            </div>
          </div>

          {/* Left Column (RTL End): Featured Saudi Travel Visual */}
          <div className="w-full max-w-[var(--hero-img-w)] lg:w-[var(--hero-img-w)] mx-auto lg:mx-0 min-w-0 shrink-0">
            <div className="relative aspect-square w-full flex items-center justify-center">
              {!heroImageFailed ? (
                <img
                  src={GENERATED_IMAGES.heroFeatured}
                  alt="حقيبة سفر وشماغ سعودي تحيط بهما أبرز معالم المملكة: الرياض والعلا والمسجد النبوي الشريف"
                  loading="eager"
                  fetchPriority="high"
                  onError={() => setHeroImageFailed(true)}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_18px_36px_rgba(22,26,141,0.12)] nashka-fade-in"
                />
              ) : (
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-[#161A8D] to-[#10145F] flex items-center justify-center text-white font-heading font-bold">
                  التأشيرة السياحية السعودية — نشكا للسياحة
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Bottom Architectural Fact Rail */}
      <div className="relative z-10 border-t border-[#E8EDF4] bg-white">
        <div className="nashka-shell-container">
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#E8EDF4] border-x border-[#E8EDF4]">
            {HERO_FACT_RAIL.map((fact) => (
              <div
                key={fact.num}
                className="bg-white px-3 sm:px-5 py-[var(--hero-rail-py)] flex flex-col justify-between gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <dt className="font-heading text-[length:var(--hero-rail-val-fs)] font-extrabold text-[#161A8D] tabular-nums leading-snug">
                    {fact.value}
                  </dt>
                  <span className="font-heading text-[11px] font-bold text-[#876216] tabular-nums shrink-0">
                    {fact.num}
                  </span>
                </div>
                <dd className="font-body text-[length:var(--hero-rail-lbl-fs)] text-[#525E73] leading-relaxed">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
