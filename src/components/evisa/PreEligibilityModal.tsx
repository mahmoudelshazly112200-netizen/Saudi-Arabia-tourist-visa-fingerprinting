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
        className="fixed inset-0 bg-[#1B1C54]/65 backdrop-blur-[3px] nashka-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px] bg-[#FFFFFF] border border-[#DFE5EC] shadow-[0_24px_56px_-18px_rgba(27,28,84,0.42)]">
        <span
          aria-hidden="true"
          className="pointer-events-none block h-[3px] w-full bg-[#C9A13B]"
        />

        {/* Modal Header */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-[#DFE5EC] flex items-start justify-between gap-3">
          <div>
            <p className="m-0 font-cairo text-xs font-bold text-[#947221] mb-1">
              فحص الأهلية المبدئي للتأشيرة الإلكترونية
            </p>
            <h2
              id="pre-eligibility-modal-title"
              className="m-0 font-cairo text-lg sm:text-xl font-extrabold text-[#2E2F7F] leading-snug"
            >
              ابدأ مراجعة أهليتك خلال خطوات واضحة
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة مراجعة الأهلية"
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[10px] border border-[#DFE5EC] bg-[#F7F8FB] text-[#161616] hover:border-[#C9A13B] flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
          >
            <NashkaIcon icon={X} size="sm" tone="black" />
          </button>
        </div>

        {/* Interactive Form */}
        <div className="p-3.5 sm:p-7 space-y-4 sm:space-y-5">
          {/* 1. Nationality */}
          <fieldset className="space-y-2 border-0 p-0 m-0">
            <legend className="font-cairo text-sm font-bold text-[#161616]">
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
                      'min-h-[44px] px-3.5 py-2 rounded-[10px] border font-cairo text-xs sm:text-[13.5px] font-bold text-center transition-colors cursor-pointer',
                      active
                        ? 'bg-[#2E2F7F] text-[#FFFFFF] border-[#2E2F7F]'
                        : 'bg-[#F7F8FB] text-[#161616] border-[#DFE5EC] hover:border-[#C9A13B]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Age Bracket */}
          <fieldset className="space-y-2 border-0 p-0 m-0">
            <legend className="font-cairo text-sm font-bold text-[#161616]">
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
                      'min-h-[44px] px-3.5 py-2 rounded-[10px] border font-cairo text-xs sm:text-[13.5px] font-bold text-center transition-colors cursor-pointer',
                      active
                        ? 'bg-[#2E2F7F] text-[#FFFFFF] border-[#2E2F7F]'
                        : 'bg-[#F7F8FB] text-[#161616] border-[#DFE5EC] hover:border-[#C9A13B]',
                    ].join(' ')}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Country of Residency */}
          <fieldset className="space-y-2 border-0 p-0 m-0">
            <legend className="font-cairo text-sm font-bold text-[#161616]">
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
                      'min-h-[44px] px-3.5 py-2 rounded-[10px] border font-cairo text-xs sm:text-[13.5px] font-bold text-right transition-colors cursor-pointer',
                      active
                        ? 'bg-[#2E2F7F] text-[#FFFFFF] border-[#2E2F7F]'
                        : 'bg-[#F7F8FB] text-[#161616] border-[#DFE5EC] hover:border-[#C9A13B]',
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
            <fieldset className="space-y-2 pt-3 border-t border-[#DFE5EC] border-x-0 border-b-0 p-0 m-0">
              <legend className="font-cairo text-sm font-bold text-[#161616]">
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
                        'min-h-[44px] px-3.5 py-2 rounded-[10px] border font-cairo text-xs sm:text-[13.5px] font-bold text-right transition-colors cursor-pointer',
                        active
                          ? 'bg-[#2E2F7F] text-[#FFFFFF] border-[#2E2F7F]'
                          : 'bg-[#F7F8FB] text-[#161616] border-[#DFE5EC] hover:border-[#C9A13B]',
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
              'rounded-[14px] border p-4 sm:p-5 space-y-2.5',
              result.isPotentiallyEligible
                ? 'bg-[#FBF7EC] border-[#E8D6A4]'
                : 'bg-[#F7F8FB] border-[#DFE5EC]',
            ].join(' ')}
          >
            <div className="flex items-start gap-2.5">
              <span
                className={[
                  'w-8 h-8 rounded-[8px] flex items-center justify-center shrink-0 mt-0.5',
                  result.isPotentiallyEligible
                    ? 'bg-[#2E2F7F] text-[#C9A13B]'
                    : 'bg-[#FFFFFF] border border-[#DFE5EC] text-[#947221]',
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
                <h3 className="m-0 font-cairo text-sm sm:text-base font-extrabold text-[#2E2F7F]">
                  {result.statusTitle}
                </h3>
                <p className="m-0 font-cairo text-[13px] sm:text-sm text-[#4B5565] leading-[1.65]">
                  {result.summaryText}
                </p>
                <p className="m-0 font-cairo text-xs sm:text-[13px] font-bold text-[#947221] pt-1">
                  المستند الداعم الأساسي: {result.requiredSupportingDoc}
                </p>
              </div>
            </div>
          </div>

          {/* Modal CTA Footer */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-[#DFE5EC]">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] py-2.5 px-5 rounded-[10px] bg-[#C9A13B] hover:bg-[#B8902E] text-[#1B1C54] font-cairo text-[14px] font-extrabold text-center leading-snug transition-colors"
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
                className="inline-flex items-center justify-center gap-1.5 min-h-[46px] py-2.5 px-4 rounded-[10px] border border-[#DFE5EC] bg-[#FFFFFF] hover:bg-[#F7F8FB] hover:border-[#C9A13B] text-[#2E2F7F] font-cairo text-[13.5px] font-bold text-center leading-snug cursor-pointer transition-colors sm:whitespace-nowrap"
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
