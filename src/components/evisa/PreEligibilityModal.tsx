import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, ShieldAlert, Sparkles, X } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import {
  AgeBracket,
  buildPreEligibilityWhatsappMessage,
  EligibilityTrackId,
  evaluatePreEligibility,
  NationalityGroup,
  ResidencyStatus,
  SupportingPermitStatus,
} from '../../utils/eligibility';
import { NashkaIcon } from '../ui/NashkaIcon';

interface PreEligibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendedTrack?: (trackId: EligibilityTrackId) => void;
}

export function PreEligibilityModal({
  isOpen,
  onClose,
  onApplyRecommendedTrack,
}: PreEligibilityModalProps) {
  const [nationalityGroup, setNationalityGroup] = useState<NationalityGroup>('egyptian');
  const [ageBracket, setAgeBracket] = useState<AgeBracket>('adult_18_plus');
  const [residencyStatus, setResidencyStatus] = useState<ResidencyStatus>('egypt');
  const [supportingPermit, setSupportingPermit] =
    useState<SupportingPermitStatus>('valid_used_us_uk_schengen');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const needsSupportingVisaQuestion =
    nationalityGroup !== 'eligible_foreign' &&
    residencyStatus !== 'gcc' &&
    residencyStatus !== 'us_uk_eu_permanent';

  const result = evaluatePreEligibility({
    nationalityGroup,
    ageBracket,
    residencyStatus,
    supportingPermit,
  });

  const whatsappHref = CONTACT_CONFIG.getWhatsappHref(
    buildPreEligibilityWhatsappMessage(
      { nationalityGroup, ageBracket, residencyStatus, supportingPermit },
      result
    )
  );

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pre-eligibility-modal-title"
      dir="rtl"
    >
      <div
        className="fixed inset-0 bg-[#070B3A]/65 backdrop-blur-[3px] nashka-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[24px] bg-white border border-[#D8E6F8] shadow-[0_24px_56px_-18px_rgba(7,11,58,0.42)]">
        <span
          aria-hidden="true"
          className="pointer-events-none block h-[3px] w-full bg-gradient-to-l from-[#2E2F7F] via-[#C9A13B] to-[#2E2F7F]"
        />

        {/* Modal Header */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-[#E8EDF4] flex items-start justify-between gap-3">
          <div>
            <p className="font-heading text-xs font-bold text-[#876216] mb-1">
              فحص الأهلية المبدئي للتأشيرة الإلكترونية
            </p>
            <h2
              id="pre-eligibility-modal-title"
              className="font-heading text-lg sm:text-xl font-extrabold text-[#2E2F7F] leading-snug"
            >
              ابدأ مراجعة أهليتك خلال خطوات واضحة
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة مراجعة الأهلية"
            className="w-10 h-10 rounded-xl border border-[#E8EDF4] bg-[#F4F8FC] text-[#17213B] hover:border-[#C9A13B] flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
          >
            <NashkaIcon icon={X} size="sm" tone="black" />
          </button>
        </div>

        {/* Interactive Form */}
        <div className="p-4 sm:p-7 space-y-5">
          {/* 1. Nationality */}
          <fieldset className="space-y-2">
            <legend className="font-heading text-sm font-bold text-[#17213B]">
              1. الجنسية في جواز السفر
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { value: 'egyptian', label: 'مصري / مصرية' },
                { value: 'arab_other', label: 'جنسية عربية أخرى' },
                { value: 'eligible_foreign', label: 'جنسية مؤهلة مباشرة' },
              ].map((opt) => {
                const active = nationalityGroup === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setNationalityGroup(opt.value as NationalityGroup)}
                    className={[
                      'min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-[13.5px] font-bold text-center transition-colors cursor-pointer',
                      active
                        ? 'bg-[#2E2F7F] text-white border-[#2E2F7F]'
                        : 'bg-[#F4F8FC] text-[#17213B] border-[#DCE8F8] hover:border-[#C9A13B]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Age Bracket */}
          <fieldset className="space-y-2">
            <legend className="font-heading text-sm font-bold text-[#17213B]">
              2. الفئة العمرية للمتقدم
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { value: 'adult_18_plus', label: '18 سنة فأكثر' },
                { value: 'minor_with_guardian', label: 'أقل من 18 سنة مع ولي أمر' },
                { value: 'minor_alone', label: 'أقل من 18 سنة بمفرده' },
              ].map((opt) => {
                const active = ageBracket === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setAgeBracket(opt.value as AgeBracket)}
                    className={[
                      'min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-[13.5px] font-bold text-center transition-colors cursor-pointer',
                      active
                        ? 'bg-[#2E2F7F] text-white border-[#2E2F7F]'
                        : 'bg-[#F4F8FC] text-[#17213B] border-[#DCE8F8] hover:border-[#C9A13B]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Country of Residency */}
          <fieldset className="space-y-2">
            <legend className="font-heading text-sm font-bold text-[#17213B]">
              3. دولة الإقامة الحالية
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { value: 'egypt', label: 'مقيم في مصر' },
                { value: 'gcc', label: 'إقامة خليجية سارية (3+ أشهر)' },
                { value: 'us_uk_eu_permanent', label: 'إقامة دائمة (أمريكا / بريطانيا / أوروبا)' },
                { value: 'other_country', label: 'إقامة في دولة أخرى' },
              ].map((opt) => {
                const active = residencyStatus === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setResidencyStatus(opt.value as ResidencyStatus)}
                    className={[
                      'min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-[13.5px] font-bold text-right transition-colors cursor-pointer',
                      active
                        ? 'bg-[#2E2F7F] text-white border-[#2E2F7F]'
                        : 'bg-[#F4F8FC] text-[#17213B] border-[#DCE8F8] hover:border-[#C9A13B]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 4. Conditional Supporting Visa Check */}
          {needsSupportingVisaQuestion && (
            <fieldset className="space-y-2 pt-1 border-t border-[#E8EDF4]">
              <legend className="font-heading text-sm font-bold text-[#17213B]">
                4. هل تمتلك تأشيرة سارية ومستخدمة مسبقًا لأمريكا أو بريطانيا أو شنغن؟
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    value: 'valid_used_us_uk_schengen',
                    label: 'نعم، سارية ومستخدمة بختم دخول',
                  },
                  {
                    value: 'unused_or_none',
                    label: 'لا تتوفر أو لم تُستخدم بعد',
                  },
                ].map((opt) => {
                  const active = supportingPermit === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSupportingPermit(opt.value as SupportingPermitStatus)}
                      className={[
                        'min-h-[44px] px-3.5 py-2 rounded-xl border text-xs sm:text-[13.5px] font-bold text-right transition-colors cursor-pointer',
                        active
                          ? 'bg-[#2E2F7F] text-white border-[#2E2F7F]'
                          : 'bg-[#F4F8FC] text-[#17213B] border-[#DCE8F8] hover:border-[#C9A13B]',
                      ].join(' ')}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}

          {/* Live Result Summary */}
          <div
            data-testid="pre-eligibility-result"
            className={[
              'rounded-2xl border p-4 sm:p-5 space-y-2.5',
              result.isPotentiallyEligible
                ? 'bg-[#FCF9F0]/90 border-[#C9A13B]'
                : 'bg-[#F4F8FC] border-[#D8E6F8]',
            ].join(' ')}
          >
            <div className="flex items-start gap-2.5">
              <span
                className={[
                  'w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5',
                  result.isPotentiallyEligible
                    ? 'bg-[#2E2F7F] text-[#F2C96B]'
                    : 'bg-white border border-[#D8E6F8] text-[#876216]',
                ].join(' ')}
                aria-hidden="true"
              >
                {result.isPotentiallyEligible ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <ShieldAlert className="w-4 h-4" />
                )}
              </span>
              <div className="space-y-1">
                <h3 className="font-heading text-sm sm:text-base font-extrabold text-[#2E2F7F]">
                  {result.statusTitle}
                </h3>
                <p className="font-body text-[13px] sm:text-sm text-[#475569] leading-[1.65]">
                  {result.summaryText}
                </p>
                <p className="font-body text-xs sm:text-[13px] font-bold text-[#876216] pt-1">
                  المستند الداعم الأساسي: {result.requiredSupportingDoc}
                </p>
              </div>
            </div>
          </div>

          {/* Modal CTA Footer */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[#E8EDF4]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] py-2.5 px-5 rounded-full bg-[#C9A13B] hover:bg-[#D5AD47] text-[#070B3A] font-heading text-[13.5px] sm:text-sm font-extrabold text-center leading-snug shadow-[0_10px_24px_-10px_rgba(201,161,59,0.55)] transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{result.nextActionLabel}</span>
            </a>

            {result.recommendedTrackId && onApplyRecommendedTrack && (
              <button
                type="button"
                onClick={() => {
                  onApplyRecommendedTrack(result.recommendedTrackId!);
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] py-2.5 px-4 rounded-full border border-[#DCE8F8] bg-white hover:bg-[#F4F8FC] text-[#2E2F7F] font-heading text-xs sm:text-[13.5px] font-bold text-center leading-snug cursor-pointer transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-[#C9A13B] shrink-0" aria-hidden="true" />
                <span>عرض شروط المسار بالصفحة</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
