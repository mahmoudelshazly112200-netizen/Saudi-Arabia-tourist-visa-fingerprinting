import React, { useState } from 'react';
import {
  CheckCircle2,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { NashkaFlowDivider } from '../../components/layout/NashkaFlowDivider';
import { SectionHeader } from '../../components/common/SectionHeader';
import { FaqAccordion } from '../../components/faq/FaqAccordion';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { ResilientImage } from '../../components/ui/ResilientImage';
import { CONTACT_CONFIG } from '../../constants/brand';
import { GENERATED_IMAGES } from '../../constants/content';
import {
  UMRAH_BENEFITS,
  UMRAH_DOCUMENTS,
  UMRAH_FAQ_ITEMS,
  UMRAH_NAV_LINKS,
  UMRAH_OVERVIEW_SPECS,
  UMRAH_STEPS,
  UMRAH_WHATSAPP_MESSAGE,
} from '../../constants/umrahContent';
import { usePageMeta } from '../../hooks/usePageMeta';
import { ArrowRtlLineIcon } from '../../sections/Hero/HeroIcons';

export function UmrahVisaPage() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  usePageMeta({
    title: 'تأشيرة العمرة | نشكا للسياحة',
    description:
      'خدمة مخصصة لاستخراج تأشيرة العمرة عبر نشكا للسياحة: تجهيز ومراجعة المستندات، التأمين الطبي، وإرشادات نسك ومتابعة مستمرة حتى صدور التأشيرة',
    robots: 'index, follow',
    canonicalPath: '/umrah-visa',
  });

  const umrahWhatsappHref = CONTACT_CONFIG.getWhatsappHref(UMRAH_WHATSAPP_MESSAGE);

  return (
    <CustomerLayout
      navLinks={UMRAH_NAV_LINKS}
      headerCtaLabel="احجز تأشيرة العمرة"
      headerCtaHref={umrahWhatsappHref}
      hasDarkHero
      showPricingInFooter={false}
    >
      <div className="nashka-flow-page" dir="rtl">
        {/* ====================================================================
            HERO: Framed Haramain Editorial Showcase (Strictly Isolated for Umrah)
           ==================================================================== */}
        <section
          id="umrah-hero"
          aria-label="تأشيرة العمرة"
          className="relative w-full md:min-h-[780px] min-[1440px]:min-h-[800px] min-[1920px]:min-h-[920px] overflow-hidden flex flex-col justify-between bg-gradient-to-br from-[#070B3A] via-[#0F1458] to-[#191D6A] text-white font-heading border-b border-[#D6AD55]/35"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{
              background:
                'radial-gradient(ellipse 64% 66% at 18% 45%, rgba(201, 161, 59, 0.14) 0%, rgba(46, 47, 127, 0.25) 42%, rgba(7, 11, 58, 0) 74%)',
            }}
          />

          <div className="relative z-10 nashka-shell-container pt-[calc(var(--header-h)+24px)] pb-8 md:pt-[calc(var(--header-h)+32px)] md:pb-12 min-[1920px]:pt-[calc(var(--header-h)+40px)] min-[1920px]:pb-14 flex-1 flex items-center">
            <div className="w-full flex flex-col lg:grid lg:grid-cols-[minmax(0,1fr)_var(--hero-img-w)] items-center gap-7 md:gap-9 lg:gap-10 min-[1440px]:gap-12 min-[1920px]:gap-14">
              <div className="w-full flex flex-col items-start text-right min-w-0">
                <div className="flex items-center gap-2.5 text-xs sm:text-[13px] min-[1440px]:text-sm font-heading font-bold text-[#F2C96B]">
                  <span className="w-7 h-[1.5px] bg-[#C9A13B] shrink-0" aria-hidden="true" />
                  <span>نشكا للسياحة</span>
                  <span aria-hidden="true" className="text-[#C9A13B]">·</span>
                  <span>خدمة ضيوف الرحمن</span>
                </div>

                <h1 className="font-heading mt-3 text-[length:var(--hero-h1-size)] font-extrabold leading-[1.15] tracking-tight text-white">
                  تأشيرة العمرة
                </h1>

                <p className="font-heading mt-2.5 md:mt-3 text-[length:var(--hero-lead-size)] font-bold leading-[1.38] text-[#F2C96B]">
                  رحلتك إلى بيت الله الحرام بتنظيم موثوق
                </p>

                <p className="font-body mt-3 md:mt-3.5 w-full text-[length:var(--hero-desc-size)] leading-[1.7] max-w-[44ch] text-[#DCE9FF]/95">
                  نجهّز ملف تأشيرة العمرة بدقة كاملة، وننسّق التأمين الطبي ومواعيد المتابعة حتى
                  استلام التأشيرة والاستعداد للسفر
                </p>

                <div className="mt-6 md:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-3.5">
                  <a
                    href={umrahWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-w-[225px] h-[var(--hero-btn-h)] px-7 min-[1440px]:px-8 min-[1920px]:px-10 font-heading text-[15px] md:text-[16px] min-[1440px]:text-[17px] min-[1920px]:text-[18px] font-extrabold bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] rounded-xl shadow-[0_16px_36px_-10px_rgba(201,161,59,0.58)] whitespace-nowrap transition-colors"
                  >
                    <span>احجز تأشيرة العمرة الآن</span>
                    <ArrowRtlLineIcon className="w-[18px] h-[18px] min-[1920px]:w-5 min-[1920px]:h-5 text-[#070B3A] shrink-0" />
                  </a>

                  <a
                    href={CONTACT_CONFIG.getPhoneHref()}
                    className="inline-flex items-center justify-center gap-2 h-[var(--hero-btn-h)] px-5 min-[1440px]:px-6 min-[1920px]:px-8 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 font-heading text-[14.5px] md:text-[15.5px] min-[1440px]:text-[16px] min-[1920px]:text-[17px] font-bold text-[#EBF2FF] hover:text-[#F2C96B] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#F2C96B]" aria-hidden="true" />
                    <span>تواصل مع مستشار العمرة</span>
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-[13px] min-[1440px]:text-sm text-[#DCE9FF]">
                  <span>مراجعة فورية للملف</span>
                  <span aria-hidden="true" className="text-[#C9A13B]">·</span>
                  <span>التأمين الطبي المعتمد</span>
                  <span aria-hidden="true" className="text-[#C9A13B]">·</span>
                  <span>إرشادات نسك</span>
                </div>
              </div>

              <div className="w-full max-w-[var(--hero-img-w)] lg:w-[var(--hero-img-w)] mx-auto lg:mx-0 min-w-0 shrink-0">
                <div className="relative overflow-hidden rounded-[22px] sm:rounded-[26px] border border-[#C9A13B]/55 bg-[#0A0F4A] shadow-[0_26px_58px_-20px_rgba(4,6,30,0.85)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {!heroImgFailed ? (
                      <img
                        src={GENERATED_IMAGES.umrahCourtyard}
                        alt="رحاب المسجد الحرام وأجواء العمرة المباركة"
                        loading="eager"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImgFailed(true)}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#10145F] flex items-center justify-center text-[#F2C96B] font-heading font-bold">
                        مكة المكرمة والمدينة المنورة
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070B3A]/88 via-[#070B3A]/35 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 z-10 px-4 sm:px-6 pb-4 pt-6 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-heading text-lg sm:text-xl font-extrabold text-white">
                          مكة المكرمة والمدينة المنورة
                        </p>
                        <p className="font-body text-xs sm:text-[13.5px] text-[#DCE9FF]">
                          تنسيق كامل لملف العمرة والتأمين الطبي وتصاريح نسك
                        </p>
                      </div>
                      <span className="font-heading text-xs sm:text-sm font-bold text-[#F2C96B] shrink-0">
                        تنظيم معتمد
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Bottom Umrah Architectural Fact Rail */}
          <div className="relative z-10 border-t border-white/15 bg-[#070B3A]/55 backdrop-blur-sm">
            <div className="nashka-shell-container">
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/12 border-x border-white/12">
                {UMRAH_OVERVIEW_SPECS.map((spec, idx) => (
                  <div
                    key={spec.id}
                    className="bg-[#0B104E]/80 px-3.5 py-3.5 sm:px-5 sm:py-4 flex flex-col justify-between gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <dt className="font-heading text-[14.5px] sm:text-[17px] font-extrabold text-[#F2C96B]">
                        {spec.value}
                      </dt>
                      <span className="font-heading text-[11px] font-bold text-white/60 tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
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
            UMRAH OVERVIEW SPECS
           ==================================================================== */}
        <section className="nashka-section bg-white border-b border-[#E6ECF4]">
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="خدمة مخصصة لضيوف الرحمن"
                title="معلومات تأشيرة العمرة"
                description="تنظيم إداري دقيق يراعي متطلبات العمرة الرسمية وموسم السفر"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {UMRAH_OVERVIEW_SPECS.map((spec, idx) => (
                  <article
                    key={spec.id}
                    className="rounded-[20px] bg-[#FAFDFE] border border-[#D8E6F8] hover:border-[#C9A13B] p-5 flex flex-col justify-between transition-colors shadow-[0_6px_18px_-12px_rgba(22,26,141,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#F4F8FC] border border-[#DCE8F8] text-[#161A8D] flex items-center justify-center">
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <span className="font-heading text-xs font-extrabold text-[#876216] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div>
                      <p className="font-heading text-xl font-extrabold text-[#161A8D]">
                        {spec.value}
                      </p>
                      <h3 className="font-heading mt-1 text-sm font-bold text-[#17213B]">
                        {spec.label}
                      </h3>
                      <p className="font-body mt-1.5 text-xs sm:text-[13px] text-[#525E73] leading-relaxed">
                        {spec.note}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="royal-wave" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* ====================================================================
            UMRAH BENEFITS & HARAMAIN HIGHLIGHTS
           ==================================================================== */}
        <section
          id="umrah-benefits"
          className="nashka-section bg-[#F4F8FC] border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="رعاية متكاملة من نشكا"
                title="مزايا تأشيرة العمرة"
                description="اهتمام بالتفاصيل وتيسير الإجراءات لتتفرغ للعبادة والطمأنينة"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                {UMRAH_BENEFITS.map((benefit) => (
                  <article
                    key={benefit.numberLabel}
                    className="rounded-[20px] bg-white border border-[#D8E6F8] hover:border-[#C9A13B] p-5 sm:p-6 flex flex-col justify-between shadow-[0_6px_18px_-12px_rgba(22,26,141,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="w-9 h-9 rounded-xl bg-[#FCF9F0] border border-[#C9A13B]/50 text-[#876216] flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                      <span className="font-heading text-xs font-extrabold text-[#876216] tabular-nums">
                        {benefit.numberLabel}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-[#161A8D]">
                        {benefit.title}
                      </h3>
                      <p className="font-body mt-1.5 text-sm text-[#525E73] leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </NashkaReveal>

            {/* Haramain Showcase Diptych */}
            <NashkaReveal delay={0.08} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {[
                {
                  city: 'مكة المكرمة',
                  landmark: 'المسجد الحرام والكعبة المشرفة',
                  img: GENERATED_IMAGES.makkahHaram,
                },
                {
                  city: 'المدينة المنورة',
                  landmark: 'المسجد النبوي الشريف والروضة الشريفة',
                  img: GENERATED_IMAGES.madinahMosque,
                },
              ].map((place) => (
                <article
                  key={place.city}
                  className="relative h-[220px] sm:h-[260px] rounded-[22px] overflow-hidden border border-[#C9A13B]/50 shadow-[0_12px_28px_-14px_rgba(16,20,95,0.28)]"
                >
                  <ResilientImage
                    src={place.img}
                    alt={`${place.city} — ${place.landmark}`}
                    fallbackLabel={place.city}
                    containerClassName="absolute inset-0 w-full h-full"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#080B3B]/90 via-[#080B3B]/35 to-transparent"
                  />
                  <div className="relative z-10 h-full flex flex-col justify-end p-5 text-white">
                    <h3 className="font-heading text-xl font-extrabold">{place.city}</h3>
                    <p className="font-body mt-1 text-xs sm:text-sm text-[#DCE9FF] inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F2C96B]" aria-hidden="true" />
                      <span>{place.landmark}</span>
                    </p>
                  </div>
                </article>
              ))}
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="flight-trail" fromColor="#F4F8FC" toColor="#FFFFFF" />

        {/* ====================================================================
            UMRAH DOCUMENTS
           ==================================================================== */}
        <section
          id="umrah-documents"
          className="nashka-section bg-white border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="متطلبات ميسرة"
                title="المستندات المطلوبة للعمرة"
                description="جهّز أوراقك الأساسية ليقوم فريقنا بمراجعتها فورًا وبدء الإجراءات"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
                {UMRAH_DOCUMENTS.map((doc) => (
                  <article
                    key={doc.numberLabel}
                    className="rounded-[22px] border border-[#D8E6F8] bg-white p-5 sm:p-6 flex flex-col justify-between shadow-[0_6px_18px_-12px_rgba(22,26,141,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="w-10 h-10 rounded-xl bg-[#F4F8FC] border border-[#DCE8F8] text-[#161A8D] flex items-center justify-center">
                        <FileCheck2 className="w-5 h-5" />
                      </span>
                      <span className="font-heading text-xs font-extrabold text-[#876216] bg-[#FCF9F0] border border-[#C9A13B]/50 px-2.5 py-1 rounded-lg tabular-nums">
                        {doc.numberLabel}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-[#161A8D]">
                        {doc.title}
                      </h3>
                      <p className="font-body mt-2 text-sm text-[#525E73] leading-relaxed">
                        {doc.description}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-[#E8EDF4] font-heading text-xs font-bold text-[#876216]">
                      {doc.timing}
                    </p>
                  </article>
                ))}
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="horizon-skyline" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* ====================================================================
            UMRAH APPLICATION STEPS
           ==================================================================== */}
        <section
          id="umrah-steps"
          className="nashka-section bg-[#F4F8FC] border-b border-[#E6ECF4]"
        >
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="خطوات واضحة ومرتبة"
                title="خطوات التقديم لتأشيرة العمرة"
                description="نرافقك خطوة بخطوة من تجهيز الملف حتى استلام التأشيرة"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                {UMRAH_STEPS.map((step) => (
                  <li
                    key={step.stepNumber}
                    className="rounded-[20px] bg-white border border-[#D8E6F8] p-5 flex flex-col justify-between shadow-[0_6px_18px_-12px_rgba(22,26,141,0.08)]"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-heading text-xs font-extrabold text-[#070B3A] bg-[#C9A13B] px-2.5 py-1 rounded-lg tabular-nums">
                        المرحلة {step.stepNumber}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-[#161A8D]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-extrabold text-[#161A8D]">
                        {step.title}
                      </h3>
                      <p className="font-body mt-1.5 text-sm text-[#525E73] leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="golden-arc" fromColor="#F4F8FC" toColor="#FFFFFF" />

        {/* ====================================================================
            UMRAH FAQ
           ==================================================================== */}
        <section id="umrah-faq" className="nashka-section bg-white border-b border-[#E6ECF4]">
          <div className="nashka-shell-container">
            <NashkaReveal>
              <SectionHeader
                kicker="استفسارات المعتمرين"
                title="الأسئلة الشائعة عن تأشيرة العمرة"
                description="أبرز الإجابات حول المستندات والتنظيم وإجراءات السفر للعمرة"
                align="center"
              />
            </NashkaReveal>

            <NashkaReveal delay={0.05}>
              <FaqAccordion items={UMRAH_FAQ_ITEMS} columns={1} enableFiltering={false} />
            </NashkaReveal>
          </div>
        </section>

        {/* ====================================================================
            CLOSING UMRAH CTA
           ==================================================================== */}
        <section className="pt-[var(--section-py)] pb-12 sm:pb-16 lg:pb-20 bg-[#F4F8FC]">
          <div className="nashka-shell-container">
            <NashkaReveal>
              <div className="rounded-2xl md:rounded-3xl bg-white border border-[#C9A13B]/65 p-5 sm:p-9 lg:p-11 shadow-[0_10px_28px_-16px_rgba(22,26,141,0.12)]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                  <div className="md:col-span-7">
                    <p className="font-heading text-xs font-bold text-[#876216] mb-1">
                      خدمة حجز ومتابعة تأشيرة العمرة
                    </p>
                    <h2 className="font-heading text-[length:var(--text-h2)] font-extrabold text-[#161A8D]">
                      جاهز لترتيب رحلة العمرة؟
                    </h2>
                    <p className="font-body mt-2 text-sm sm:text-base text-[#475569] leading-relaxed">
                      تواصل مع فريق نشكا لتحديد الموعد المناسب ومراجعة أوراقك قبل البدء
                    </p>
                  </div>
                  <div className="md:col-span-5 flex flex-col sm:flex-row md:flex-col lg:flex-row justify-end gap-3">
                    <Button
                      href={umrahWhatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="whatsapp"
                      size="lg"
                      leadingIcon={MessageCircle}
                      leadingIconClassName="text-[#D6AD55]"
                    >
                      <span>تواصل عبر واتساب</span>
                    </Button>
                    <Button
                      href={CONTACT_CONFIG.getPhoneHref()}
                      variant="outline"
                      size="lg"
                      leadingIcon={Phone}
                    >
                      <span dir="ltr" className="font-en tabular-nums">
                        {CONTACT_CONFIG.companyPhoneDisplay}
                      </span>
                    </Button>
                  </div>
                </div>
              </div>
            </NashkaReveal>
          </div>
        </section>

        <NashkaFlowDivider variant="royal-wave" fromColor="#F4F8FC" toColor="#13186D" />
      </div>
    </CustomerLayout>
  );
}
