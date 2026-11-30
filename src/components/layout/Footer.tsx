import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { CONTACT_CONFIG, VISA_SERVICE_CONFIG } from '../../constants/brand';
import { formatEgpAmount } from '../../utils/formatters';
import { NashkaLogo } from '../ui/NashkaLogo';
import { NashkaIcon } from '../ui/NashkaIcon';
import { TRACKING_CONFIG } from '../../tracking/config';
import { openConsentPreferences } from '../../tracking/consentManager';
import {
  trackCtaClick,
  trackEmailClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

interface FooterProps {
  showPricingNote?: boolean;
}

export function Footer({ showPricingNote = true }: FooterProps) {
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden bg-[#13186D] text-white border-t border-white/15"
    >
      <div className="relative z-10 nashka-shell-container pt-8 pb-24 md:py-13">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-8 gap-y-6 md:gap-y-10 pb-6 md:pb-11 border-b border-white/15 items-start">
          {/* 1. Brand Identity (Right on Desktop) */}
          <div className="lg:col-span-4">
            <div className="flex flex-col items-start gap-2">
              <Link
                to="/"
                aria-label="نشكا للسياحة — الصفحة الرئيسية"
                className="inline-flex items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6AD55]"
              >
                <NashkaLogo variant="dark" size="md" />
              </Link>
              <p className="font-heading text-[13px] font-bold text-[#E3C37B] tracking-wide">
                {CONTACT_CONFIG.brandNameAr}
                <span className="text-white/40 mx-2" aria-hidden="true">|</span>
                <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en">
                  {CONTACT_CONFIG.brandNameEn}
                </span>
              </p>
            </div>

            <p className="mt-2.5 md:mt-3 text-[14px] md:text-[length:var(--text-body)] font-normal text-white/90 leading-[1.62] md:leading-[1.72] md:max-w-md">
              خدمة متخصصة لتجهيز طلبات التأشيرة السياحية السعودية، وحجز مواعيد البصمة، ومتابعة
              الطلبات حتى صدور النتيجة
            </p>

            {showPricingNote && (
              <p className="mt-3 md:mt-3.5 text-[length:var(--text-caption)] text-white font-bold leading-[1.6] tabular-nums flex flex-wrap items-center gap-2">
                <span className="w-4 h-[1.5px] rounded-full bg-[#D6AD55] shrink-0" aria-hidden="true" />
                <span>السعر المعتمد:</span>
                <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en text-[#E3C37B]">
                  {formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)}
                </span>
                <span>{VISA_SERVICE_CONFIG.currencyLabelAr} للفرد الواحد</span>
              </p>
            )}

            {(CONTACT_CONFIG.commercialRegisterNo || CONTACT_CONFIG.tourismLicenseNo) && (
              <div className="mt-2.5 md:mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[length:var(--text-caption)] text-white/85">
                {CONTACT_CONFIG.commercialRegisterNo && (
                  <span>
                    السجل التجاري:{' '}
                    <strong className="font-en text-white tabular-nums [unicode-bidi:isolate]" dir="ltr">
                      {CONTACT_CONFIG.commercialRegisterNo}
                    </strong>
                  </span>
                )}
                {CONTACT_CONFIG.tourismLicenseNo && (
                  <span>
                    الترخيص السياحي:{' '}
                    <strong className="font-en text-white tabular-nums [unicode-bidi:isolate]" dir="ltr">
                      {CONTACT_CONFIG.tourismLicenseNo}
                    </strong>
                  </span>
                )}
              </div>
            )}
          </div>

          {/* 2. Customer Platform Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[length:var(--text-h3)] font-bold text-white leading-[1.3] min-h-[34px] md:min-h-[38px] pb-2 md:pb-2.5 mb-2 md:mb-3 border-b border-white/15 flex items-center gap-2 w-full">
              <span className="w-3.5 h-[2px] rounded-full bg-[#D6AD55] shrink-0" aria-hidden="true" />
              <span>روابط سريعة</span>
            </h3>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-x-3 gap-y-0.5 md:space-y-1 text-[length:var(--text-caption)] text-white/90">
              <li>
                <Link
                  to="/"
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  صفحة التأشيرة السياحية
                </Link>
              </li>
              <li>
                <Link
                  to="/saudi-electronic-tourist-visa"
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  التأشيرة السياحية الإلكترونية
                </Link>
              </li>
              <li>
                <Link
                  to="/umrah-visa"
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  تأشيرة العمرة
                </Link>
              </li>
              <li>
                <Link
                  to="/apply"
                  onClick={() =>
                    trackCtaClick({
                      button_name: 'footer_apply_link',
                      button_location: 'footer_quick_links',
                      section_name: 'footer',
                      event_source: 'footer',
                      target_path: '/apply',
                    })
                  }
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  نموذج تقديم الطلب
                </Link>
              </li>
              <li>
                <Link
                  to="/track"
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  متابعة حالة الطلب
                </Link>
              </li>
              <li>
                <Link
                  to="/faq"
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#E3C37B] transition-colors inline-flex items-center min-h-[38px] md:min-h-[42px] py-1 md:py-0 leading-[1.35]"
                >
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. Approved Contact Channels */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[length:var(--text-h3)] font-bold text-white leading-[1.3] min-h-[34px] md:min-h-[38px] pb-2 md:pb-2.5 mb-2.5 md:mb-3 border-b border-white/15 flex items-center gap-2 w-full">
              <span className="w-3.5 h-[2px] rounded-full bg-[#D6AD55] shrink-0" aria-hidden="true" />
              <span>قنوات التواصل</span>
            </h3>
            <ul className="space-y-1.5 md:space-y-2 text-[length:var(--text-caption)]">
              <li>
                <a
                  href={CONTACT_CONFIG.getPhoneHref()}
                  onClick={() =>
                    trackPhoneClick({
                      button_name: 'footer_phone_link',
                      button_location: 'footer_contact_channels',
                      section_name: 'footer',
                      event_source: 'footer',
                    })
                  }
                  className="flex items-center gap-2.5 text-white/90 hover:text-white transition-colors min-h-[40px] md:min-h-[44px] px-3 py-1.5 md:px-0 md:py-0 rounded-xl md:rounded-none bg-white/[0.06] md:bg-transparent border border-white/15 md:border-0"
                >
                  <NashkaIcon icon={Phone} size="sm" tone="gold" />
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span>هاتف الشركة:</span>
                    <span
                      dir="ltr"
                      className="inline-block [unicode-bidi:isolate] font-en font-bold text-white tabular-nums"
                    >
                      {CONTACT_CONFIG.companyPhoneIntlDisplay}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={CONTACT_CONFIG.getWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      button_name: 'footer_whatsapp_link',
                      button_location: 'footer_contact_channels',
                      section_name: 'footer',
                      event_source: 'footer',
                    })
                  }
                  className="flex items-center gap-2.5 text-white/90 hover:text-white transition-colors min-h-[40px] md:min-h-[44px] px-3 py-1.5 md:px-0 md:py-0 rounded-xl md:rounded-none bg-white/[0.06] md:bg-transparent border border-white/15 md:border-0"
                >
                  <NashkaIcon icon={MessageCircle} size="sm" tone="gold" />
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span>واتساب:</span>
                    <span
                      dir="ltr"
                      className="inline-block [unicode-bidi:isolate] font-en font-bold text-white tabular-nums"
                    >
                      {CONTACT_CONFIG.whatsappIntlDisplay}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  onClick={() =>
                    trackEmailClick({
                      button_name: 'footer_email_link',
                      button_location: 'footer_contact_channels',
                      section_name: 'footer',
                      event_source: 'footer',
                    })
                  }
                  className="flex items-center gap-2.5 text-white/90 hover:text-white transition-colors min-h-[40px] md:min-h-[44px] px-3 py-1.5 md:px-0 md:py-0 rounded-xl md:rounded-none bg-white/[0.06] md:bg-transparent border border-white/15 md:border-0 min-w-0"
                >
                  <NashkaIcon icon={Mail} size="sm" tone="gold" />
                  <span className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span>البريد الإلكتروني:</span>
                    <span
                      className="font-en text-white font-medium text-right break-all [unicode-bidi:isolate]"
                      dir="ltr"
                    >
                      {CONTACT_CONFIG.email}
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* 4. Service & Privacy Policies */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[length:var(--text-h3)] font-bold text-white leading-[1.3] min-h-[34px] md:min-h-[38px] pb-2 md:pb-2.5 mb-2.5 md:mb-3 border-b border-white/15 flex items-center gap-2 w-full">
              <NashkaIcon icon={ShieldCheck} size="sm" tone="gold" />
              <span>السياسات والضوابط</span>
            </h3>
            <ul className="space-y-1.5 md:space-y-2.5 text-[length:var(--text-caption)] text-white/90 leading-[1.6] md:leading-[1.65]">
              <li>تُستخدم بيانات ومستندات المتقدم حصريًا لتجهيز طلب التأشيرة وحجز موعد البصمة</li>
              <li>تخضع الموافقة النهائية على إصدار التأشيرة للجهات المختصة بالمملكة العربية السعودية</li>
              <li className="flex flex-wrap items-center gap-x-4 gap-y-1 md:block">
                <Link
                  to="/faq"
                  className="text-[#E3C37B] hover:text-white font-bold inline-flex items-center min-h-[38px] md:min-h-[42px] transition-colors"
                >
                  الاطلاع على ضوابط وسياسة الخدمة
                </Link>
              </li>
              {TRACKING_CONFIG.TRACKING_ENABLED && TRACKING_CONFIG.CONSENT_REQUIRED && (
                <li>
                  <button
                    type="button"
                    data-testid="footer-privacy-preferences-btn"
                    onClick={openConsentPreferences}
                    className="text-white/90 hover:text-white underline underline-offset-4 text-[length:var(--text-caption)] font-medium inline-flex items-center min-h-[38px] md:min-h-[42px] cursor-pointer transition-colors"
                  >
                    تفضيلات الخصوصية والتتبع
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-5 md:pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 md:gap-3 text-[length:var(--text-caption)] text-white/85 leading-[1.65] md:leading-[1.7]">
          <p className="tabular-nums">
            {CONTACT_CONFIG.brandNameAr} ·{' '}
            <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-bold text-white">
              {CONTACT_CONFIG.brandNameEn}
            </span>{' '}
            ·{' '}
            <span className="whitespace-nowrap">
              جميع الحقوق محفوظة ©{' '}
              <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en">
                2026
              </span>
            </span>
          </p>
          <p className="text-white/80">تجهيز احترافي ومتابعة مستمرة لطلبات التأشيرة السياحية السعودية</p>
        </div>
      </div>
    </footer>
  );
}
