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
      <div className="nashka-flow-page bg-[#F4F8FC]">
        {/* Compact Page Header */}
        <section className="bg-gradient-to-b from-[#FFFFFF] to-[#F7FAFE] text-[#17213B] py-3 sm:py-3.5 border-b border-[#E8EDF4]">
          <div className="w-full max-w-[960px] mx-auto px-[var(--page-outer-px)] sm:px-6 flex flex-col gap-1">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <h1 className="text-[20px] sm:text-[26px] font-bold leading-tight text-[#161A8D]">
                قدّم على تأشيرتك الآن
              </h1>

              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-[length:var(--text-caption)] font-bold text-[#004AAD] hover:text-[#161A8D] min-h-[38px] px-2 -mx-2 rounded-[var(--radius-btn)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
              >
                <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
                <span>السابق</span>
              </Link>
            </div>

            <p className="text-[13px] sm:text-sm font-normal text-[#525E73] leading-snug">
              أدخل بياناتك لبدء طلبك مع نشكا
            </p>
          </div>
        </section>

        {/* Main Wizard Section */}
        <section className="pt-3.5 pb-8 sm:pt-4 sm:pb-10 lg:pb-12 bg-[#F4F8FC]">
          <div className="w-full max-w-[960px] mx-auto px-[var(--page-outer-px)] sm:px-6 space-y-3.5 sm:space-y-4">
            {/* Compact Reassuring Pre-Submission Notice */}
            <aside
              aria-label="معلومات أساسية قبل التقديم"
              data-testid="apply-pre-notice"
              className="rounded-xl border border-[#D6AD55]/45 bg-white px-3 py-2.5 sm:px-4 sm:py-3 shadow-[0_6px_18px_-14px_rgba(22,26,141,0.12)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 md:gap-4 md:divide-x md:divide-x-reverse md:divide-[#E8EDF4]">
                <div className="flex items-start gap-2 sm:gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#FCF9F0] border border-[#D6AD55]/45 flex items-center justify-center shrink-0 mt-0.5"
                  >
                    <NashkaIcon icon={Info} size="sm" tone="gold" />
                  </span>
                  <ul className="flex-1 min-w-0 space-y-1 text-[12px] min-[375px]:text-[12.5px] sm:text-[13px] text-[#525E73] leading-snug">
                    <li className="text-[#17213B] font-medium">
                      لبدء الإجراءات، أرفق{' '}
                      <strong className="text-[#171C91] font-bold">
                        صورة جواز السفر وصورة شخصية حديثة
                      </strong>
                      .
                    </li>
                    {showBankStatement && (
                      <li>
                        <strong className="text-[#17213B]">كشف الحساب البنكي:</strong> يُستكمل لاحقاً أثناء
                        موعد البصمة في مركز تساهيل فقط (بحد أدنى{' '}
                        <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-semibold text-[#17213B]">
                          50,000
                        </span>{' '}
                        جنيه مصري) ولا يعوق بدء طلبك الآن
                      </li>
                    )}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[#E8EDF4] md:pt-0 md:border-t-0 md:pr-4 flex items-center sm:items-start gap-2 sm:gap-2.5">
                  <span
                    aria-hidden="true"
                    className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#EEF5FE] border border-[#C5E5FF] flex items-center justify-center shrink-0 sm:mt-0.5"
                  >
                    <Fingerprint className="w-4 h-4 text-[#161A8D]" strokeWidth={1.9} />
                  </span>
                  <p className="flex-1 min-w-0 text-[11.5px] min-[360px]:text-[12.5px] sm:text-[13px] text-[#17213B] leading-snug">
                    <span className="sm:hidden font-semibold text-[#161A8D]">
                      الحضور الشخصي مطلوب لتسجيل البصمة
                    </span>
                    <span className="hidden sm:inline">
                      <strong className="font-heading font-extrabold text-[#161A8D]">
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
