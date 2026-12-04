import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Fingerprint, Info } from 'lucide-react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { APPLICATION_FORM_CONFIG } from '../../constants/brand';
import { BIOMETRIC_REQUIREMENT_CALLOUT } from '../../constants/content';
import { VisaApplicationForm } from '../../forms/VisaApplicationForm';
import { usePageMeta } from '../../hooks/usePageMeta';

export function ApplyPage() {
  usePageMeta({
    title: 'قدّم على التأشيرة السياحية السعودية | نشكا للسياحة',
    description:
      'قدّم طلب التأشيرة السياحية السعودية أونلاين مع شركة نشكا للسياحة عبر رفع جواز السفر والصورة الشخصية واستلام رقم مرجع فوري',
    robots: 'index, follow',
    canonicalPath: '/apply',
  });

  const showBankStatement = APPLICATION_FORM_CONFIG.showBankStatementRequirement;

  return (
    <CustomerLayout showPricingInFooter={false}>
      <div className="bg-[#F7F8FB]">
        {/* Compact Page Header */}
        <section className="bg-[#FFFFFF] text-[#161616] py-3.5 sm:py-6 border-b border-[#DFE5EC]">
          <div className="w-full max-w-[960px] mx-auto px-[16px] md:px-[24px] flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <h1 className="m-0 font-cairo text-[21px] sm:text-[28px] font-extrabold leading-tight text-[#2E2F7F]">
                قدّم على تأشيرتك الآن
              </h1>

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 font-cairo text-[13.5px] font-bold text-[#2E2F7F] hover:text-[#947221] min-h-[44px] px-2.5 -mx-2.5 rounded-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
              >
                <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
                <span>السابق</span>
              </Link>
            </div>

            <p className="m-0 font-cairo text-[13.5px] sm:text-[15px] font-medium text-[#4B5565] leading-snug">
              أدخل بياناتك لبدء طلبك مع نشكا
            </p>
          </div>
        </section>

        {/* Main Wizard Section */}
        <section className="pt-3.5 pb-10 sm:pt-6 sm:pb-14 bg-[#F7F8FB]">
          <div className="w-full max-w-[960px] mx-auto px-[16px] md:px-[24px] space-y-3.5 sm:space-y-5">
            {/* Compact Reassuring Pre-Submission Notice */}
            <aside
              aria-label="معلومات أساسية قبل التقديم"
              data-testid="apply-pre-notice"
              className="rounded-[16px] border border-[#E8D6A4] bg-[#FFFFFF] px-3.5 py-3 sm:px-5 sm:py-4 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-5 md:divide-x md:divide-x-reverse md:divide-[#DFE5EC]">
                <div className="flex items-start gap-2.5 sm:gap-3">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-[8px] bg-[#FBF7EC] border border-[#E8D6A4] flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <NashkaIcon icon={Info} size="sm" tone="gold" />
                  </span>
                  <ul className="m-0 p-0 list-none flex-1 min-w-0 space-y-1 font-cairo text-[12.5px] sm:text-[13.5px] text-[#4B5565] leading-relaxed">
                    <li className="text-[#161616] font-medium">
                      لبدء الإجراءات، أرفق{' '}
                      <strong className="text-[#2E2F7F] font-bold">
                        صورة جواز السفر وصورة شخصية حديثة
                      </strong>
                      .
                    </li>
                    {showBankStatement && (
                      <li>
                        <strong className="text-[#161616]">كشف الحساب البنكي:</strong> يُستكمل لاحقاً أثناء
                        موعد البصمة في مركز تساهيل فقط (بحد أدنى{' '}
                        <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-semibold text-[#161616]">
                          50,000
                        </span>{' '}
                        جنيه مصري) ولا يعوق بدء طلبك الآن
                      </li>
                    )}
                  </ul>
                </div>

                <div className="pt-2.5 border-t border-[#DFE5EC] md:pt-0 md:border-t-0 md:pr-5 flex items-center sm:items-start gap-2.5 sm:gap-3">
                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-[8px] bg-[#F7F8FB] border border-[#DFE5EC] flex items-center justify-center shrink-0 sm:mt-0.5"
                  >
                    <Fingerprint className="w-4 h-4 text-[#2E2F7F]" strokeWidth={1.9} />
                  </span>
                  <p className="m-0 flex-1 min-w-0 font-cairo text-[12.5px] sm:text-[13.5px] text-[#161616] leading-relaxed">
                    <span className="sm:hidden font-bold text-[#2E2F7F]">
                      الحضور الشخصي مطلوب لتسجيل البصمة
                    </span>
                    <span className="hidden sm:inline">
                      <strong className="font-bold text-[#2E2F7F]">
                        {BIOMETRIC_REQUIREMENT_CALLOUT.title}:
                      </strong>{' '}
                      {BIOMETRIC_REQUIREMENT_CALLOUT.description}
                    </span>
                  </p>
                </div>
              </div>
            </aside>

            <VisaApplicationForm />
          </div>
        </section>
      </div>
    </CustomerLayout>
  );
}
