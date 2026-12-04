import React from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  APPLICATION_FORM_CONFIG,
  CONTACT_CONFIG,
  VISA_SERVICE_CONFIG,
} from '../constants/brand';
import { BANK_STATEMENT_OPTIONS } from '../constants/content';
import { useApplicationForm } from '../hooks/useApplicationForm';
import {
  BankStatementStatus,
  SubmissionOutcomeStatus,
  VisaApplicationFormData,
} from '../types/visa';
import {
  calculateTotalVisaPrice,
  formatApplicantsLabel,
  formatEgpAmount,
  getBankStatementStatusLabel,
} from '../utils/formatters';
import { getLocalTodayIso, validateVisaApplicationForm } from '../utils/validation';
import { Button } from '../components/ui/Button';
import { NashkaIcon } from '../components/ui/NashkaIcon';
import {
  ApplicantCounter,
  FileUploadField,
  TextAreaField,
  TextField,
} from '../components/ui/FormControls';
import { useVisaFormTracking } from '../tracking/formTracking';
import { trackCtaClick, trackWhatsAppClick } from '../tracking/trackingManager';

type WizardStepNumber = 1 | 2 | 3 | 4;

interface WizardStepConfig {
  number: WizardStepNumber;
  title: string;
  shortTitle: string;
  fields: (keyof VisaApplicationFormData)[];
}

const SHOW_BANK_STATEMENT = APPLICATION_FORM_CONFIG.showBankStatementRequirement;

const WIZARD_STEPS: readonly WizardStepConfig[] = [
  {
    number: 1,
    title: 'البيانات الشخصية',
    shortTitle: 'الشخصية',
    fields: ['fullName', 'phoneNumber', 'nationality', 'currentProfession'],
  },
  {
    number: 2,
    title: 'بيانات السفر',
    shortTitle: 'السفر',
    fields: ['expectedTravelDate', 'applicantsCount'],
  },
  {
    number: 3,
    title: 'المستندات المطلوبة',
    shortTitle: 'المستندات',
    fields: ['passportDocument', 'personalPhoto'],
  },
  {
    number: 4,
    title: SHOW_BANK_STATEMENT ? 'استكمال الطلب وكشف الحساب' : 'استكمال الطلب والتأكيد',
    shortTitle: SHOW_BANK_STATEMENT ? 'كشف الحساب' : 'التأكيد',
    fields: SHOW_BANK_STATEMENT
      ? ['bankStatementStatus', 'explanatoryNotes', 'dataUsageConsent']
      : ['explanatoryNotes', 'dataUsageConsent'],
  },
];

export function VisaApplicationForm() {
  const {
    formData,
    errors,
    outcome,
    isSubmitting,
    updateField,
    incrementApplicants,
    decrementApplicants,
    handleFileSelect,
    validateStepFields,
    captureStepOneLead,
    handleSubmit,
    resetForm,
  } = useApplicationForm();

  const topFeedbackRef = React.useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = React.useState<WizardStepNumber>(1);
  const [copiedRef, setCopiedRef] = React.useState(false);

  const {
    markFormStarted,
    reportFormErrors,
    reportSubmitAttempt,
    resetFormTrackingSession,
  } = useVisaFormTracking({
    currentStep,
    outcome,
    applicantsCount: formData.applicantsCount,
  });

  const todayIso = getLocalTodayIso();
  const totalAmountEgp = calculateTotalVisaPrice(formData.applicantsCount);
  const activeStepConfig = WIZARD_STEPS[currentStep - 1];
  const activeStepErrors = activeStepConfig.fields.filter((field) => Boolean(errors[field]));
  const hasVisibleErrors = activeStepErrors.length > 0;

  React.useEffect(() => {
    if (
      outcome.status === SubmissionOutcomeStatus.SUBMITTED_CONFIRMED ||
      outcome.status === SubmissionOutcomeStatus.ERROR
    ) {
      topFeedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [outcome.status]);

  const scrollToFormTop = () => {
    topFeedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFieldChange = <K extends keyof VisaApplicationFormData>(
    field: K,
    value: VisaApplicationFormData[K]
  ) => {
    markFormStarted(currentStep);
    updateField(field, value);
  };

  const handleNextStep = () => {
    const isValid = validateStepFields(activeStepConfig.fields);
    if (!isValid) {
      const stepValidation = validateVisaApplicationForm(formData);
      const invalidFields = activeStepConfig.fields.filter((f) => Boolean(stepValidation[f]));
      reportFormErrors('validation', currentStep, invalidFields);
      scrollToFormTop();
      return;
    }
    if (currentStep === 1) {
      captureStepOneLead();
    }
    if (currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as WizardStepNumber);
      scrollToFormTop();
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as WizardStepNumber);
      scrollToFormTop();
    }
  };

  const handleStepSelect = (targetStep: WizardStepNumber) => {
    if (targetStep === currentStep) return;

    if (targetStep < currentStep) {
      setCurrentStep(targetStep);
      scrollToFormTop();
      return;
    }

    for (let stepIdx = currentStep; stepIdx < targetStep; stepIdx += 1) {
      const stepConfig = WIZARD_STEPS[stepIdx - 1];
      const ok = validateStepFields(stepConfig.fields);
      if (!ok) {
        const stepValidation = validateVisaApplicationForm(formData);
        const invalidFields = stepConfig.fields.filter((f) => Boolean(stepValidation[f]));
        reportFormErrors('validation', stepConfig.number, invalidFields);
        setCurrentStep(stepConfig.number);
        scrollToFormTop();
        return;
      }
      if (stepConfig.number === 1) {
        captureStepOneLead();
      }
    }

    setCurrentStep(targetStep);
    scrollToFormTop();
  };

  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    const validationErrors = validateVisaApplicationForm(formData);
    const invalidFields = Object.keys(validationErrors);
    if (invalidFields.length > 0) {
      const firstInvalidStep = WIZARD_STEPS.find((step) =>
        step.fields.some((field) => Boolean(validationErrors[field]))
      );
      const errorStep = firstInvalidStep?.number ?? currentStep;
      reportFormErrors('validation', errorStep, invalidFields);
      if (firstInvalidStep && firstInvalidStep.number !== currentStep) {
        setCurrentStep(firstInvalidStep.number);
      }
      await handleSubmit(event);
      scrollToFormTop();
      return;
    }

    reportSubmitAttempt();
    await handleSubmit(event);
  };

  const handleResetWizard = () => {
    resetForm();
    resetFormTrackingSession();
    setCurrentStep(1);
    scrollToFormTop();
  };

  const confirmedRef = outcome.confirmedReferenceId || '';
  const whatsappSummaryMessage = [
    'مرحباً نشكا للسياحة، قمت بتسجيل طلب التأشيرة السياحية السعودية عبر المنصة:',
    confirmedRef ? `- رقم الطلب المرجعي: ${confirmedRef}` : null,
    `- الاسم الكامل: ${formData.fullName || '-'}`,
    `- الجنسية: ${formData.nationality || '-'}`,
    `- المهنة الحالية: ${formData.currentProfession || '-'}`,
    `- تاريخ السفر المتوقع: ${formData.expectedTravelDate || '-'}`,
    `- عدد المتقدمين: ${formData.applicantsCount} (${formatEgpAmount(totalAmountEgp)} ج.م)`,
    SHOW_BANK_STATEMENT
      ? `- حالة كشف الحساب: ${getBankStatementStatusLabel(formData.bankStatementStatus)}`
      : null,
  ]
    .filter(Boolean)
    .join('\n');

  const trackUrl = confirmedRef
    ? `/track?ref=${encodeURIComponent(confirmedRef)}&phone=${encodeURIComponent(formData.phoneNumber)}`
    : '/track';

  const isConfirmed =
    outcome.status === SubmissionOutcomeStatus.SUBMITTED_CONFIRMED && Boolean(confirmedRef);

  return (
    <div ref={topFeedbackRef} className="space-y-4 sm:space-y-6 scroll-mt-[calc(var(--header-h)+12px)]">
      {/* Server-Confirmed Submission Receipt */}
      {isConfirmed && (
        <section
          role="status"
          aria-live="polite"
          data-testid="submission-confirmed-panel"
          className="rounded-[16px] border-2 border-[#16A36A]/45 bg-[#FFFFFF] p-5 sm:p-8 space-y-6 shadow-[0_6px_20px_-10px_rgba(22,22,22,0.08)]"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-[12px] bg-[#E9F8F0] border border-[#16A36A]/30 text-[#16A36A] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="m-0 font-cairo text-xs sm:text-sm font-bold text-[#16A36A]">
                تم حفظ الطلب وتأكيد استلام المستندات
              </p>
              <h2 className="m-0 mt-1 font-cairo text-lg sm:text-2xl font-extrabold text-[#2E2F7F]">
                شكراً لك، تم تسجيل طلب التأشيرة السياحية بنجاح
              </h2>
              <p className="m-0 mt-1.5 font-cairo text-sm sm:text-base text-[#4B5565] leading-relaxed">
                {outcome.message}
              </p>
            </div>
          </div>

          <div className="rounded-[12px] bg-[#F7F8FB] border border-[#DFE5EC] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-cairo text-xs font-semibold text-[#4B5565] block">
                رقم الطلب المرجعي المؤكد
              </span>
              <span
                data-testid="confirmed-reference-id"
                className="font-extrabold text-xl sm:text-2xl text-[#2E2F7F] font-en tabular-nums block text-right mt-0.5 tracking-wide"
                dir="ltr"
              >
                {confirmedRef}
              </span>
            </div>

            <Button
              type="button"
              variant="outline"
              size="md"
              leadingIcon={copiedRef ? Check : Copy}
              leadingIconClassName={copiedRef ? 'text-[#16A36A]' : 'text-[#2E2F7F]'}
              className="w-full sm:w-auto bg-[#FFFFFF]"
              onClick={() => {
                if (typeof navigator !== 'undefined' && navigator.clipboard) {
                  void navigator.clipboard.writeText(confirmedRef);
                }
                setCopiedRef(true);
                window.setTimeout(() => setCopiedRef(false), 2000);
              }}
            >
              <span className={copiedRef ? 'text-[#16A36A]' : ''}>
                {copiedRef ? 'تم نسخ رقم الطلب' : 'نسخ رقم الطلب'}
              </span>
            </Button>
          </div>

          <div className="rounded-[12px] bg-[#F7F8FB] border border-[#DFE5EC] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 font-cairo text-sm">
            <div>
              <span className="text-xs text-[#4B5565] block">اسم مقدم الطلب</span>
              <span className="font-bold text-[#161616] block mt-1">{formData.fullName}</span>
            </div>
            <div>
              <span className="text-xs text-[#4B5565] block">عدد المتقدمين والإجمالي</span>
              <span className="font-bold text-[#2E2F7F] tabular-nums block mt-1">
                {formatApplicantsLabel(formData.applicantsCount)} ·{' '}
                <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en tabular-nums">
                  {formatEgpAmount(outcome.calculatedTotalEgp ?? totalAmountEgp)}
                </span>{' '}
                {VISA_SERVICE_CONFIG.currencyLabelAr}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
            <Button
              to={trackUrl}
              variant="primary"
              size="lg"
              leadingIcon={Search}
              className="w-full sm:w-auto"
              onClick={() =>
                trackCtaClick({
                  button_name: 'post_submit_track_application',
                  button_location: 'submission_confirmed_panel',
                  section_name: 'visa_application_form',
                  event_source: 'apply_page',
                  target_path: '/track',
                })
              }
            >
              <span>متابعة حالة الطلب الآن</span>
            </Button>

            <Button
              href={CONTACT_CONFIG.getWhatsappHref(whatsappSummaryMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  button_name: 'post_submit_whatsapp_reference',
                  button_location: 'submission_confirmed_panel',
                  section_name: 'visa_application_form',
                  event_source: 'apply_page',
                })
              }
              variant="outline"
              size="lg"
              leadingIcon={MessageCircle}
              leadingIconClassName="text-[#C9A13B]"
              className="w-full sm:w-auto border-[#E8D6A4] text-[#2E2F7F] hover:bg-[#FBF7EC]"
            >
              <span>إرسال رقم المرجع عبر واتساب</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="lg"
              leadingIcon={RotateCcw}
              onClick={handleResetWizard}
              className="w-full sm:w-auto text-[#4B5565]"
            >
              <span>تقديم طلب آخر</span>
            </Button>
          </div>
        </section>
      )}

      {outcome.status === SubmissionOutcomeStatus.ERROR && (
        <section
          role="alert"
          className="rounded-[14px] border border-[#DC3545]/35 bg-[#FDECEE] p-4 sm:p-5 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-[#DC3545] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="m-0 font-cairo text-sm sm:text-base font-bold text-[#DC3545]">
              تعذر إرسال الطلب إلى الخادم
            </h2>
            <p className="m-0 mt-1 font-cairo text-xs sm:text-sm text-[#161616] leading-relaxed">{outcome.message}</p>
          </div>
        </section>
      )}

      {!isConfirmed && (
        <form onSubmit={handleFormSubmit} noValidate className="space-y-4 sm:space-y-5">
          {/* 4-Step Progress Indicator */}
          <nav aria-label="خطوات تقديم الطلب" className="bg-[#FFFFFF] rounded-[16px] border border-[#DFE5EC] p-2 sm:p-3.5 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.04)]">
            <ol className="m-0 p-0 list-none grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
              {WIZARD_STEPS.map((step) => {
                const isActive = step.number === currentStep;
                const isCompleted = step.number < currentStep;

                return (
                  <li key={step.number} className="min-w-0">
                    <button
                      type="button"
                      onClick={() => handleStepSelect(step.number)}
                      aria-current={isActive ? 'step' : undefined}
                      className={[
                        'w-full h-full min-h-[46px] sm:min-h-[52px] px-2.5 sm:px-3 py-2 rounded-[10px] border text-right transition-colors cursor-pointer flex items-center justify-start gap-2 sm:gap-2.5 font-cairo',
                        isActive
                          ? 'border-[#2E2F7F] bg-[#2E2F7F]/[0.06] text-[#2E2F7F]'
                          : isCompleted
                          ? 'border-[#E8D6A4] bg-[#FFFFFF] text-[#2E2F7F] hover:bg-[#FBF7EC]'
                          : 'border-[#DFE5EC] bg-[#FFFFFF] text-[#4B5565] hover:border-[#C9A13B]',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'w-6 h-6 sm:w-7 sm:h-7 rounded-full text-[11px] sm:text-xs font-extrabold font-en tabular-nums flex items-center justify-center shrink-0 leading-none',
                          isActive
                            ? 'bg-[#2E2F7F] text-[#FFFFFF]'
                            : isCompleted
                            ? 'bg-[#FBF7EC] border border-[#C9A13B] text-[#947221]'
                            : 'bg-[#F7F8FB] text-[#4B5565] border border-[#DFE5EC]',
                        ].join(' ')}
                      >
                        {isCompleted ? (
                          <Check className="w-3.5 h-3.5 text-[#947221]" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          step.number
                        )}
                      </span>
                      <span className="text-[12.5px] sm:text-[13px] font-bold leading-tight text-right truncate">
                        <span className="sm:hidden">{step.shortTitle}</span>
                        <span className="hidden sm:inline whitespace-normal">{step.title}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>

          {hasVisibleErrors && (
            <div
              role="alert"
              data-testid="form-validation-summary"
              className="rounded-[12px] border border-[#DC3545]/35 bg-[#FDECEE] p-3.5 sm:p-4 flex items-start gap-2.5 sm:gap-3 font-cairo text-[13px] sm:text-sm text-[#DC3545]"
            >
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#DC3545] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="m-0 font-bold text-[#DC3545]">
                يرجى مراجعة الحقول المطلوبة واستكمال البيانات الموضحة باللون الأحمر
              </p>
            </div>
          )}

          {/* Active Step Card */}
          <section className="bg-[#FFFFFF] rounded-[16px] border border-[#DFE5EC] p-[14px] sm:p-6 md:p-7 space-y-4 sm:space-y-5 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)]">
            <div className="flex items-center justify-between gap-2 border-b border-[#DFE5EC] pb-3 sm:pb-3.5">
              <h2 className="m-0 font-cairo text-[16.5px] sm:text-[20px] font-extrabold text-[#2E2F7F] whitespace-nowrap">
                {activeStepConfig.title}
              </h2>
              <span className="font-cairo text-[12px] sm:text-[13.5px] font-bold text-[#947221] tabular-nums shrink-0 whitespace-nowrap">
                الخطوة {currentStep} من 4
              </span>
            </div>

            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                <div className="md:col-span-2">
                  <TextField
                    name="fullName"
                    label="الاسم الكامل"
                    placeholder="مثال: محمد أحمد محمود علي"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    error={errors.fullName}
                    hint="مطابق للاسم المدون في جواز السفر الساري"
                    requiredMark
                    autoComplete="name"
                  />
                </div>

                <TextField
                  name="phoneNumber"
                  label="رقم الهاتف / واتساب"
                  type="tel"
                  inputMode="tel"
                  inputDir="ltr"
                  placeholder="010XXXXXXXX"
                  value={formData.phoneNumber}
                  onChange={(e) => handleFieldChange('phoneNumber', e.target.value)}
                  error={errors.phoneNumber}
                  hint="يفضل رقم مفعل عليه واتساب للتنسيق"
                  requiredMark
                  autoComplete="tel"
                />

                <TextField
                  name="nationality"
                  label="الجنسية"
                  placeholder="مثال: مصري"
                  value={formData.nationality}
                  onChange={(e) => handleFieldChange('nationality', e.target.value)}
                  error={errors.nationality}
                  requiredMark
                />

                <div className="md:col-span-2">
                  <TextField
                    name="currentProfession"
                    label="المهنة الحالية"
                    placeholder="مثال: محاسب / طبيب / صاحب عمل / طالب"
                    hint={
                      <>
                        <span className="sm:hidden">اكتب المهنة كما هي في الجواز أو البطاقة</span>
                        <span className="hidden sm:inline">
                          يُفضل كتابة المهنة مطابقةً لما هو مدوّن في جواز السفر أو بطاقة الرقم القومي
                        </span>
                      </>
                    }
                    value={formData.currentProfession}
                    onChange={(e) => handleFieldChange('currentProfession', e.target.value)}
                    error={errors.currentProfession}
                    requiredMark
                  />
                </div>
              </div>
            )}

            {/* Step 2: Travel Data + Cost Summary (ONLY in Step 2) */}
            {currentStep === 2 && (
              <div className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
                  <TextField
                    name="expectedTravelDate"
                    label="تاريخ السفر المتوقع"
                    type="date"
                    inputDir="ltr"
                    min={todayIso}
                    value={formData.expectedTravelDate}
                    onChange={(e) => handleFieldChange('expectedTravelDate', e.target.value)}
                    error={errors.expectedTravelDate}
                    requiredMark
                  />

                  <ApplicantCounter
                    value={formData.applicantsCount}
                    onIncrement={() => {
                      markFormStarted(2);
                      incrementApplicants();
                    }}
                    onDecrement={() => {
                      markFormStarted(2);
                      decrementApplicants();
                    }}
                    error={errors.applicantsCount}
                  />
                </div>

                {/* Package Cost Summary - displayed exclusively inside Step 2 */}
                <div className="rounded-[14px] bg-[#F7F8FB] border border-[#DFE5EC] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5 font-cairo">
                    <p className="m-0 text-sm sm:text-base font-bold text-[#2E2F7F]">ملخص التكلفة</p>
                    <p className="m-0 text-xs sm:text-sm text-[#4B5565] tabular-nums">
                      <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-semibold text-[#161616] tabular-nums">
                        {formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)}
                      </span>{' '}
                      {VISA_SERVICE_CONFIG.currencyLabelAr} ×{' '}
                      {formatApplicantsLabel(formData.applicantsCount)}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#FFFFFF] border border-[#E8D6A4] px-4 py-2.5 sm:text-left">
                    <p
                      data-testid="calculated-total-price"
                      className="m-0 font-cairo text-xl sm:text-2xl font-extrabold text-[#2E2F7F] tabular-nums leading-tight"
                    >
                      <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en tabular-nums">
                        {formatEgpAmount(totalAmountEgp)}
                      </span>{' '}
                      <span className="text-sm sm:text-base font-bold text-[#947221]">
                        {VISA_SERVICE_CONFIG.currencyLabelAr}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Required Documents */}
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
                <FileUploadField
                  name="passportDocument"
                  label="جواز السفر"
                  description="صفحة البيانات الشخصية · الصيغ: JPG, PNG, WEBP, PDF · الحد الأقصى: 10 ميجابايت"
                  accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                  document={formData.passportDocument}
                  error={errors.passportDocument}
                  onSelectFile={(file) => {
                    markFormStarted(3);
                    handleFileSelect('passportDocument', file);
                  }}
                />

                <FileUploadField
                  name="personalPhoto"
                  label="الصورة الشخصية"
                  description="صورة حديثة بخلفية فاتحة · الصيغ: JPG, PNG, WEBP · الحد الأقصى: 10 ميجابايت"
                  accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                  document={formData.personalPhoto}
                  error={errors.personalPhoto}
                  onSelectFile={(file) => {
                    markFormStarted(3);
                    handleFileSelect('personalPhoto', file);
                  }}
                />
              </div>
            )}

            {/* Step 4: Optional Bank Statement Status, Explanatory Notes, Consent & Submit */}
            {currentStep === 4 && (
              <div className="space-y-5 sm:space-y-6">
                {SHOW_BANK_STATEMENT && (
                  <fieldset data-testid="bank-statement-fieldset" className="border-0 p-0 m-0">
                    <legend className="block font-cairo text-sm sm:text-base font-bold text-[#161616] mb-1.5">
                      جاهزية كشف الحساب البنكي لموعد تساهيل (اختيار توضيحي فقط)
                      <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
                    </legend>
                    <p className="m-0 font-cairo text-xs sm:text-sm text-[#4B5565] leading-relaxed mb-3.5">
                      لا يُطلب رفع أي كشف حساب هنا — بدء الملف يتم بجواز السفر والصورة الشخصية فقط،
                      ويُقدَّم كشف الحساب (حد أدنى{' '}
                      <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-semibold text-[#161616]">
                        50,000
                      </span>{' '}
                      ج.م) لاحقاً أثناء موعد البصمة
                    </p>

                    <div className="space-y-2.5 sm:space-y-3">
                      {BANK_STATEMENT_OPTIONS.map((option) => {
                        const isSelected = formData.bankStatementStatus === option.value;
                        return (
                          <label
                            key={option.value}
                            className={[
                              'flex items-start gap-3 p-3.5 sm:p-4 rounded-[12px] border transition-colors cursor-pointer min-h-[56px]',
                              isSelected
                                ? 'border-[#2E2F7F] bg-[#2E2F7F]/[0.05]'
                                : 'border-[#DFE5EC] hover:border-[#C9A13B] bg-[#FFFFFF]',
                            ].join(' ')}
                          >
                            <input
                              type="radio"
                              name="bankStatementStatus"
                              value={option.value}
                              checked={isSelected}
                              onChange={() =>
                                handleFieldChange(
                                  'bankStatementStatus',
                                  option.value as BankStatementStatus
                                )
                              }
                              className="mt-1 w-5 h-5 accent-[#2E2F7F] shrink-0 cursor-pointer"
                            />
                            <div className="font-cairo">
                              <span className="block text-sm sm:text-base font-bold text-[#161616]">
                                {option.labelAr}
                              </span>
                              <span className="block text-xs sm:text-sm text-[#4B5565] mt-0.5 leading-relaxed">
                                {option.descriptionAr}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>

                    {errors.bankStatementStatus && (
                      <p
                        role="alert"
                        className="mt-2 flex items-center gap-1.5 font-cairo text-sm font-medium text-[#DC3545]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.bankStatementStatus}</span>
                      </p>
                    )}
                  </fieldset>
                )}

                <TextAreaField
                  name="explanatoryNotes"
                  rows={3}
                  label="ملاحظات إضافية — اختياري"
                  placeholder="أضف أسماء المرافقين أو أي تفاصيل إضافية تود توضيحها لفريق نشكا..."
                  value={formData.explanatoryNotes}
                  onChange={(e) => handleFieldChange('explanatoryNotes', e.target.value)}
                  error={errors.explanatoryNotes}
                />

                <div className="pt-3 border-t border-[#DFE5EC] space-y-2.5">
                  <div>
                    <label
                      className={[
                        'flex items-start gap-3 p-3.5 sm:p-4 rounded-[12px] border transition-colors cursor-pointer select-none min-h-[56px]',
                        errors.dataUsageConsent
                          ? 'border-[#DC3545] bg-[#FDECEE]/45'
                          : formData.dataUsageConsent
                          ? 'border-[#2E2F7F] bg-[#2E2F7F]/[0.05]'
                          : 'border-[#DFE5EC] bg-[#F7F8FB] hover:border-[#C9A13B]',
                      ].join(' ')}
                    >
                      <input
                        type="checkbox"
                        name="dataUsageConsent"
                        checked={formData.dataUsageConsent}
                        onChange={(e) => handleFieldChange('dataUsageConsent', e.target.checked)}
                        className="mt-[3px] w-5 h-5 rounded accent-[#2E2F7F] shrink-0 cursor-pointer"
                      />
                      <span className="font-cairo text-xs sm:text-sm text-[#161616] leading-relaxed">
                        <strong>الموافقة على استخدام البيانات:</strong> أقر بصحة البيانات والمستندات
                        المرفقة وأوافق على استخدامها لتجهيز طلب التأشيرة وحجز موعد تساهيل
                        <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
                      </span>
                    </label>

                    {errors.dataUsageConsent && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 font-cairo text-sm font-medium text-[#DC3545]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.dataUsageConsent}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 font-cairo text-xs sm:text-sm text-[#4B5565]">
                    <NashkaIcon icon={ShieldCheck} size="sm" tone="primary" />
                    <span>يتم رفع المستندات وحفظ الطلب مباشرة على خادم المنصة</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step Navigation Controls */}
            <div className="pt-4 sm:pt-5 border-t border-[#DFE5EC] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {currentStep > 1 ? (
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  leadingIcon={ArrowRight}
                  onClick={handlePreviousStep}
                  className="order-2 sm:order-1 w-full sm:w-auto sm:min-w-[150px]"
                >
                  <span>السابق</span>
                </Button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {currentStep < 4 ? (
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  trailingIcon={ArrowLeft}
                  onClick={handleNextStep}
                  className="order-1 sm:order-2 w-full sm:w-auto sm:min-w-[190px]"
                >
                  <span>التالي</span>
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  isLoading={isSubmitting}
                  leadingIcon={Send}
                  className="order-1 sm:order-2 w-full sm:w-auto sm:min-w-[190px]"
                >
                  <span>{isSubmitting ? 'جاري حفظ الطلب والمستندات...' : 'إرسال طلب التأشيرة'}</span>
                </Button>
              )}
            </div>
          </section>
        </form>
      )}
    </div>
  );
}
