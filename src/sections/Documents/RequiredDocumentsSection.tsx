import React, { useState } from 'react';
import { ArrowLeft, CheckSquare, Square } from 'lucide-react';
import {
  DOCUMENTS_EXPLANATORY_NOTE,
  REQUIRED_DOCUMENTS_CARDS,
} from '../../constants/content';
import {
  getChecklistSummary,
  PreparationItemId,
  togglePreparationItem,
} from '../../utils/checklist';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { NashkaNoticeCard } from '../../components/ui/NashkaNoticeCard';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { NashkaIconBadge } from '../../components/ui/NashkaIconBadge';
import { DocumentNoteGlyph } from '../../components/ui/NashkaCardIcons';
import {
  BankStatementIcon,
  PassportDocumentIcon,
  PersonalPhotoIcon,
} from '../../components/ui/DocumentIcons';
import { trackCtaClick } from '../../tracking/trackingManager';

const DOC_ICONS = {
  passport: PassportDocumentIcon,
  photo: PersonalPhotoIcon,
  bank: BankStatementIcon,
} as const;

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
      className="nashka-section bg-white border-b border-[#E6ECF4]"
    >
      <div className="nashka-shell-container">
        <NashkaReveal>
          <SectionHeader
            kicker="متطلبات قبل الطلب"
            title="جهّز مستنداتك للتقديم"
            description="تعرّف على المستندات المطلوبة ومواعيد تقديمها"
            align="center"
          />
        </NashkaReveal>

        {/* Interactive Readiness Bar (Organisational Aid for User Preparation) */}
        <NashkaReveal delay={0.03} className="mb-3.5 sm:mb-5">
          <div className="bg-[#F4F8FC] rounded-2xl border border-[#E6ECF4] px-3 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="space-y-2 flex-1">
              <div className="flex items-center justify-between gap-2 text-[13.5px] sm:text-[15px] font-bold text-[#17213B]">
                <span className="font-heading">قائمة التحضير الشخصي</span>
                <span
                  data-testid="docs-readiness-count"
                  className="font-heading text-[14px] sm:text-[16px] font-extrabold text-[#161A8D] tabular-nums shrink-0 bg-white border border-[#D8E6F8] px-3 py-0.5 rounded-lg"
                >
                  {summary.completedCount} / {summary.totalRequiredCount} جاهزة
                </span>
              </div>
              <div
                aria-hidden="true"
                className="w-full h-2 rounded-full bg-[#E8EDF4] overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-l from-[#161A8D] to-[#D6AD55] transition-[width] duration-300"
                  style={{ width: `${summary.progressPercent}%` }}
                />
              </div>
            </div>

            {summary.isReadyToApply && (
              <Button
                to="/apply"
                variant="primary"
                size="sm"
                trailingIcon={ArrowLeft}
                onClick={() =>
                  trackCtaClick({
                    button_name: 'docs_checklist_ready_apply',
                    button_location: 'documents_checklist_bar',
                    section_name: 'documents',
                    event_source: 'documents_checklist',
                    target_path: '/apply',
                  })
                }
              >
                <span>مستنداتك جاهزة — ابدأ الآن</span>
              </Button>
            )}
          </div>
        </NashkaReveal>

        {/* 3 Document Cards: 3-column single row on Tablet (md+) & Desktop; compact vertical stack on Mobile */}
        <NashkaReveal
          delay={0.05}
          className="grid grid-cols-1 md:grid-cols-3 auto-rows-fr gap-2.5 sm:gap-4 lg:gap-6 items-stretch"
        >
          {REQUIRED_DOCUMENTS_CARDS.map((doc, idx) => {
            const IconComponent = DOC_ICONS[doc.iconKey];
            const cardIndex = String(idx + 1).padStart(2, '0');
            const isCheckable = !doc.isBiometricOnly;
            const isChecked = isCheckable && checkedIds.includes(doc.id as PreparationItemId);

            return (
              <article
                key={doc.id}
                className={[
                  'group relative h-full rounded-[18px] sm:rounded-[22px] border p-3.5 sm:p-5 lg:p-6 flex flex-col items-start justify-start text-right overflow-hidden transition-[background-color,border-color,box-shadow] duration-200',
                  doc.isBiometricOnly
                    ? 'bg-[#FCF9F0]/65 border-[#D6AD55]/65 shadow-[0_6px_18px_-12px_rgba(201,161,59,0.16)]'
                    : isChecked
                      ? 'bg-[#FCF9F0]/75 border-[#C9A13B] shadow-[0_8px_20px_-12px_rgba(201,161,59,0.22)]'
                      : 'bg-white hover:bg-[#FAFDFE] border-[#D8E6F8] hover:border-[#C9A13B]/75 shadow-[0_6px_18px_-12px_rgba(22,26,141,0.09)]',
                ].join(' ')}
              >
                {/* Delicate Gold Top Accent Hairline */}
                <span
                  aria-hidden="true"
                  className={[
                    'pointer-events-none absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-transparent via-[#C9A13B] to-transparent transition-opacity duration-200',
                    doc.isBiometricOnly || isChecked
                      ? 'opacity-100'
                      : 'opacity-45 group-hover:opacity-90',
                  ].join(' ')}
                />

                {/* Top Header Zone */}
                <div className="relative z-10 w-full flex items-center justify-between gap-3 md:flex-col md:items-start md:gap-4">
                  <div className="flex items-center gap-3 min-w-0 md:w-full md:justify-between">
                    <div className="shrink-0">
                      <NashkaIconBadge icon={IconComponent} size="compact" />
                    </div>

                    <h3 className="md:hidden font-heading text-[18px] font-extrabold text-[#161A8D] leading-[1.3] tracking-tight">
                      {doc.title}
                    </h3>

                    <span
                      className={[
                        'hidden md:inline-flex items-center justify-center min-w-[32px] h-[28px] px-2 rounded-lg border font-heading text-xs font-extrabold tabular-nums shrink-0',
                        doc.isBiometricOnly
                          ? 'bg-[#161A8D] border-[#161A8D] text-[#E3C37B]'
                          : 'bg-[#FCF9F0] border-[#C9A13B]/55 text-[#876216]',
                      ].join(' ')}
                      aria-hidden="true"
                    >
                      {cardIndex}
                    </span>
                  </div>

                  <span
                    className={[
                      'md:hidden inline-flex items-center justify-center min-w-[30px] h-[26px] px-2 rounded-lg border font-heading text-[11px] font-extrabold tabular-nums shrink-0',
                      doc.isBiometricOnly
                        ? 'bg-[#161A8D] border-[#161A8D] text-[#E3C37B]'
                        : 'bg-[#FCF9F0] border-[#C9A13B]/55 text-[#876216]',
                    ].join(' ')}
                    aria-hidden="true"
                  >
                    {cardIndex}
                  </span>

                  <h3 className="hidden md:block font-heading text-[19px] lg:text-[21px] font-extrabold text-[#161A8D] leading-[1.3] tracking-tight">
                    {doc.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="relative z-10 font-body mt-2 text-[13px] sm:text-[14.5px] lg:text-[15px] text-[#525E73] leading-[1.55] sm:leading-[1.6] tabular-nums">
                  {doc.description}
                </p>

                {/* Bottom Timing & Readiness Action / Biometric Stage Distinction Pinned Uniformly */}
                <div className="relative z-10 w-full mt-auto pt-3 sm:pt-4 space-y-2 sm:space-y-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-[2px] rounded-full bg-[#C9A13B]" aria-hidden="true" />
                    <p
                      className={[
                        'font-heading text-xs sm:text-[13px] font-bold',
                        doc.isBiometricOnly ? 'text-[#876216]' : 'text-[#161A8D]',
                      ].join(' ')}
                    >
                      {doc.timingLabel}
                    </p>
                  </div>

                  {isCheckable ? (
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => handleToggleItem(doc.id as PreparationItemId)}
                      className={[
                        'w-full min-h-[42px] px-3 py-1.5 rounded-xl border text-xs sm:text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]',
                        isChecked
                          ? 'bg-[#161A8D] text-white border-[#161A8D]'
                          : 'bg-[#F4F8FC] text-[#161A8D] border-[#DCE8F8] hover:border-[#C9A13B]',
                      ].join(' ')}
                    >
                      <NashkaIcon
                        icon={isChecked ? CheckSquare : Square}
                        size="sm"
                        tone={isChecked ? 'gold' : 'primary'}
                      />
                      <span>{isChecked ? 'تم التجهيز' : 'تحديد كجاهز'}</span>
                    </button>
                  ) : (
                    <div className="w-full min-h-[42px] px-3 py-1.5 rounded-xl border border-[#D6AD55]/55 bg-white/85 text-[#876216] text-xs sm:text-[13px] font-bold flex items-center justify-center text-center">
                      يُقدّم في مرحلة البصمة فقط
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </NashkaReveal>

        {/* Full-Width Calm Explanatory Notes Below Cards */}
        <NashkaReveal delay={0.08} className="mt-4 sm:mt-9">
          <NashkaNoticeCard icon={DocumentNoteGlyph} surface="soft" className="w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
              <div className="space-y-1">
                <h4 className="font-heading text-[13.5px] sm:text-[14.5px] font-bold text-[#17213B]">
                  تنبيه بشأن كشف الحساب
                </h4>
                <p className="text-[12.5px] sm:text-[13.5px] text-[#475569] leading-[1.65]">
                  {DOCUMENTS_EXPLANATORY_NOTE}
                </p>
              </div>
              <div className="space-y-1 md:border-r md:border-[#D8E6F8] md:pr-6">
                <h4 className="font-heading text-[13.5px] sm:text-[14.5px] font-bold text-[#17213B]">
                  ملاحظة ختامية
                </h4>
                <p className="text-[12.5px] sm:text-[13.5px] text-[#525E73] leading-[1.65]">
                  قائمة التحضير أداة تنظيمية لمساعدتك قبل بدء الطلب، ولا تغني عن مراجعة المستندات
                  الفعلية عبر نموذج التقديم
                </p>
              </div>
            </div>
          </NashkaNoticeCard>
        </NashkaReveal>
      </div>
    </section>
  );
}
