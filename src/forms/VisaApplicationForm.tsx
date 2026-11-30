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
    <div ref={topFeedbackRef} className="space-y-5 sm:space-y-6 scroll-mt-24">
      {/* Server-Confirmed Submission Receipt */}
      {isConfirmed && (
        <section
          role="status"
          aria-live="polite"
          data-testid="submission-confirmed-panel"
          className="rounded-2xl border-2 border-[#16A36A]/40 bg-white p-4 sm:p-8 space-y-6"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#E9F8F0] border border-[#16A36A]/30 text-[#16A36A] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-[#16A36A]">
                تم حفظ الطلب وتأكيد استلام المستندات
              </p>
              <h2 className="mt-1 text-lg sm:text-2xl font-extrabold text-[#171C91]">
                شكراً لك، تم تسجيل طلب التأشيرة السياحية بنجاح
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#525E73] leading-relaxed">
                {outcome.message}
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#EEF4FF] border border-[#171C91]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-[#525E73] block">
                رقم الطلب المرجعي المؤكد
              </span>
              <span
                data-testid="confirmed-reference-id"
                className="font-extrabold text-xl sm:text-2xl text-[#171C91] font-en tabular-nums block text-right mt-0.5 tracking-wide"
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
              leadingIconClassName={copiedRef ? 'text-[#16A36A]' : 'text-[#161A8D]'}
              className="w-full sm:w-auto border-[#C5E5FF] bg-white"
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

          <div className="rounded-xl bg-[#F3F7FC] border border-[#E6ECF4] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-[#525E73] block">اسم مقدم الطلب</span>
              <span className="font-bold text-[#17213B] block mt-1">{formData.fullName}</span>
            </div>
            <div>
              <span className="text-xs text-[#525E73] block">عدد المتقدمين والإجمالي</span>
              <span className="font-bold text-[#171C91] tabular-nums block mt-1">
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
              className="w-full sm:w-auto border-[#C9A13B]/65 text-[#161A8D] hover:bg-[#FCF9F0]"
            >
              <span>إرسال رقم المرجع عبر واتساب</span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="lg"
              leadingIcon={RotateCcw}
              onClick={handleResetWizard}
              className="w-full sm:w-auto text-[#525E73]"
            >
              <span>تقديم طلب آخر</span>
            </Button>
          </div>
        </section>
      )}

      {outcome.status === SubmissionOutcomeStatus.ERROR && (
        <section
          role="alert"
          className="rounded-2xl border border-[#DC3545]/35 bg-[#FDECEE] p-4 sm:p-5 flex items-start gap-3"
        >
          <AlertCircle className="w-5 h-5 text-[#DC3545] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h2 className="text-sm sm:text-base font-bold text-[#DC3545]">
              تعذر إرسال الطلب إلى الخادم
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#17213B] leading-relaxed">{outcome.message}</p>
          </div>
        </section>
      )}

      {!isConfirmed && (
        <form onSubmit={handleFormSubmit} noValidate className="space-y-3.5 sm:space-y-4">
          {/* 4-Step Progress Indicator (symmetrical 2x2 grid on phones, 4-col on sm+) */}
          <nav aria-label="خطوات تقديم الطلب" className="bg-white rounded-2xl border border-[#E6ECF4] p-2 sm:p-3.5">
            <ol className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2.5">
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
                        'w-full h-full min-h-[42px] sm:min-h-[50px] px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-right transition-colors cursor-pointer flex items-center justify-start gap-1.5 sm:gap-2.5',
                        isActive
                          ? 'border-[#171C91] bg-[#EFF4FF] text-[#171C91] shadow-[0_2px_10px_-6px_rgba(23,28,145,0.28)]'
                          : isCompleted
                          ? 'border-[#C5E5FF] bg-white text-[#171C91] hover:bg-[#F3F7FC]'
                          : 'border-[#E6ECF4] bg-white text-[#525E73] hover:border-[#C5E5FF]',
                      ].join(' ')}
                    >
                      <span
                        className={[
                          'w-5 h-5 sm:w-8 sm:h-8 rounded-full text-[10.5px] sm:text-sm font-extrabold font-en tabular-nums flex items-center justify-center shrink-0 leading-none',
                          isActive
                            ? 'bg-[#171C91] text-white'
                            : isCompleted
                            ? 'bg-[#FCF9F0] border border-[#D5A43B] text-[#876216]'
                            : 'bg-[#F3F7FC] text-[#525E73] border border-[#E6ECF4]',
                        ].join(' ')}
                      >
                        {isCompleted ? (
                          <Check className="w-3 h-3 sm:w-4 sm:h-4 text-[#D5A43B]" strokeWidth={2.5} aria-hidden="true" />
                        ) : (
                          step.number
                        )}
                      </span>
                      <span className="text-[11px] min-[375px]:text-[11.5px] sm:text-[13px] font-bold leading-tight whitespace-normal text-right">
                        {step.title}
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
              className="rounded-xl border border-[#DC3545]/35 bg-[#FDECEE] p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3 text-[13px] sm:text-sm text-[#DC3545]"
            >
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#DC3545] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="font-bold text-[#DC3545]">
                يرجى مراجعة الحقول المطلوبة واستكمال البيانات الموضحة باللون الأحمر
              </p>
            </div>
          )}

          {/* Active Step Card */}
          <section className="bg-white rounded-2xl border border-[#E6ECF4] p-3.5 sm:p-6 space-y-4 sm:space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-[#E6ECF4] pb-3 sm:pb-3.5">
              <h2 className="text-[16.5px] min-[375px]:text-[18px] sm:text-[clamp(1.125rem,2vw,1.375rem)] font-bold text-[#171C91] whitespace-nowrap">
                {activeStepConfig.title}
              </h2>
              <span className="text-[11.5px] sm:text-sm font-bold text-[#876216] tabular-nums shrink-0 whitespace-nowrap">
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
                <div className="rounded-xl bg-[#F3F7FC] border border-[#C5E5FF] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5">
                    <p className="text-sm sm:text-base font-bold text-[#171C91]">ملخص التكلفة</p>
                    <p className="text-xs sm:text-sm text-[#525E73] tabular-nums">
                      <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-semibold text-[#17213B] tabular-nums">
                        {formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)}
                      </span>{' '}
                      {VISA_SERVICE_CONFIG.currencyLabelAr} ×{' '}
                      {formatApplicantsLabel(formData.applicantsCount)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white border border-[#C5E5FF] px-4 py-2.5 shadow-[0_4px_12px_-6px_rgba(22,26,141,0.12)] sm:text-left">
                    <p
                      data-testid="calculated-total-price"
                      className="text-xl sm:text-2xl font-extrabold text-[#161A8D] tabular-nums leading-tight"
                    >
                      <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en tabular-nums">
                        {formatEgpAmount(totalAmountEgp)}
                      </span>{' '}
                      <span className="text-sm sm:text-base font-bold text-[#171C91]">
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
                  <fieldset data-testid="bank-statement-fieldset">
                    <legend className="block text-sm sm:text-base font-bold text-[#17213B] mb-1.5">
                      جاهزية كشف الحساب البنكي لموعد تساهيل (اختيار توضيحي فقط)
                      <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
                    </legend>
                    <p className="text-xs sm:text-sm text-[#525E73] leading-relaxed mb-3.5">
                      لا يُطلب رفع أي كشف حساب هنا — بدء الملف يتم بجواز السفر والصورة الشخصية فقط،
                      ويُقدَّم كشف الحساب (حد أدنى{' '}
                      <span dir="ltr" className="inline-block [unicode-bidi:isolate] font-en font-semibold text-[#17213B]">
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
                              'flex items-start gap-3 p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer min-h-[56px]',
                              isSelected
                                ? 'border-[#171C91] bg-[#EFF4FF]'
                                : 'border-[#E6ECF4] hover:border-[#C5E5FF] bg-white',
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
                              className="mt-1 w-5 h-5 accent-[#171C91] shrink-0 cursor-pointer"
                            />
                            <div>
                              <span className="block text-sm sm:text-base font-bold text-[#17213B]">
                                {option.labelAr}
                              </span>
                              <span className="block text-xs sm:text-sm text-[#525E73] mt-0.5 leading-relaxed">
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
                        className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#DC3545]"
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

                <div className="pt-3 border-t border-[#E6ECF4] space-y-2.5">
                  <div>
                    <label
                      className={[
                        'flex items-start gap-3 p-3.5 sm:p-4 rounded-xl border transition-colors cursor-pointer select-none min-h-[56px]',
                        errors.dataUsageConsent
                          ? 'border-[#DC3545] bg-[#FDECEE]/45'
                          : formData.dataUsageConsent
                          ? 'border-[#171C91] bg-[#EFF4FF]'
                          : 'border-[#E6ECF4] bg-[#F8FAFD] hover:border-[#C5E5FF]',
                      ].join(' ')}
                    >
                      <input
                        type="checkbox"
                        name="dataUsageConsent"
                        checked={formData.dataUsageConsent}
                        onChange={(e) => handleFieldChange('dataUsageConsent', e.target.checked)}
                        className="mt-[3px] w-5 h-5 rounded accent-[#171C91] shrink-0 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm text-[#17213B] leading-relaxed">
                        <strong>الموافقة على استخدام البيانات:</strong> أقر بصحة البيانات والمستندات
                        المرفقة وأوافق على استخدامها لتجهيز طلب التأشيرة وحجز موعد تساهيل
                        <span className="text-[#DC3545] mr-1" aria-hidden="true">*</span>
                      </span>
                    </label>

                    {errors.dataUsageConsent && (
                      <p
                        role="alert"
                        className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#DC3545]"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{errors.dataUsageConsent}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#525E73]">
                    <NashkaIcon icon={ShieldCheck} size="sm" tone="primary" />
                    <span>يتم رفع المستندات وحفظ الطلب مباشرة على خادم المنصة</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step Navigation Controls */}
            <div className="pt-4 sm:pt-5 border-t border-[#E8EDF4] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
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
