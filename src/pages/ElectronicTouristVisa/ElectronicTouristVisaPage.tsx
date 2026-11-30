import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Clock,
  Crown,
  FileCheck2,
  Fingerprint,
  Globe,
  Info,
  MessageCircle,
  Phone,
  PlaneLanding,
  Repeat,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { NashkaFlowDivider } from '../../components/layout/NashkaFlowDivider';
import { SectionHeader } from '../../components/common/SectionHeader';
import { FaqAccordion } from '../../components/faq/FaqAccordion';
import { PreEligibilityModal } from '../../components/evisa/PreEligibilityModal';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { CONTACT_CONFIG } from '../../constants/brand';
import { GENERATED_IMAGES } from '../../constants/content';
import {
  ELIGIBILITY_TRACKS,
  EVISA_BIOMETRIC_COMPARISON,
  EVISA_CORE_DOCUMENTS,
  EVISA_FAQ_ITEMS,
  EVISA_INCLUSIONS,
  EVISA_NAV_LINKS,
  EVISA_OVERVIEW_CARDS,
  EVISA_SERVICE_PRICE_EGP,
  EVISA_SEVEN_STEPS,
  EVISA_TRAVEL_CONTACT_FIELDS,
} from '../../constants/electronicVisaContent';
import { usePageMeta } from '../../hooks/usePageMeta';
import { EligibilityTrackId } from '../../utils/eligibility';
import { formatEgpAmount } from '../../utils/formatters';
import { ArrowRtlLineIcon } from '../../sections/Hero/HeroIcons';

const OVERVIEW_ICONS = {
  calendar: Calendar,
  clock: Clock,
  repeat: Repeat,
  globe: Globe,
} as const;

export function ElectronicTouristVisaPage() {
  const [selectedTrackId, setSelectedTrackId] = useState<EligibilityTrackId>('supporting-visas');
  const [activeStepNumber, setActiveStepNumber] = useState<string>('01');
  const [openConditionId, setOpenConditionId] = useState<string | null>(
    EVISA_BIOMETRIC_COMPARISON.expandableConditions[0].id
  );
  const [isEligibilityModalOpen, setIsEligibilityModalOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  usePageMeta({
    title: 'التأشيرة السياحية السعودية الإلكترونية | نشكا للسياحة',
    description:
      'ابدأ مراجعة أهليتك للتأشيرة السياحية السعودية الإلكترونية مع نشكا للسياحة: صلاحية سنة واحدة متعددة الدخول عبر 4 مسارات مؤهلة وبسعر خدمة 9,500 جنيه شامل الرسوم والتأمين',
    robots: 'index, follow',
    canonicalPath: '/saudi-electronic-tourist-visa',
  });

  const selectedTrack =
    ELIGIBILITY_TRACKS.find((track) => track.id === selectedTrackId) ?? ELIGIBILITY_TRACKS[0];
  const activeStep =
    EVISA_SEVEN_STEPS.find((step) => step.stepNumber === activeStepNumber) ?? EVISA_SEVEN_STEPS[0];

  const handleOpenEligibilityModal = () => setIsEligibilityModalOpen(true);

  return (
    <CustomerLayout
      navLinks={EVISA_NAV_LINKS}
      headerCtaLabel="ابدأ مراجعة أهليتك"
      onHeaderCtaClick={handleOpenEligibilityModal}
      hasDarkHero
      showPricingInFooter={false}
    >
      <div className="nashka-flow-page" dir="rtl">
        {/* ====================================================================
            HERO: Elevated Royal Architectural Showcase (+10-15% taller than Home Hero),
            Riyadh Skyline & Kingdom Tower Framed Clearly + Interactive Preview
           ==================================================================== */}
        <section
          id="evisa-hero"
          aria-label="تأشيرة السعودية الإلكترونية"
          className="relative w-full md:min-h-[800px] min-[1440px]:min-h-[840px] min-[1920px]:min-h-[960px] overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#070B3A] via-[#0F1458] to-[#1A1E6E] text-white font-heading border-b border-[#C9A13B]/35"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                'radial-gradient(ellipse 64% 66% at 18% 45%, rgba(201, 161, 59, 0.14) 0%, rgba(46, 47, 127, 0.28) 42%, rgba(7, 11, 58, 0) 74%)',
            }}
          />

          <div className="relative z-10 nashka-shell-container pt-[calc(var(--header-h)+24px)] pb-8 md:pt-[calc(var(--header-h)+32px)] md:pb-12 min-[1920px]:pt-[calc(var(--header-h)+40px)] min-[1920px]:pb-14 flex-1 flex items-center">
            <div className="w-full flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_var(--hero-img-w)] items-center gap-7 md:gap-9 lg:gap-10 min-[1440px]:gap-12 min-[1920px]:gap-14">
              {/* Right Column: Copy & Primary Gold CTA */}
              <div className="w-full flex flex-col items-start text-right min-w-0">
                <div className="flex items-center gap-2.5 text-xs sm:text-[13px] min-[1440px]:text-sm font-heading font-bold text-[#F2C96B]">
                  <span className="w-7 h-[1.5px] bg-[#C9A13B] shrink-0" aria-hidden="true" />
                  <span>نشكا للسياحة</span>
                  <span aria-hidden="true" className="text-[#C9A13B]">·</span>
                  <span>المسار الإلكتروني المعتمد</span>
                </div>

                <h1 className="font-heading mt-3 text-[length:var(--hero-h1-size)] font-extrabold leading-[1.15] tracking-tight text-white [text-wrap:balance]">
                  تأشيرة السعودية الإلكترونية
                </h1>

                <p className="font-heading mt-2.5 md:mt-3 text-[length:var(--hero-lead-size)] font-bold leading-[1.38] text-[#F2C96B]">
                  إجراءات إلكترونية معتمدة <span className="text-white">لسفر ميسّر من مصر</span>
                </p>

                <p className="font-body mt-3 md:mt-3.5 w-full text-[length:var(--hero-desc-size)] leading-[1.7] max-w-[44ch] text-[#EBF2FF] font-medium">
                  سافر إلى السعودية بإجراءات إلكترونية مبسطة وصلاحية تصل إلى سنة واحدة متعددة الدخول
                </p>

                <div className="mt-6 md:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3.5">
                  <button
                    type="button"
                    data-testid="evisa-hero-eligibility-cta"
                    onClick={handleOpenEligibilityModal}
                    className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[232px] lg:min-w-[252px] h-[var(--hero-btn-h)] px-7 min-[1440px]:px-8 min-[1920px]:px-10 font-heading text-[15px] md:text-[16px] min-[1440px]:text-[17px] min-[1920px]:text-[18px] font-extrabold bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] rounded-xl shadow-[0_16px_36px_-10px_rgba(201,161,59,0.58)] hover:shadow-[0_20px_42px_-10px_rgba(242,201,107,0.65)] motion-safe:hover:-translate-y-0.5 motion-safe:transition-all motion-safe:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2C96B] whitespace-nowrap select-none cursor-pointer"
                  >
                    <span>ابدأ مراجعة أهليتك</span>
                    <ArrowRtlLineIcon className="w-[18px] h-[18px] min-[1920px]:w-5 min-[1920px]:h-5 text-[#070B3A] shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-x-1" />
                  </button>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] min-[1440px]:text-sm text-[#DCE9FF]">
                  <span>تقديم إلكتروني بالكامل</span>
                  <span aria-hidden="true" className="text-[#C9A13B]">·</span>
                  <span>بدون بصمة قبل السفر</span>
                  <span aria-hidden="true" className="text-[#C9A13B]">·</span>
                  <span>شامل التأمين الطبي</span>
                </div>
              </div>

              {/* Left Column: Framed Kingdom Tower Showcase (Below Copy on Mobile/Tablet, Left on Desktop) */}
              <div className="w-full max-w-[var(--hero-img-w)] lg:w-[var(--hero-img-w)] mx-auto lg:mx-0 min-w-0 shrink-0">
                <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] border border-[#C9A13B]/55 bg-[#0A0F4A] shadow-[0_26px_58px_-20px_rgba(4,6,30,0.85)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {!heroImgFailed ? (
                      <img
                        src={GENERATED_IMAGES.riyadhSkyline}
                        alt="أفق مدينة الرياض وبرج المملكة ليلاً"
                        loading="eager"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="w-full h-full object-cover object-[28%_42%]"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#10145F] flex items-center justify-center text-[#F2C96B] font-heading font-bold">
                        الرياض · برج المملكة
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070B3A]/88 via-[#070B3A]/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-6 pb-4 pt-6 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-heading text-lg sm:text-xl font-extrabold text-white">
                          الرياض · برج المملكة
                        </p>
                        <p className="font-body text-xs sm:text-[13.5px] text-[#DCE9FF]">
                          متاحة عبر 4 مسارات مؤهلة بتأكيد إلكتروني فوري للملف
                        </p>
                      </div>
                      <span className="font-heading text-xs sm:text-sm font-bold text-[#F2C96B] tabular-nums shrink-0">
                        {formatEgpAmount(EVISA_SERVICE_PRICE_EGP)} ج.م
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Bottom Royal Architectural Fact Rail */}
          <div className="relative z-10 border-t border-white/15 bg-[#070B3A]/55 backdrop-blur-sm">
            <div className="nashka-shell-container">
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/12 border-x border-white/12">
                {[
                  { num: '01', value: 'سنة واحدة', label: 'صلاحية ممتدة من تاريخ الإصدار' },
                  { num: '02', value: 'حتى 90 يومًا', label: 'مدة الإقامة المسموحة في السنة' },
                  { num: '03', value: 'متعددة الدخول', label: 'حرية الدخول والخروج طوال العام' },
                  {
                    num: '04',
                    value: `${formatEgpAmount(EVISA_SERVICE_PRICE_EGP)} ج.م`,
                    label: 'شاملة الرسوم الحكومية والتأمين الطبي',
                  },
                ].map((spec) => (
                  <div
                    key={spec.num}
                    className="bg-[#0B104E]/80 px-3.5 py-3.5 sm:px-5 sm:py-4 flex flex-col justify-between gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-heading text-[14.5px] sm:text-[17px] font-extrabold text-[#F2C96B] tabular-nums">
                        {spec.value}
                      </dt>
                      <span className="font-heading text-[11px] font-bold text-white/60 tabular-nums shrink-0">
                        {spec.num}
                      </span>
                    </div>
                    <dd className="font-body text-[11.5px] sm:text-[12.5px] text-[#DCE9FF]/85 leading-relaxed">
                      {spec.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SECTION 1 — نظرة عامة على التأشيرة (4 Square 1:1 Cards)
           ==================================================================== */}
        <section id="evisa-overview" className="nashka-section bg-white border-b border-[#E6ECF4]">
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="نظرة عامة على التأشيرة"
                title="ملخص التأشيرة الإلكترونية"
                description="أبرز بيانات التأشيرة المعتمدة من الصلاحية والإقامة وحتى طريقة التقديم"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <div
                data-testid="evisa-overview-grid"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-5 xl:gap-6"
              >
                {EVISA_OVERVIEW_CARDS.map((card, idx) => {
                  const IconComponent = OVERVIEW_ICONS[card.iconKey];
                  const numLabel = String(idx + 1).padStart(2, '0');
                  return (
                    <article
                      key={card.id}
                      className="group relative sm:aspect-square rounded-[22px] bg-[#FAFDFE] hover:bg-white border border-[#D8E6F8] hover:border-[#C9A13B] p-5 xl:p-6 flex flex-col justify-between text-right shadow-[0_6px_18px_-12px_rgba(46,47,127,0.1)] transition-all duration-200 overflow-hidden"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-l from-transparent via-[#C9A13B] to-transparent opacity-45 group-hover:opacity-100 transition-opacity"
                      />

                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className="w-10 h-10 rounded-xl bg-[#F4F8FC] border border-[#DCE8F8] text-[#2E2F7F] flex items-center justify-center shrink-0"
                          aria-hidden="true"
                        >
                          <IconComponent className="w-5 h-5" strokeWidth={1.9} />
                        </span>
                        <span className="font-heading text-xs font-extrabold text-[#876216] tabular-nums">
                          {numLabel}
                        </span>
                      </div>

                      <div className="my-auto pt-2.5 space-y-1.5">
                        <p className="font-heading text-[21px] sm:text-[23px] xl:text-[25px] font-extrabold text-[#2E2F7F] leading-[1.2] tabular-nums">
                          {card.value}
                        </p>
                        <h3 className="font-heading text-[15px] sm:text-base font-bold text-[#17213B]">
                          {card.label}
                        </h3>
                        <p className="font-body text-[12.5px] sm:text-[13px] text-[#525E73] leading-[1.55]">
                          {card.note}
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className="mt-2.5 h-[2.5px] w-8 rounded-full bg-[#C9A13B]/65 group-hover:w-14 group-hover:bg-[#C9A13B] transition-all"
                      />
                    </article>
                  );
                })}
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="royal-wave" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* ====================================================================
            SECTION 2 — مسارات الأهلية (4 Equal Square Cards + Expanded Track Panel)
           ==================================================================== */}
        <section
          id="eligibility"
          className="nashka-section bg-[#F4F8FC] border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="اختر حالتك قبل التقديم"
                title="مسارات الأهلية الأربعة"
                description="اضغط على أي مسار لعرض كامل شروطه والمستند المطلوب له"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <div
                role="tablist"
                aria-label="مسارات الأهلية للتأشيرة الإلكترونية"
                data-testid="evisa-eligibility-grid"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-5 xl:gap-6"
              >
                {ELIGIBILITY_TRACKS.map((track) => {
                  const isSelected = selectedTrackId === track.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="evisa-eligibility-details-panel"
                      onClick={() => setSelectedTrackId(track.id)}
                      className={[
                        'group relative sm:aspect-square rounded-[22px] border p-5 xl:p-6 flex flex-col justify-between text-right transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B]',
                        isSelected
                          ? 'bg-[#2E2F7F] text-white border-[#C9A13B] shadow-[0_14px_28px_-14px_rgba(46,47,127,0.45)]'
                          : 'bg-white hover:bg-[#FAFDFE] text-[#17213B] border-[#D8E6F8] hover:border-[#C9A13B] shadow-[0_6px_18px_-12px_rgba(46,47,127,0.08)]',
                      ].join(' ')}
                    >
                      <span
                        aria-hidden="true"
                        className={[
                          'pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-l from-transparent via-[#C9A13B] to-transparent transition-opacity',
                          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-75',
                        ].join(' ')}
                      />

                      <div className="flex items-center justify-between gap-2 w-full">
                        <span
                          className={[
                            'w-9 h-9 rounded-lg flex items-center justify-center font-heading text-xs font-extrabold tabular-nums border',
                            isSelected
                              ? 'bg-[#C9A13B] border-[#C9A13B] text-[#070B3A]'
                              : 'bg-[#FCF9F0] border-[#C9A13B]/50 text-[#876216]',
                          ].join(' ')}
                        >
                          {track.numberLabel}
                        </span>
                        <UserCheck
                          className={[
                            'w-5 h-5 shrink-0',
                            isSelected ? 'text-[#F2C96B]' : 'text-[#2E2F7F]/70',
                          ].join(' ')}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="my-auto pt-3 space-y-1.5">
                        <h3
                          className={[
                            'font-heading text-[18px] sm:text-[20px] font-extrabold leading-[1.3]',
                            isSelected ? 'text-white' : 'text-[#2E2F7F]',
                          ].join(' ')}
                        >
                          {track.title}
                        </h3>
                        <p
                          className={[
                            'font-body text-[12.5px] sm:text-[13.5px] leading-[1.55]',
                            isSelected ? 'text-[#DCE9FF]' : 'text-[#525E73]',
                          ].join(' ')}
                        >
                          {track.shortHint}
                        </p>
                      </div>

                      <span
                        className={[
                          'mt-3 font-heading text-xs font-bold inline-flex items-center gap-1.5',
                          isSelected ? 'text-[#F2C96B]' : 'text-[#2E2F7F]',
                        ].join(' ')}
                      >
                        <span>{isSelected ? 'المسار المختار' : 'عرض الشروط'}</span>
                        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>
            </NashkaReveal>

            {/* Expanded Full Conditions Panel Below Grid + Eligibility Action */}
            <NashkaReveal delay={0.08} className="mt-6 sm:mt-8">
              <div
                id="evisa-eligibility-details-panel"
                role="tabpanel"
                data-testid="evisa-track-details"
                className="rounded-[22px] bg-white border border-[#C9A13B]/65 p-5 sm:p-7 lg:p-8 shadow-[0_12px_28px_-16px_rgba(46,47,127,0.14)] space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E8EDF4]">
                  <div>
                    <p className="font-heading text-xs font-bold text-[#876216] mb-1">
                      شروط المسار المختار ({selectedTrack.numberLabel})
                    </p>
                    <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#2E2F7F]">
                      {selectedTrack.title}
                    </h3>
                    <p className="font-body mt-1.5 text-sm sm:text-[15.5px] text-[#475569] leading-[1.68] max-w-3xl">
                      {selectedTrack.summary}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleOpenEligibilityModal}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] font-heading text-sm font-extrabold shadow-[0_10px_22px_-10px_rgba(201,161,59,0.55)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>ابدأ مراجعة أهليتك</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4">
                  {selectedTrack.conditions.map((condition, idx) => (
                    <li
                      key={condition}
                      className="rounded-xl bg-[#F4F8FC] border border-[#DCE8F8] p-4 flex items-start gap-2.5"
                    >
                      <span className="font-heading text-xs font-extrabold text-[#876216] bg-white border border-[#C9A13B]/45 w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="font-body text-[13.5px] sm:text-sm text-[#17213B] leading-[1.6]">
                        {condition}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="flight-trail" fromColor="#F4F8FC" toColor="#FFFFFF" />

        {/* ====================================================================
            SECTION 3 — المستندات المطلوبة (Core Docs + Dynamic Track Supporting Doc + Contact Info)
           ==================================================================== */}
        <section
          id="evisa-documents"
          className="nashka-section bg-white border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="مستندات واضحة قبل الرفع"
                title="المستندات المطلوبة"
                description="جواز السفر والصورة الشخصية، إلى جانب مستند الأهلية حسب مسارك"
                align="center"
              />
            </NashkaReveal>

            {/* 3 Primary Document Cards */}
            <NashkaReveal delay={0.05}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
                {EVISA_CORE_DOCUMENTS.map((doc) => (
                  <article
                    key={doc.id}
                    className="rounded-[22px] border border-[#D8E6F8] bg-white p-5 sm:p-6 flex flex-col justify-between shadow-[0_6px_18px_-12px_rgba(46,47,127,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-10 h-10 rounded-xl bg-[#F4F8FC] border border-[#DCE8F8] text-[#2E2F7F] flex items-center justify-center">
                        <FileCheck2 className="w-5 h-5" />
                      </span>
                      <span className="font-heading text-xs font-extrabold text-[#876216] bg-[#FCF9F0] border border-[#C9A13B]/50 px-2.5 py-1 rounded-lg tabular-nums">
                        {doc.numberLabel}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#2E2F7F]">
                        {doc.title}
                      </h3>
                      <p className="font-body mt-2 text-sm text-[#525E73] leading-[1.65]">
                        {doc.description}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#E8EDF4] font-heading text-xs font-bold text-[#2E2F7F]">
                      مستند أساسي لجميع المسارات
                    </p>
                  </article>
                ))}

                {/* Dynamic 3rd Card Linked to Active Eligibility Track */}
                <article
                  data-testid="evisa-dynamic-supporting-doc"
                  className="rounded-[22px] border border-[#C9A13B] bg-[#FCF9F0]/75 p-5 sm:p-6 flex flex-col justify-between shadow-[0_8px_22px_-12px_rgba(201,161,59,0.2)]"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="w-10 h-10 rounded-xl bg-[#2E2F7F] text-[#F2C96B] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </span>
                    <span className="font-heading text-xs font-extrabold text-[#070B3A] bg-[#C9A13B] px-2.5 py-1 rounded-lg tabular-nums">
                      03
                    </span>
                  </div>

                  <div>
                    <p className="font-heading text-xs font-bold text-[#876216] mb-1">
                      مستند المسار: {selectedTrack.title}
                    </p>
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#2E2F7F]">
                      {selectedTrack.supportingDocumentTitle}
                    </h3>
                    <p className="font-body mt-2 text-sm text-[#475569] leading-[1.65]">
                      {selectedTrack.supportingDocumentDetail}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#C9A13B]/35 flex flex-wrap gap-1.5">
                    {ELIGIBILITY_TRACKS.map((track) => (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedTrackId(track.id)}
                        className={[
                          'px-2 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer',
                          selectedTrackId === track.id
                            ? 'bg-[#2E2F7F] text-white'
                            : 'bg-white border border-[#DCE8F8] text-[#17213B] hover:border-[#C9A13B]',
                        ].join(' ')}
                      >
                        {track.title}
                      </button>
                    ))}
                  </div>
                </article>
              </div>
            </NashkaReveal>

            {/* Distinct Separated Travel & Contact Review Data Block */}
            <NashkaReveal delay={0.08} className="mt-6 sm:mt-8">
              <div className="rounded-2xl bg-[#F4F8FC] border border-[#D8E6F8] p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#2E2F7F]">
                      بيانات التواصل والسفر (ضمن مراجعة الملف)
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#525E73]">
                      تُراجع هذه البيانات للتنسيق وإرسال التأشيرة دون معاملتها كمستندات مرفوعة:
                    </p>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 lg:max-w-2xl">
                    {EVISA_TRAVEL_CONTACT_FIELDS.map((field) => (
                      <li
                        key={field}
                        className="flex items-center gap-2 bg-white border border-[#DCE8F8] rounded-xl px-3.5 py-2 text-xs sm:text-[13px] font-bold text-[#17213B]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A13B] shrink-0" aria-hidden="true" />
                        <span>{field}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="horizon-skyline" fromColor="#FFFFFF" toColor="#F9FBFF" />

        {/* ====================================================================
            SECTION 4 — خدمات نشكا والتكلفة (9,500 ج.م Price Card + Inclusions)
           ==================================================================== */}
        <section
          id="evisa-pricing"
          className="nashka-section bg-gradient-to-b from-[#F9FBFF] to-white border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="شفافية كاملة قبل التقديم"
                title="خدمات نشكا والتكلفة"
                description="سعر واضح لخدمة التأشيرة الإلكترونية شامل الرسوم الحكومية والتأمين الطبي"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal
              delay={0.05}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch"
            >
              {/* Right: Royal Blue Fee Card */}
              <article className="lg:col-span-5 relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#2E2F7F] via-[#1B1F6B] to-[#0B0E42] text-white border border-[#C9A13B]/80 shadow-[0_14px_30px_-16px_rgba(46,47,127,0.38)] flex flex-col justify-between p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent"
                />

                <header className="relative z-10 flex items-center gap-3 pb-5 border-b border-white/15">
                  <span
                    className="w-11 h-11 rounded-xl bg-[#C9A13B] text-[#070B3A] flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <Crown className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="font-heading text-base font-extrabold text-white">
                      سعر خدمة نشكا
                    </p>
                    <p className="font-body text-xs text-[#DCE9FF]/85">
                      للتأشيرة السياحية السعودية الإلكترونية
                    </p>
                  </div>
                </header>

                <div className="relative z-10 py-8 sm:py-10 flex flex-col items-center text-center my-auto">
                  <div
                    dir="ltr"
                    data-testid="evisa-price-value"
                    className="inline-flex items-baseline justify-center gap-3"
                  >
                    <span className="font-heading text-[clamp(3.25rem,6vw,4.8rem)] font-extrabold text-white tracking-tight leading-none tabular-nums">
                      {formatEgpAmount(EVISA_SERVICE_PRICE_EGP)}
                    </span>
                    <span className="inline-flex flex-col items-start leading-tight">
                      <span className="font-heading text-xl sm:text-2xl font-extrabold text-[#F2C96B]">
                        ج.م
                      </span>
                      <span className="font-en text-xs font-bold text-[#DCE9FF]/75">EGP</span>
                    </span>
                  </div>

                  <p className="mt-4 font-heading text-sm sm:text-base font-bold text-[#F2C96B]">
                    شامل الرسوم الحكومية والتأمين الطبي
                  </p>
                  <p className="mt-2 font-body text-xs sm:text-[13px] text-[#DCE9FF]/90 max-w-xs leading-relaxed">
                    يتم تأكيد شمول الرسوم الحكومية والتأمين الطبي وإجمالي التكلفة بوضوح قبل بدء الطلب
                  </p>
                </div>

                <div className="relative z-10 pt-5 border-t border-white/15">
                  <button
                    type="button"
                    onClick={handleOpenEligibilityModal}
                    className="w-full min-h-[48px] px-6 rounded-full bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] font-heading text-sm sm:text-[15px] font-extrabold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>ابدأ مراجعة أهليتك</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>

              {/* Left: 6 Service Inclusions */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 flex-1">
                  {EVISA_INCLUSIONS.map((item, idx) => (
                    <article
                      key={item}
                      className="rounded-[20px] bg-white border border-[#D8E6F8] hover:border-[#C9A13B] p-4 sm:p-5 flex flex-col justify-between shadow-[0_4px_14px_-10px_rgba(46,47,127,0.08)] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="w-8 h-8 rounded-lg bg-[#F4F8FC] border border-[#DCE8F8] text-[#2E2F7F] flex items-center justify-center">
                          <ShieldCheck className="w-4 h-4" />
                        </span>
                        <span className="font-heading text-xs font-extrabold text-[#876216] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-heading text-sm sm:text-[15.5px] font-bold text-[#17213B] leading-[1.5]">
                        {item}
                      </h3>
                    </article>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#F4F8FC] border border-[#DCE8F8] px-4 py-3 flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#876216] shrink-0 mt-1" aria-hidden="true" />
                  <p className="font-body text-xs sm:text-[13.5px] text-[#475569] leading-[1.6]">
                    سعر خدمة نشكا ({formatEgpAmount(EVISA_SERVICE_PRICE_EGP)} ج.م) يشمل الرسوم الحكومية
                    ووثيقة التأمين الطبي المعتمدة قبل بدء رفع الطلب، دون أي مصاريف مخفية
                  </p>
                </div>
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="golden-arc" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* ====================================================================
            SECTION 5 — خطوات التقديم (7 Stages Connected by Thin Gold Line)
           ==================================================================== */}
        <section
          id="evisa-steps"
          className="nashka-section bg-[#F4F8FC] border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="مسار تقديم منظم من البداية حتى الإصدار"
                title="خطوات التقديم السبع"
                description="اضغط على أي مرحلة لعرض شرحها التفصيلي ضمن مسار التأشيرة الإلكترونية"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <div className="relative">
                {/* Thin Gold Connecting Line on Desktop */}
                <div
                  aria-hidden="true"
                  className="hidden xl:block absolute top-[26px] inset-x-10 h-[1.5px] bg-gradient-to-l from-[#C9A13B]/35 via-[#C9A13B] to-[#C9A13B]/35 z-0"
                />
                {/* Vertical Gold Connecting Path on Mobile */}
                <div
                  aria-hidden="true"
                  className="sm:hidden absolute top-6 bottom-6 right-[31px] w-[1.5px] bg-gradient-to-b from-[#C9A13B] via-[#C9A13B]/70 to-[#C9A13B]/35 z-0"
                />

                <ol className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
                  {EVISA_SEVEN_STEPS.map((step) => {
                    const isActive = activeStepNumber === step.stepNumber;
                    return (
                      <li key={step.stepNumber} className="flex">
                        <button
                          type="button"
                          aria-expanded={isActive}
                          onClick={() => setActiveStepNumber(step.stepNumber)}
                          className={[
                            'w-full rounded-2xl border p-4 text-right flex flex-col justify-between transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]',
                            isActive
                              ? 'bg-[#2E2F7F] text-white border-[#C9A13B] shadow-[0_12px_24px_-12px_rgba(46,47,127,0.4)]'
                              : step.highlighted
                                ? 'bg-[#FCF9F0] text-[#17213B] border-[#C9A13B] hover:bg-white'
                                : 'bg-white text-[#17213B] border-[#D8E6F8] hover:border-[#C9A13B]',
                          ].join(' ')}
                        >
                          <div className="flex items-center justify-between gap-2 w-full mb-3">
                            <span
                              className={[
                                'w-8 h-8 rounded-lg font-heading text-xs font-extrabold tabular-nums flex items-center justify-center shrink-0',
                                isActive
                                  ? 'bg-[#C9A13B] text-[#070B3A]'
                                  : step.highlighted
                                    ? 'bg-[#2E2F7F] text-[#F2C96B]'
                                    : 'bg-[#F4F8FC] border border-[#DCE8F8] text-[#2E2F7F]',
                              ].join(' ')}
                            >
                              {step.stepNumber}
                            </span>
                            {step.highlighted && !isActive && (
                              <span className="font-heading text-[11px] font-bold text-[#876216]">
                                نقطة البداية
                              </span>
                            )}
                          </div>
                          <div>
                            <h3
                              className={[
                                'font-heading text-sm sm:text-[15px] font-extrabold leading-snug',
                                isActive ? 'text-white' : 'text-[#2E2F7F]',
                              ].join(' ')}
                            >
                              {step.title}
                            </h3>
                            <p
                              className={[
                                'font-body mt-1 text-xs leading-relaxed',
                                isActive ? 'text-[#DCE9FF]' : 'text-[#525E73]',
                              ].join(' ')}
                            >
                              {step.shortDesc}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>

              {/* Active Stage Explanation Box */}
              <div
                data-testid="evisa-active-step-panel"
                className="mt-5 rounded-2xl bg-white border border-[#C9A13B]/65 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_8px_22px_-14px_rgba(46,47,127,0.12)]"
              >
                <div className="space-y-1">
                  <p className="font-heading text-xs font-bold text-[#876216]">
                    تفاصيل المرحلة {activeStep.stepNumber}
                  </p>
                  <h3 className="font-heading text-base sm:text-lg font-extrabold text-[#2E2F7F]">
                    {activeStep.title}
                  </h3>
                  <p className="font-body text-sm text-[#475569] leading-[1.7]">
                    {activeStep.details}
                  </p>
                </div>
                {activeStep.highlighted && (
                  <button
                    type="button"
                    onClick={handleOpenEligibilityModal}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 rounded-full bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] font-heading text-xs sm:text-sm font-extrabold shrink-0 cursor-pointer"
                  >
                    <span>افحص أهليتك الآن</span>
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="royal-wave" fromColor="#F4F8FC" toColor="#FFFFFF" />

        {/* ====================================================================
            SECTION 6 — البصمة والاشتراطات (Before Travel vs On Arrival + Expandable Conditions)
           ==================================================================== */}
        <section
          id="evisa-biometrics"
          className="nashka-section bg-white border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="ضوابط السفر والدخول"
                title="البصمة والاشتراطات"
                description="الفرق الواضح بين إجراءات التقديم قبل السفر والتسجيل الحيوي عند الوصول"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05} className="space-y-6">
              {/* Two-Part Comparison Card */}
              <div className="rounded-[24px] border border-[#D8E6F8] bg-[#FAFDFE] overflow-hidden grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#D8E6F8] shadow-[0_8px_24px_-14px_rgba(46,47,127,0.1)]">
                {/* Part 1: قبل السفر */}
                <div className="p-5 sm:p-7 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#2E2F7F] text-[#F2C96B] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-[#2E2F7F]">
                        {EVISA_BIOMETRIC_COMPARISON.beforeTravel.title}
                      </h3>
                      <p className="font-body text-xs font-bold text-[#876216]">
                        {EVISA_BIOMETRIC_COMPARISON.beforeTravel.subtitle}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2 pt-1">
                    {EVISA_BIOMETRIC_COMPARISON.beforeTravel.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 font-body text-sm text-[#17213B] leading-[1.65]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C9A13B] shrink-0 mt-2.5" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Part 2: عند الوصول */}
                <div className="p-5 sm:p-7 space-y-3 bg-white">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#FCF9F0] border border-[#C9A13B] text-[#876216] flex items-center justify-center shrink-0">
                      <PlaneLanding className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-[#2E2F7F]">
                        {EVISA_BIOMETRIC_COMPARISON.onArrival.title}
                      </h3>
                      <p className="font-body text-xs font-bold text-[#876216]">
                        {EVISA_BIOMETRIC_COMPARISON.onArrival.subtitle}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-2 pt-1">
                    {EVISA_BIOMETRIC_COMPARISON.onArrival.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 font-body text-sm text-[#17213B] leading-[1.65]"
                      >
                        <Fingerprint className="w-4 h-4 text-[#C9A13B] shrink-0 mt-1" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Expandable Additional Conditions */}
              <div className="space-y-2.5">
                {EVISA_BIOMETRIC_COMPARISON.expandableConditions.map((cond) => {
                  const isOpen = openConditionId === cond.id;
                  return (
                    <div
                      key={cond.id}
                      className="rounded-2xl border border-[#DCE8F8] bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenConditionId(isOpen ? null : cond.id)}
                        className="w-full min-h-[54px] px-4 sm:px-6 py-3 text-right flex items-center justify-between gap-3 hover:bg-[#F4F8FC] transition-colors cursor-pointer"
                      >
                        <span className="font-heading text-sm sm:text-base font-bold text-[#2E2F7F]">
                          {cond.title}
                        </span>
                        <ChevronDown
                          className={[
                            'w-4 h-4 text-[#876216] shrink-0 transition-transform duration-200',
                            isOpen ? 'rotate-180' : '',
                          ].join(' ')}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 sm:px-6 pb-4 pt-2 border-t border-[#E8EDF4] bg-[#F4F8FC]/65">
                          <p className="font-body text-sm text-[#475569] leading-[1.7]">
                            {cond.body}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="flight-trail" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* ====================================================================
            SECTION 7 — الأسئلة الشائعة (Egyptian Eligibility First, Single-Col Mobile)
           ==================================================================== */}
        <section
          id="evisa-faq"
          className="nashka-section bg-[#F4F8FC] border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="إجابات واضحة ومباشرة"
                title="الأسئلة الشائعة"
                description="الأهلية للمصريين، البصمة، المستندات، والتكلفة الكاملة للتأشيرة الإلكترونية"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <FaqAccordion items={EVISA_FAQ_ITEMS} columns={1} enableFiltering={false} />
            </NashkaReveal>
          </div>
        </section>

        {/* ====================================================================
            SECTION 8 — الدعوة الختامية والتذييل
           ==================================================================== */}
        <section className="pt-[var(--section-py)] pb-12 sm:pb-16 lg:pb-20 bg-white">
          <div className="nashka-shell-container">
            <NashkaReveal>
              <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-[#F4F8FC] text-[#17213B] px-4 py-6 sm:px-8 sm:py-10 lg:px-12 border border-[#C9A13B]/65 shadow-[0_10px_28px_-16px_rgba(46,47,127,0.12)]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-7 text-right">
                    <p className="font-heading text-xs font-bold text-[#876216] mb-1.5">
                      مراجعة فورية للأهلية مع فريق نشكا
                    </p>
                    <h2 className="font-heading text-[length:var(--text-h2)] font-extrabold text-[#2E2F7F] leading-snug">
                      جاهز للتحقق من أهليتك للتأشيرة الإلكترونية؟
                    </h2>
                    <p className="font-body mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                      أجب عن أسئلة الأهلية المبدئية أو تواصل مباشرة عبر واتساب لتحديد مسارك الصحيح
                    </p>
                  </div>

                  <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch sm:items-center md:items-stretch lg:items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleOpenEligibilityModal}
                      className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 rounded-full bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] font-heading text-sm sm:text-[15px] font-extrabold shadow-[0_10px_22px_-10px_rgba(201,161,59,0.55)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>ابدأ مراجعة أهليتك</span>
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <Button
                      href={CONTACT_CONFIG.getWhatsappHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline"
                      size="lg"
                      leadingIcon={MessageCircle}
                      leadingIconClassName="text-[#C9A13B]"
                      className="bg-white border-[#DDE7F3] text-[#2E2F7F]"
                    >
                      <span>تواصل عبر واتساب</span>
                    </Button>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#DCE8F8] flex flex-wrap items-center gap-6 text-xs sm:text-sm text-[#525E73]">
                  <a
                    href={CONTACT_CONFIG.getPhoneHref()}
                    className="inline-flex items-center gap-2 hover:text-[#2E2F7F]"
                  >
                    <NashkaIcon icon={Phone} size="sm" tone="gold" />
                    <span>هاتف الشركة:</span>
                    <span dir="ltr" className="font-en font-bold text-[#17213B] tabular-nums">
                      {CONTACT_CONFIG.companyPhoneDisplay}
                    </span>
                  </a>
                  <a
                    href={CONTACT_CONFIG.getWhatsappHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#2E2F7F]"
                  >
                    <NashkaIcon icon={MessageCircle} size="sm" tone="gold" />
                    <span>واتساب الاستفسارات:</span>
                    <span dir="ltr" className="font-en font-bold text-[#17213B] tabular-nums">
                      {CONTACT_CONFIG.whatsappDisplay}
                    </span>
                  </a>
                </div>
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="royal-wave" fromColor="#FFFFFF" toColor="#13186D" />
      </div>

      <PreEligibilityModal
        isOpen={isEligibilityModalOpen}
        onClose={() => setIsEligibilityModalOpen(false)}
        onApplyRecommendedTrack={(trackId) => {
          setSelectedTrackId(trackId);
          document.getElementById('eligibility')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />
    </CustomerLayout>
  );
}
