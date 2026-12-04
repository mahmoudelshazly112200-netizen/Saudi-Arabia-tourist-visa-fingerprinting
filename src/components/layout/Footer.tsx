import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { NashkaLogo } from '../ui/NashkaLogo';
import { TRACKING_CONFIG } from '../../tracking/config';
import { openConsentPreferences } from '../../tracking/consentManager';
import {
  trackEmailClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

interface FooterProps {
  showPricingNote?: boolean;
}

export function Footer(_props: FooterProps) {
  const currentYear = new Date().getFullYear();
  const commercialRegisterNo = CONTACT_CONFIG.commercialRegisterNo || '233848';

  return (
    <footer
      dir="rtl"
      className="relative w-full bg-[#1B1C54] text-[#FFFFFF] font-cairo pt-[32px] pb-[76px] md:py-[48px]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Row 1: Brand Identity + Direct Contact Channels */}
        <div
          data-testid="footer-main-row"
          className="flex flex-col md:flex-row items-center justify-between gap-[16px] md:gap-[24px] pb-[20px] md:pb-[24px] border-b border-white/15"
        >
          {/* Logo & Commercial Register */}
          <div className="flex flex-col sm:flex-row items-center gap-[8px] sm:gap-[16px]">
            <Link
              to="/"
              aria-label="نشكا للسياحة — الصفحة الرئيسية"
              className="inline-flex items-center min-h-[44px] rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A13B]"
            >
              <NashkaLogo
                variant="dark"
                imgClassName="w-[132px] md:w-[148px] lg:w-[160px] h-auto"
              />
            </Link>

            <span
              aria-hidden="true"
              className="hidden sm:inline-block w-px h-[24px] bg-white/20"
            />

            <p className="m-0 font-cairo font-medium text-[#E4E9F6] leading-[1.4] text-[13px] md:text-[14px] whitespace-nowrap">
              السجل التجاري:{' '}
              <span
                dir="ltr"
                className="inline-block [unicode-bidi:isolate] font-bold text-[#FFFFFF] tabular-nums"
              >
                {commercialRegisterNo}
              </span>
            </p>
          </div>

          {/* Clear Contact Strip (Phone Number + 3 Accessible Gold Channel Buttons) */}
          <div className="flex flex-wrap items-center justify-center gap-[12px] sm:gap-[16px]">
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
              dir="ltr"
              className="inline-flex items-center min-h-[44px] px-2 [unicode-bidi:isolate] font-cairo font-bold text-[#FFFFFF] hover:text-[#C9A13B] leading-[1.4] text-[15px] md:text-[16px] tabular-nums whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B] rounded-[8px]"
            >
              {CONTACT_CONFIG.companyPhoneIntlDisplay}
            </a>

            <span aria-hidden="true" className="hidden sm:inline-block w-px h-[20px] bg-white/20" />

            <div className="flex items-center gap-[10px]">
              <a
                href={CONTACT_CONFIG.getPhoneHref()}
                aria-label="الاتصال الهاتفي"
                title="الهاتف"
                onClick={() =>
                  trackPhoneClick({
                    button_name: 'footer_phone_icon',
                    button_location: 'footer_contact_icons',
                    section_name: 'footer',
                    event_source: 'footer',
                  })
                }
                className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/8 border border-white/15 text-[#C9A13B] hover:bg-[#C9A13B] hover:border-[#C9A13B] hover:text-[#1B1C54] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B]"
              >
                <Phone
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href={CONTACT_CONFIG.getWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="تواصل عبر واتساب"
                title="واتساب"
                onClick={() =>
                  trackWhatsAppClick({
                    button_name: 'footer_whatsapp_icon',
                    button_location: 'footer_contact_icons',
                    section_name: 'footer',
                    event_source: 'footer',
                  })
                }
                className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/8 border border-white/15 text-[#C9A13B] hover:bg-[#C9A13B] hover:border-[#C9A13B] hover:text-[#1B1C54] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B]"
              >
                <MessageCircle
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${CONTACT_CONFIG.email}`}
                aria-label="إرسال بريد إلكتروني"
                title={CONTACT_CONFIG.email.toLowerCase()}
                onClick={() =>
                  trackEmailClick({
                    button_name: 'footer_email_icon',
                    button_location: 'footer_contact_icons',
                    section_name: 'footer',
                    event_source: 'footer',
                  })
                }
                className="inline-flex items-center justify-center w-[44px] h-[44px] rounded-[10px] bg-white/8 border border-white/15 text-[#C9A13B] hover:bg-[#C9A13B] hover:border-[#C9A13B] hover:text-[#1B1C54] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B]"
              >
                <Mail
                  className="w-[18px] h-[18px]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Row 2: Centered Copyright + Essential Legal Controls */}
        <div className="pt-[16px] md:pt-[24px] flex flex-col sm:flex-row items-center justify-center gap-x-[16px] gap-y-[4px] text-center">
          <p className="m-0 font-cairo font-medium text-[#E4E9F6]/90 leading-[1.5] text-[12.5px] md:text-[13.5px] tabular-nums">
            جميع الحقوق محفوظة ©{' '}
            <span dir="ltr" className="inline-block [unicode-bidi:isolate]">
              {currentYear}
            </span>{' '}
            {CONTACT_CONFIG.brandNameAr}
          </p>

          <span
            aria-hidden="true"
            className="hidden sm:inline-block w-px h-[16px] bg-white/25"
          />

          <div className="flex items-center justify-center gap-[8px] text-[13px] md:text-[13.5px]">
            <Link
              to="/faq#service-policy"
              className="inline-flex items-center min-h-[44px] px-2 font-cairo font-semibold text-[#FFFFFF]/90 hover:text-[#C9A13B] leading-[1.5] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B] rounded-[6px]"
            >
              سياسة الخدمة
            </Link>

            {TRACKING_CONFIG.TRACKING_ENABLED && TRACKING_CONFIG.CONSENT_REQUIRED && (
              <>
                <span aria-hidden="true" className="text-white/35">
                  ·
                </span>
                <button
                  type="button"
                  data-testid="footer-privacy-preferences-btn"
                  onClick={openConsentPreferences}
                  className="inline-flex items-center min-h-[44px] px-2 bg-transparent border-0 font-cairo font-semibold text-[#FFFFFF]/90 hover:text-[#C9A13B] leading-[1.5] whitespace-nowrap cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A13B] rounded-[6px]"
                >
                  تفضيلات الخصوصية
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
