import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Info } from 'lucide-react';
import {
  getChecklistSummary,
  PreparationItemId,
  togglePreparationItem,
} from '../../utils/checklist';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import {
  BankStatementIcon,
  PassportDocumentIcon,
  PersonalPhotoIcon,
} from '../../components/ui/DocumentIcons';
import { trackCtaClick } from '../../tracking/trackingManager';

const START_STAGE_DOCUMENTS: readonly {
  id: PreparationItemId;
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
}[] = [
  {
    id: 'doc-passport',
    title: 'جواز السفر',
    description: 'ساري لمدة 6 أشهر على الأقل.',
    Icon: PassportDocumentIcon,
  },
  {
    id: 'doc-photo',
    title: 'صورة شخصية',
    description: 'حديثة وواضحة بمقاس 4×6 سم.',
    Icon: PersonalPhotoIcon,
  },
] as const;

export function RequiredDocumentsSection() {
  const [checkedIds, setCheckedIds] = useState<PreparationItemId[]>([]);
  const summary = getChecklistSummary(checkedIds);

  const handleToggleItem = (id: PreparationItemId) => {
    setCheckedIds((prev) => togglePreparationItem(prev, id));
  };

  return (
    <section
      id="documents"
      dir="rtl"
      aria-labelledby="documents-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#FFFFFF] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="documents-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            المستندات المطلوبة
          </h2>
        </NashkaReveal>

        {/* Balanced Two-Stage Grid: Stage 1 (Start) + Stage 2 (Biometric) */}
        <NashkaReveal
          delay={0.04}
          className="grid grid-cols-1 lg:grid-cols-12 gap-[12px] sm:gap-[16px] lg:gap-[24px] items-stretch"
        >
          {/* Stage 1: Upon Application Start */}
          <div className="lg:col-span-7 rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-[14px] sm:p-[16px] md:p-[24px] lg:p-[32px] shadow-[0_2px_10px_-6px_rgba(46,47,127,0.05)] flex flex-col">
            {/* Stage Title + Integrated Readiness Counter */}
            <div className="flex items-center justify-between gap-[12px] mb-[12px]">
              <h3 className="m-0 font-cairo font-bold text-[#2E2F7F] leading-[1.3] text-[18px] md:text-[20px] lg:text-[22px]">
                عند بدء التقديم
              </h3>

              <span
                data-testid="docs-readiness-count"
                className="font-cairo font-bold text-[#2E2F7F] leading-[1.3] text-[14px] md:text-[15px] tabular-nums shrink-0"
              >
                {summary.completedCount} / {summary.totalRequiredCount} جاهزة
              </span>
            </div>

            {/* Thin Progress Bar */}
            <div
              role="progressbar"
              aria-valuenow={summary.progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="نسبة جاهزية مستندات بدء التقديم"
              className="w-full h-[4px] rounded-full bg-[#DFE5EC] overflow-hidden mb-[16px]"
            >
              <div
                className={[
                  'h-full rounded-full transition-[width,background-color] duration-300',
                  summary.isReadyToApply ? 'bg-[#C9A13B]' : 'bg-[#2E2F7F]',
                ].join(' ')}
                style={{ width: `${summary.progressPercent}%` }}
              />
            </div>

            {/* Interactive Document Rows */}
            <div className="flex-1 flex flex-col divide-y divide-[#DFE5EC]">
              {START_STAGE_DOCUMENTS.map(({ id, title, description, Icon }) => {
                const isChecked = checkedIds.includes(id);

                return (
                  <button
                    key={id}
                    type="button"
                    role="checkbox"
                    aria-checked={isChecked}
                    onClick={() => handleToggleItem(id)}
                    className="[container-type:inline-size] group w-full flex items-center justify-between gap-[12px] md:gap-[16px] py-[16px] px-[8px] -mx-[8px] rounded-[12px] hover:bg-[#F7F8FB] text-right bg-transparent border-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
                  >
                    {/* Right: Document Icon Tile */}
                    <span
                      aria-hidden="true"
                      className={[
                        'inline-flex items-center justify-center w-[44px] h-[44px] md:w-[48px] md:h-[48px] rounded-[12px] border transition-colors duration-150 shrink-0',
                        isChecked
                          ? 'bg-[#2E2F7F] border-[#2E2F7F] text-[#C9A13B]'
                          : 'bg-[#F7F8FB] border-[#DFE5EC] text-[#2E2F7F] group-hover:border-[#E8D6A4]',
                      ].join(' ')}
                    >
                      <Icon className="w-[22px] h-[22px] md:w-[24px] md:h-[24px]" strokeWidth={1.9} />
                    </span>

                    {/* Center: Document Title & Concise Description */}
                    <div className="flex-1 min-w-0">
                      <span className="block font-cairo font-bold leading-[1.3] text-[#161616] text-[17px] md:text-[20px] lg:text-[22px]">
                        {title}
                      </span>
                      <span className="block mt-[4px] font-cairo font-medium leading-[1.55] text-[#374151] text-[13.5px] md:text-[15px] lg:text-[15.5px]">
                        {description}
                      </span>
                    </div>

                    {/* Left: Checkbox */}
                    <span
                      aria-hidden="true"
                      className={[
                        'w-[24px] h-[24px] rounded-[8px] border flex items-center justify-center shrink-0 transition-colors duration-150',
                        isChecked
                          ? 'bg-[#2E2F7F] border-[#2E2F7F] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] border-[#CBD5E1] group-hover:border-[#C9A13B] text-transparent',
                      ].join(' ')}
                    >
                      <Check className="w-[16px] h-[16px]" strokeWidth={2.5} />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Subtle Ready-to-Apply Action Trigger When Both Documents Are Checked */}
            {summary.isReadyToApply && (
              <div className="mt-[12px] pt-[12px] border-t border-[#DFE5EC] flex justify-end">
                <Link
                  to="/apply"
                  onClick={() =>
                    trackCtaClick({
                      button_name: 'docs_checklist_ready_apply',
                      button_location: 'documents_checklist_bar',
                      section_name: 'documents',
                      event_source: 'documents_checklist',
                      target_path: '/apply',
                    })
                  }
                  className="group inline-flex items-center min-h-[44px] px-3 rounded-[10px] hover:bg-[#FBF7EC] gap-[8px] font-cairo text-[14px] md:text-[15px] font-bold text-[#2E2F7F] hover:text-[#947221] transition-colors whitespace-nowrap"
                >
                  <span>ابدأ طلب التأشيرة</span>
                  <ArrowLeft
                    className="w-[16px] h-[16px] transition-transform duration-150 group-hover:-translate-x-0.5"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* Stage 2: Upon Biometric Appointment — Balanced Inner Tile, Zero Empty Void */}
          <article className="[container-type:inline-size] lg:col-span-5 rounded-[16px] bg-[#FBF7EC]/65 border border-[#E8D6A4] p-[14px] sm:p-[16px] md:p-[24px] lg:p-[32px] shadow-[0_2px_10px_-6px_rgba(46,47,127,0.04)] flex flex-col">
            {/* Aligned Top Header Datum */}
            <h3 className="m-0 mb-[12px] font-cairo font-bold text-[#2E2F7F] leading-[1.3] text-[18px] md:text-[20px] lg:text-[22px]">
              عند إجراء البصمة
            </h3>

            {/* Matching Gold Accent Datum Bar */}
            <div
              aria-hidden="true"
              className="w-full h-[4px] rounded-full bg-[#E8D6A4] mb-[16px]"
            />

            {/* Centered Elevated Document Tile Eliminating Interior Void */}
            <div className="flex-1 flex items-center">
              <div className="w-full rounded-[12px] bg-[#FFFFFF] border border-[#E8D6A4] p-[14px] sm:p-[16px] md:p-[24px] flex items-center gap-[12px] sm:gap-[16px]">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-[48px] h-[48px] rounded-[12px] bg-[#FBF7EC] border border-[#E8D6A4] text-[#947221] shrink-0"
                >
                  <BankStatementIcon
                    className="w-[24px] h-[24px]"
                    strokeWidth={1.9}
                  />
                </span>

                <div className="flex-1 min-w-0">
                  <h4 className="m-0 font-cairo font-bold leading-[1.3] text-[#161616] text-[17px] md:text-[20px] lg:text-[22px]">
                    كشف حساب بنكي
                  </h4>
                  <p className="m-0 mt-[4px] font-cairo font-medium leading-[1.55] text-[#374151] text-[13.5px] md:text-[15px] lg:text-[15.5px]">
                    آخر 3 أشهر.
                  </p>
                </div>
              </div>
            </div>

            {/* Concise Embedded Biometric Timing Notice */}
            <div className="mt-[16px] pt-[16px] border-t border-[#E8D6A4] flex items-center gap-[8px]">
              <Info
                aria-hidden="true"
                className="w-[18px] h-[18px] text-[#947221] shrink-0"
                strokeWidth={2}
              />
              <p className="m-0 font-cairo font-semibold leading-[1.5] text-[#2E2F7F] text-[14px] md:text-[15px]">
                غير مطلوب عند بدء التقديم.
              </p>
            </div>
          </article>
        </NashkaReveal>

        {/* Concise Closing Disclaimer */}
        <NashkaReveal delay={0.06} className="mt-[24px] text-center">
          <p className="m-0 font-cairo font-medium leading-[1.5] text-[#4B5565] text-[13.5px] md:text-[14.5px]">
            قائمة التحضير لا تغني عن مراجعة المستندات
          </p>
        </NashkaReveal>
      </div>
    </section>
  );
}
