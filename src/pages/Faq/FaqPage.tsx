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
      <section className="bg-[#FFFFFF] text-[#161616] py-4 sm:py-8 border-b border-[#DFE5EC]">
        <div className="w-full max-w-[1040px] mx-auto px-[16px] md:px-[24px]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <h1 className="m-0 font-cairo text-[21px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight text-[#2E2F7F]">
              الأسئلة الشائعة عن التأشيرة السياحية السعودية
            </h1>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-cairo text-[13.5px] font-bold text-[#2E2F7F] hover:text-[#947221] min-h-[44px] px-2.5 -mx-2.5 rounded-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
            >
              <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
              <span>العودة إلى الصفحة الرئيسية</span>
            </Link>
          </div>
          <p className="mt-1.5 sm:mt-2 font-cairo text-[13.5px] sm:text-[15.5px] font-medium text-[#4B5565] leading-relaxed md:max-w-2xl">
            ابحث أو صفِّ حسب الموضوع للوصول السريع إلى كل ما يخص المستندات، التكلفة المعتمدة،
            ومواعيد البصمة لدى مركز تساهيل
          </p>
        </div>
      </section>

      <section className="py-5 sm:py-10 lg:py-12 bg-[#F7F8FB]">
        <div className="w-full max-w-[1040px] mx-auto px-[16px] md:px-[24px] space-y-5 md:space-y-8">
          <FaqAccordion items={FAQ_ITEMS} enableFiltering columns={1} />

          <div
            id="service-policy"
            className="scroll-mt-[calc(var(--header-h)+16px)] rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-7 space-y-3 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)]"
          >
            <h2 className="m-0 font-cairo text-[18px] sm:text-[20px] font-bold text-[#2E2F7F]">
              ضوابط وسياسة الخدمة والخصوصية
            </h2>
            <ul className="space-y-2 font-cairo text-[14px] sm:text-[15px] text-[#4B5565] leading-[1.7] list-disc pr-5">
              <li>تُستخدم بيانات ومستندات المتقدم حصريًا لتجهيز طلب التأشيرة وحجز موعد البصمة.</li>
              <li>تخضع الموافقة النهائية على إصدار التأشيرة للجهات المختصة بالمملكة العربية السعودية.</li>
              <li>
                تخضع الرسوم وسياسة الاسترداد لطبيعة الخدمات المنفذة والرسوم المدفوعة للجهات ومقدمي
                الخدمات، ويتم توضيح الشروط قبل بدء الإجراءات.
              </li>
            </ul>
          </div>

          <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)]">
            <div>
              <h2 className="m-0 font-cairo text-[18px] sm:text-[20px] font-bold text-[#2E2F7F]">
                جاهز لبدء طلب التأشيرة السياحية الآن؟
              </h2>
              <p className="mt-1.5 font-cairo text-[14px] text-[#4B5565]">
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
                leadingIconClassName="text-[#C9A13B]"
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
