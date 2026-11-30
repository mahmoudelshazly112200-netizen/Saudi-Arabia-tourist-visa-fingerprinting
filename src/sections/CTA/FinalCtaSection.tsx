import React from 'react';
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import {
  trackCtaClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

export function FinalCtaSection() {
  return (
    <section
      id="final-cta"
      dir="rtl"
      className="pt-[var(--section-py)] pb-8 sm:pb-16 lg:pb-20 bg-[#F4F8FC]"
    >
      <div className="nashka-shell-container">
        <NashkaReveal>
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl bg-white text-[#17213B] px-3.5 py-4 sm:px-7 sm:py-9 lg:px-12 lg:py-11 border border-[#E5CF97]/85 shadow-[0_10px_28px_-16px_rgba(22,26,141,0.09)]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-l from-transparent via-[#D6AD55]/85 to-transparent"
            />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-y-3.5 md:gap-x-8 md:gap-y-6 items-center">
              {/* 1. Heading & Description Block (Compact Unit — Right on Tablet/Desktop, First on Mobile) */}
              <div className="md:col-span-7 xl:col-span-6 md:col-start-1 md:row-start-1 md:self-center text-right">
                <p className="font-heading inline-flex items-center gap-2 text-[length:var(--text-caption)] font-bold leading-[1.4] text-[#876216]">
                  <span className="w-5 h-[1.5px] bg-[#D6AD55] rounded-full shrink-0" aria-hidden="true" />
                  <span>ابدأ رحلتك بسهولة</span>
                </p>
                <h2 className="font-heading mt-1 text-[length:var(--text-h2)] font-extrabold leading-[1.28] text-[#161A8D] md:[text-wrap:balance]">
                  جاهز لرحلتك القادمة؟
                </h2>
                <p className="font-body mt-1 text-[13px] min-[360px]:text-[13.5px] sm:text-[length:var(--text-body)] leading-[1.6] sm:leading-[1.68] font-normal text-[#475569] md:max-w-xl">
                  <span className="sm:hidden">سجّل بياناتك لنبدأ تجهيز ملفك</span>
                  <span className="hidden sm:inline">
                    سجّل بياناتك الآن عبر صفحة التقديم لنبدأ تجهيز ملفك ومتابعة طلبك حتى صدور النتيجة
                  </span>
                </p>
              </div>

              {/* 2. Action Buttons Block (Left on Tablet/Desktop centered vertically; Full-Width Primary then Secondary on Mobile) */}
              <div className="md:col-span-5 xl:col-span-6 md:col-start-8 xl:col-start-7 md:row-start-1 md:self-center flex flex-col xl:flex-row items-stretch md:items-stretch xl:items-center md:justify-end gap-2.5 sm:gap-3 xl:gap-2.5">
                <Button
                  to="/apply"
                  variant="primary"
                  size="lg"
                  fullWidth
                  className="xl:w-auto px-5 sm:px-6 xl:px-5 text-[15px] sm:text-base font-extrabold border border-[#D6AD55]/55 shadow-[0_12px_26px_-10px_rgba(22,26,141,0.42)] hover:shadow-[0_16px_30px_-10px_rgba(16,20,95,0.52)]"
                  trailingIcon={ArrowLeft}
                  trailingIconClassName="text-[#D6AD55]"
                  onClick={() =>
                    trackCtaClick({
                      button_name: 'final_cta_apply',
                      button_location: 'final_cta_actions',
                      section_name: 'final_cta',
                      event_source: 'final_cta_section',
                      target_path: '/apply',
                    })
                  }
                >
                  <span>الانتقال لنموذج التقديم</span>
                </Button>

                <Button
                  href={CONTACT_CONFIG.getWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="lg"
                  fullWidth
                  leadingIcon={MessageCircle}
                  leadingIconClassName="text-[#D6AD55]"
                  className="xl:w-auto xl:px-4 bg-white border-[#DDE7F3] text-[#161A8D] hover:border-[#161A8D]/40 shadow-none"
                  onClick={() =>
                    trackWhatsAppClick({
                      button_name: 'final_cta_whatsapp',
                      button_location: 'final_cta_actions',
                      section_name: 'final_cta',
                      event_source: 'final_cta_section',
                    })
                  }
                >
                  <span>تواصل عبر واتساب</span>
                </Button>
              </div>

              {/* 3. Approved Contact Numbers (2-Col App Strip on Mobile, Clean Row Below Split on Tablet/Desktop) */}
              <div className="md:col-span-12 md:row-start-2 pt-3 md:pt-5 border-t border-[#E8EDF4] grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-start gap-2 sm:gap-x-8 sm:gap-y-2.5 text-[11.5px] min-[375px]:text-[12px] sm:text-[length:var(--text-caption)] text-[#525E73]">
                <a
                  href={CONTACT_CONFIG.getPhoneHref()}
                  onClick={() =>
                    trackPhoneClick({
                      button_name: 'final_cta_phone_number',
                      button_location: 'final_cta_contact_row',
                      section_name: 'final_cta',
                      event_source: 'final_cta_section',
                    })
                  }
                  className="flex flex-col sm:inline-flex sm:flex-row items-start sm:items-center justify-center sm:justify-start gap-0.5 sm:gap-2 bg-[#F4F8FC] border border-[#E8EDF4] hover:border-[#C5E5FF] sm:bg-transparent sm:border-0 hover:text-[#161A8D] transition-colors min-h-[44px] sm:min-h-[40px] px-2.5 py-1.5 sm:p-0 rounded-[var(--radius-btn)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <NashkaIcon icon={Phone} size="sm" tone="gold" />
                    <span>هاتف الشركة:</span>
                  </span>
                  <span className="font-en font-bold text-[#17213B] tabular-nums [unicode-bidi:isolate] pr-6 sm:pr-0" dir="ltr">
                    {CONTACT_CONFIG.companyPhoneDisplay}
                  </span>
                </a>

                <a
                  href={CONTACT_CONFIG.getWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      button_name: 'final_cta_whatsapp_number',
                      button_location: 'final_cta_contact_row',
                      section_name: 'final_cta',
                      event_source: 'final_cta_section',
                    })
                  }
                  className="flex flex-col sm:inline-flex sm:flex-row items-start sm:items-center justify-center sm:justify-start gap-0.5 sm:gap-2 bg-[#F4F8FC] border border-[#E8EDF4] hover:border-[#C5E5FF] sm:bg-transparent sm:border-0 hover:text-[#161A8D] transition-colors min-h-[44px] sm:min-h-[40px] px-2.5 py-1.5 sm:p-0 rounded-[var(--radius-btn)] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <NashkaIcon icon={MessageCircle} size="sm" tone="gold" />
                    <span>واتساب الاستفسارات:</span>
                  </span>
                  <span className="font-en font-bold text-[#17213B] tabular-nums [unicode-bidi:isolate] pr-6 sm:pr-0" dir="ltr">
                    {CONTACT_CONFIG.whatsappDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
