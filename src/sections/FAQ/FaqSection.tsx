import React from 'react';
import { ArrowLeft, Fingerprint, MessageCircle, Phone } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { FAQ_ITEMS } from '../../constants/content';
import { SectionHeader } from '../../components/common/SectionHeader';
import { FaqAccordion } from '../../components/faq/FaqAccordion';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import {
  trackCtaClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

export function FaqSection() {
  return (
    <section
      id="faq"
      className="nashka-section bg-white border-b border-[#E8EDF4]"
    >
      <div className="nashka-shell-container">
        <NashkaReveal>
          <div className="mb-3.5 sm:mb-5 flex justify-center">
            <div className="w-full max-w-xl rounded-xl border border-[#D8E6F8] bg-[#F4F8FC] px-3.5 sm:px-4 py-2 sm:py-2.5 flex items-center justify-center gap-2 text-center shadow-[0_2px_10px_-6px_rgba(22,26,141,0.08)]">
              <NashkaIcon icon={Fingerprint} size="sm" tone="gold" />
              <p className="font-heading text-[12.5px] sm:text-[14px] font-bold text-[#161A8D] leading-[1.45]">
                يتطلب الحضور الشخصي لتسجيل البصمة
              </p>
            </div>
          </div>

          <SectionHeader
            kicker="إجابات سريعة ومباشرة"
            title="الأسئلة الشائعة"
            description="أبرز الاستفسارات حول التأشيرة والتقديم"
            align="center"
          />
        </NashkaReveal>

        <NashkaReveal delay={0.05}>
          <FaqAccordion items={FAQ_ITEMS} columns={2} enableFiltering={false} />
        </NashkaReveal>

        {/* Bottom Support Prompt & Interactive FAQ Page Link */}
        <div className="mt-6 sm:mt-10 pt-1 sm:pt-2 text-center">
          <p className="font-heading text-[length:var(--text-body)] font-bold leading-[1.55] text-[#17213B] mb-3 sm:mb-4">
            هل لديك استفسار إضافي؟ تواصل معنا مباشرة
          </p>
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center justify-center gap-2.5 sm:gap-3">
            <Button
              href={CONTACT_CONFIG.getWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  button_name: 'faq_whatsapp_contact',
                  button_location: 'faq_support_bar',
                  section_name: 'faq',
                  event_source: 'faq_section',
                })
              }
              variant="whatsapp"
              size="md"
              leadingIcon={MessageCircle}
              leadingIconClassName="text-[#D6AD55]"
              className="px-3 sm:px-5 text-[13px] sm:text-[length:var(--text-btn)]"
            >
              <span>واتساب مباشر</span>
            </Button>

            <Button
              href={CONTACT_CONFIG.getPhoneHref()}
              onClick={() =>
                trackPhoneClick({
                  button_name: 'faq_phone_request',
                  button_location: 'faq_support_bar',
                  section_name: 'faq',
                  event_source: 'faq_section',
                })
              }
              variant="outline"
              size="md"
              leadingIcon={Phone}
              className="px-3 sm:px-5 text-[13px] sm:text-[length:var(--text-btn)]"
            >
              <span>طلب اتصال مستشار</span>
            </Button>

            <Button
              to="/faq"
              variant="outline"
              size="md"
              trailingIcon={ArrowLeft}
              className="min-[360px]:col-span-2 sm:w-auto"
              onClick={() =>
                trackCtaClick({
                  button_name: 'faq_view_all',
                  button_location: 'faq_support_bar',
                  section_name: 'faq',
                  event_source: 'faq_section',
                  target_path: '/faq',
                })
              }
            >
              <span>البحث في جميع الأسئلة الشائعة</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
