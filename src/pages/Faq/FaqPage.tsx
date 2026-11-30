import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { FaqAccordion } from '../../components/faq/FaqAccordion';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { CONTACT_CONFIG } from '../../constants/brand';
import { FAQ_ITEMS } from '../../constants/content';
import { usePageMeta } from '../../hooks/usePageMeta';
import {
  trackCtaClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

export function FaqPage() {
  usePageMeta({
    title: 'الأسئلة الشائعة حول التأشيرة السياحية السعودية | نشكا للسياحة',
    description:
      'إجابات تفاعلية كاملة عن تكلفة التأشيرة السياحية السعودية (7,900 جنيه)، المستندات المطلوبة، موعد البصمة، وخطوات التقديم مع نشكا للسياحة',
    robots: 'index, follow',
    canonicalPath: '/faq',
  });

  return (
    <CustomerLayout>
      <section className="bg-gradient-to-b from-[#FFFFFF] to-[#F7FAFE] text-[#17213B] py-4 sm:py-6 border-b border-[#E8EDF4]">
        <div className="w-full max-w-[1040px] mx-auto px-[var(--page-outer-px)] sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h1 className="text-[20px] sm:text-[26px] lg:text-[28px] font-extrabold leading-tight text-[#161A8D]">
              الأسئلة الشائعة عن التأشيرة السياحية السعودية
            </h1>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[length:var(--text-caption)] font-bold text-[#004AAD] hover:text-[#161A8D] min-h-[38px] px-2 -mx-2 rounded-[var(--radius-btn)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
            >
              <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
              <span>العودة إلى الصفحة الرئيسية</span>
            </Link>
          </div>
          <p className="mt-1.5 text-[13px] sm:text-[15px] font-normal text-[#525E73] leading-relaxed md:max-w-2xl">
            ابحث أو صفِّ حسب الموضوع للوصول السريع إلى كل ما يخص المستندات، التكلفة المعتمدة،
            ومواعيد البصمة لدى مركز تساهيل
          </p>
        </div>
      </section>

      <section className="py-4 sm:py-10 lg:py-12 bg-[#F3F7FC]">
        <div className="w-full max-w-[1040px] mx-auto px-[var(--page-outer-px)] sm:px-6 space-y-5 md:space-y-8">
          <FaqAccordion items={FAQ_ITEMS} enableFiltering columns={1} />

          <div className="rounded-2xl bg-white border border-[#E6ECF4] p-4 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[var(--shadow-card)]">
            <div>
              <h2 className="text-[length:var(--text-h3)] font-bold text-[#17213B]">
                جاهز لبدء طلب التأشيرة السياحية الآن؟
              </h2>
              <p className="mt-1 text-[length:var(--text-caption)] font-normal text-[#525E73]">
                سجّل بياناتك وارفع صورة جواز السفر والصورة الشخصية في دقائق، أو تواصل مع مستشارينا
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 shrink-0">
              <Button
                to="/apply"
                variant="primary"
                size="md"
                trailingIcon={ArrowLeft}
                onClick={() =>
                  trackCtaClick({
                    button_name: 'faq_page_start_application',
                    button_location: 'faq_page_bottom_cta',
                    section_name: 'faq_page',
                    event_source: 'faq_page',
                    target_path: '/apply',
                  })
                }
              >
                <span>ابدأ الطلب الآن</span>
              </Button>
              <Button
                href={CONTACT_CONFIG.getWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    button_name: 'faq_page_whatsapp',
                    button_location: 'faq_page_bottom_cta',
                    section_name: 'faq_page',
                    event_source: 'faq_page',
                  })
                }
                variant="whatsapp"
                size="md"
                leadingIcon={MessageCircle}
                leadingIconClassName="text-[#D6AD55]"
              >
                <span>تواصل واتساب</span>
              </Button>
              <Button
                href={CONTACT_CONFIG.getPhoneHref()}
                onClick={() =>
                  trackPhoneClick({
                    button_name: 'faq_page_phone',
                    button_location: 'faq_page_bottom_cta',
                    section_name: 'faq_page',
                    event_source: 'faq_page',
                  })
                }
                variant="outline"
                size="md"
                leadingIcon={Phone}
              >
                <span className="font-en tabular-nums" dir="ltr">
                  {CONTACT_CONFIG.companyPhoneDisplay}
                </span>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </CustomerLayout>
  );
}
