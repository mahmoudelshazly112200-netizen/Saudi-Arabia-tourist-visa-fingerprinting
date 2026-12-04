import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSearch,
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { Button } from '../../components/ui/Button';
import { TextAreaField, TextField } from '../../components/ui/FormControls';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import { CONTACT_CONFIG, VISA_SERVICE_CONFIG } from '../../constants/brand';
import { usePageMeta } from '../../hooks/usePageMeta';
import {
  trackCtaClick,
  trackEmailClick,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';
import { formatEgpAmount } from '../../utils/formatters';

const INQUIRY_TOPIC_OPTIONS = [
  { value: 'new_visa', label: 'تقديم طلب تأشيرة سياحية جديد' },
  { value: 'documents_biometrics', label: 'الاستفسار عن المستندات وموعد تساهيل' },
  { value: 'track_existing', label: 'متابعة حالة طلب حالي' },
  { value: 'general', label: 'استفسار عام عن الخدمات والرسوم' },
];

export function ContactPage() {
  usePageMeta({
    title: 'تواصل معنا | نشكا للسياحة',
    description:
      'تواصل مع فريق نشكا للسياحة عبر الهاتف أو واتساب أو البريد الإلكتروني للاستفسار عن التأشيرة السياحية السعودية ومتابعة الطلبات',
    robots: 'index, follow',
    canonicalPath: '/contact',
  });

  const topicSelectId = useId();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState('new_visa');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    fullName?: string;
    phone?: string;
    message?: string;
  }>({});
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; phone?: string; message?: string } = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'يرجى إدخال الاسم الكامل';
    }
    const cleanPhoneDigits = phone.replace(/[^\d]/g, '');
    if (cleanPhoneDigits.length < 8) {
      nextErrors.phone = 'يرجى إدخال رقم هاتف أو واتساب صحيح';
    }
    if (!message.trim() || message.trim().length < 5) {
      nextErrors.message = 'يرجى كتابة تفاصيل استفسارك باختصار';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedWhatsappUrl('');
      return;
    }

    setErrors({});
    const topicLabel =
      INQUIRY_TOPIC_OPTIONS.find((opt) => opt.value === topic)?.label ||
      'استفسار عن التأشيرة السياحية';

    const composedMessage = [
      'مرحباً نشكا للسياحة، لديّ استفسار عبر صفحة تواصل معنا:',
      `الاسم: ${fullName.trim()}`,
      `الهاتف: ${phone.trim()}`,
      `الموضوع: ${topicLabel}`,
      `الرسالة: ${message.trim()}`,
    ].join('\n');

    const whatsappHref = CONTACT_CONFIG.getWhatsappHref(composedMessage);
    setSubmittedWhatsappUrl(whatsappHref);

    trackWhatsAppClick({
      button_name: 'contact_page_form_whatsapp',
      button_location: 'contact_page_form',
      section_name: 'contact_page',
      event_source: 'contact_page',
    });
  };

  return (
    <CustomerLayout>
      {/* Top Architectural Page Header */}
      <section className="bg-[#FFFFFF] text-[#161616] py-4 sm:py-8 border-b border-[#DFE5EC]">
        <div className="w-full max-w-[1140px] mx-auto px-[16px] md:px-[24px]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <div>
              <p className="m-0 font-cairo text-xs sm:text-sm font-bold text-[#947221]">
                خدمة عملاء نشكا للسياحة
              </p>
              <h1 className="m-0 mt-1 font-cairo text-[22px] sm:text-[32px] lg:text-[36px] font-extrabold leading-tight text-[#2E2F7F]">
                تواصل معنا
              </h1>
            </div>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-cairo text-[13.5px] font-bold text-[#2E2F7F] hover:text-[#947221] min-h-[44px] px-2.5 -mx-2.5 rounded-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
            >
              <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
              <span>العودة إلى الصفحة الرئيسية</span>
            </Link>
          </div>

          <p className="mt-1.5 sm:mt-2 font-cairo text-[13.5px] sm:text-[16px] font-medium text-[#4B5565] leading-relaxed max-w-2xl">
            فريقنا متاح للرد على جميع استفساراتك حول التأشيرة السياحية السعودية، المستندات
            المطلوبة، ومواعيد البصمة عبر القنوات المباشرة التالية
          </p>
        </div>
      </section>

      {/* Main Content Stage */}
      <section className="py-5 sm:py-10 lg:py-12 bg-[#F7F8FB]">
        <div className="w-full max-w-[1140px] mx-auto px-[16px] md:px-[24px] space-y-6 sm:space-y-8">
          {/* 3 Direct Communication Channel Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* WhatsApp Channel */}
            <article className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-6 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)] flex flex-col justify-between gap-4">
              <div>
                <div className="w-11 h-11 rounded-[10px] bg-[#FBF7EC] border border-[#E8D6A4] flex items-center justify-center">
                  <NashkaIcon icon={MessageCircle} size="md" tone="gold" />
                </div>
                <h2 className="mt-4 font-cairo text-lg font-bold text-[#2E2F7F]">
                  واتساب المباشر
                </h2>
                <p className="mt-1 font-cairo text-sm text-[#4B5565] leading-relaxed">
                  أسرع وسيلة للاستفسار الفوري وإرسال الأسئلة حول المستندات والمواعيد
                </p>
                <p
                  dir="ltr"
                  className="mt-3 font-en text-base font-bold text-[#161616] tabular-nums [unicode-bidi:isolate] text-right"
                >
                  {CONTACT_CONFIG.whatsappIntlDisplay}
                </p>
              </div>

              <Button
                href={CONTACT_CONFIG.getWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="md"
                fullWidth
                leadingIcon={MessageCircle}
                leadingIconClassName="text-[#C9A13B]"
                onClick={() =>
                  trackWhatsAppClick({
                    button_name: 'contact_page_whatsapp_card',
                    button_location: 'contact_channels_grid',
                    section_name: 'contact_page',
                    event_source: 'contact_page',
                  })
                }
              >
                <span>مراسلة عبر واتساب</span>
              </Button>
            </article>

            {/* Phone Channel */}
            <article className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-6 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)] flex flex-col justify-between gap-4">
              <div>
                <div className="w-11 h-11 rounded-[10px] bg-[#F7F8FB] border border-[#DFE5EC] flex items-center justify-center">
                  <NashkaIcon icon={Phone} size="md" tone="primary" />
                </div>
                <h2 className="mt-4 font-cairo text-lg font-bold text-[#2E2F7F]">
                  الاتصال الهاتفي
                </h2>
                <p className="mt-1 font-cairo text-sm text-[#4B5565] leading-relaxed">
                  تحدث مباشرة مع مستشار التأشيرات لتوضيح الإجراءات والرسوم المعتمدة
                </p>
                <p
                  dir="ltr"
                  className="mt-3 font-en text-base font-bold text-[#161616] tabular-nums [unicode-bidi:isolate] text-right"
                >
                  {CONTACT_CONFIG.companyPhoneIntlDisplay}
                </p>
              </div>

              <Button
                href={CONTACT_CONFIG.getPhoneHref()}
                variant="primary"
                size="md"
                fullWidth
                leadingIcon={Phone}
                leadingIconClassName="text-[#C9A13B]"
                onClick={() =>
                  trackPhoneClick({
                    button_name: 'contact_page_phone_card',
                    button_location: 'contact_channels_grid',
                    section_name: 'contact_page',
                    event_source: 'contact_page',
                  })
                }
              >
                <span>اتصال مباشر الآن</span>
              </Button>
            </article>

            {/* Email Channel */}
            <article className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-6 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)] flex flex-col justify-between gap-4">
              <div>
                <div className="w-11 h-11 rounded-[10px] bg-[#F7F8FB] border border-[#DFE5EC] flex items-center justify-center">
                  <NashkaIcon icon={Mail} size="md" tone="primary" />
                </div>
                <h2 className="mt-4 font-cairo text-lg font-bold text-[#2E2F7F]">
                  البريد الإلكتروني الرسمي
                </h2>
                <p className="mt-1 font-cairo text-sm text-[#4B5565] leading-relaxed">
                  لاستفسارات الشركات والمراسلات الرسمية ومتابعة الملاحظات المكتوبة
                </p>
                <p
                  dir="ltr"
                  className="mt-3 font-en text-sm sm:text-[15px] font-bold text-[#161616] break-all [unicode-bidi:isolate] text-right"
                >
                  {CONTACT_CONFIG.email}
                </p>
              </div>

              <Button
                href={`mailto:${CONTACT_CONFIG.email}`}
                variant="outline"
                size="md"
                fullWidth
                leadingIcon={Mail}
                onClick={() =>
                  trackEmailClick({
                    button_name: 'contact_page_email_card',
                    button_location: 'contact_channels_grid',
                    section_name: 'contact_page',
                    event_source: 'contact_page',
                  })
                }
              >
                <span>إرسال بريد إلكتروني</span>
              </Button>
            </article>
          </div>

          {/* Inquiry Form + Company Summary Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Quick Direct Inquiry Form */}
            <form
              onSubmit={handleInquirySubmit}
              noValidate
              className="lg:col-span-7 rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-7 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)] space-y-4 sm:space-y-5"
            >
              <div className="border-b border-[#DFE5EC] pb-4">
                <h2 className="m-0 font-cairo text-xl font-bold text-[#2E2F7F]">
                  أرسل استفسارك مباشرة
                </h2>
                <p className="mt-1 font-cairo text-sm text-[#4B5565]">
                  اكتب بياناتك ورسالتك وسيتم تجهيزها وإرسالها فورًا لفريق نشكا عبر واتساب
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <TextField
                  label="الاسم الكامل"
                  placeholder="أدخل اسمك الكامل"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  error={errors.fullName}
                  requiredMark
                />

                <TextField
                  label="رقم الهاتف أو الواتساب"
                  type="tel"
                  inputMode="tel"
                  inputDir="ltr"
                  placeholder="010XXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  error={errors.phone}
                  requiredMark
                />
              </div>

              <div className="w-full">
                <label
                  htmlFor={topicSelectId}
                  className="block font-cairo text-[14px] sm:text-[15px] font-bold text-[#161616] mb-1.5"
                >
                  موضوع الاستفسار
                </label>
                <select
                  id={topicSelectId}
                  value={topic}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTopic(e.target.value)}
                  className="w-full h-[48px] px-4 py-0 rounded-[10px] border border-[#DFE5EC] hover:border-[#2E2F7F]/45 bg-[#FFFFFF] font-cairo text-[16px] md:text-[15px] text-[#161616] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#2E2F7F]/18 focus:border-[#2E2F7F]"
                >
                  {INQUIRY_TOPIC_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <TextAreaField
                label="تفاصيل الاستفسار"
                placeholder="اكتب استفسارك حول التأشيرة السياحية أو عدد المسافرين أو موعد السفر المقترح"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                error={errors.message}
                requiredMark
              />

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  trailingIcon={Send}
                  trailingIconClassName="text-[#C9A13B]"
                >
                  <span>تجهيز الاستفسار عبر واتساب</span>
                </Button>
              </div>

              {submittedWhatsappUrl && (
                <div
                  role="status"
                  className="rounded-[12px] bg-[#E9F8F0] border border-[#16A36A]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#16A36A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-cairo text-sm font-bold text-[#161616]">
                        تم تجهيز رسالة استفسارك بنجاح
                      </p>
                      <p className="font-cairo text-xs text-[#4B5565] mt-0.5">
                        اضغط على زر فتح واتساب لإرسال رسالتك الجاهزة مباشرة لفريق نشكا
                      </p>
                    </div>
                  </div>
                  <Button
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="sm"
                    leadingIcon={MessageCircle}
                    leadingIconClassName="text-[#C9A13B]"
                  >
                    <span>فتح واتساب</span>
                  </Button>
                </div>
              )}
            </form>

            {/* Official Info & Helpful Self-Service Shortcuts */}
            <aside className="lg:col-span-5 space-y-4">
              <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-6 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)] space-y-4">
                <div className="flex items-center gap-3 border-b border-[#DFE5EC] pb-3.5">
                  <div className="w-10 h-10 rounded-[10px] bg-[#F7F8FB] border border-[#DFE5EC] flex items-center justify-center shrink-0">
                    <NashkaIcon icon={Building2} size="sm" tone="primary" />
                  </div>
                  <div>
                    <h2 className="m-0 font-cairo text-base font-bold text-[#2E2F7F]">
                      بيانات نشكا للسياحة الرسمية
                    </h2>
                    <p className="font-cairo text-xs text-[#4B5565]">
                      {CONTACT_CONFIG.brandNameAr} ·{' '}
                      <span className="font-en" dir="ltr">
                        {CONTACT_CONFIG.brandNameEn}
                      </span>
                    </p>
                  </div>
                </div>

                <ul className="space-y-2.5 font-cairo text-sm text-[#161616] m-0 p-0 list-none">
                  <li className="flex items-center justify-between gap-2 py-1.5 border-b border-[#F7F8FB]">
                    <span className="text-[#4B5565]">الخدمة الرئيسية</span>
                    <span className="font-bold text-[#2E2F7F]">
                      {VISA_SERVICE_CONFIG.serviceNameAr}
                    </span>
                  </li>
                  <li className="flex items-center justify-between gap-2 py-1.5 border-b border-[#F7F8FB]">
                    <span className="text-[#4B5565]">التكلفة المعتمدة للفرد</span>
                    <span className="font-bold tabular-nums text-[#161616]">
                      {formatEgpAmount(VISA_SERVICE_CONFIG.pricePerPersonEgp)}{' '}
                      {VISA_SERVICE_CONFIG.currencyLabelAr}
                    </span>
                  </li>
                  {CONTACT_CONFIG.commercialRegisterNo && (
                    <li className="flex items-center justify-between gap-2 py-1.5 border-b border-[#F7F8FB]">
                      <span className="text-[#4B5565]">السجل التجاري</span>
                      <span className="font-en font-bold tabular-nums" dir="ltr">
                        {CONTACT_CONFIG.commercialRegisterNo}
                      </span>
                    </li>
                  )}
                  {CONTACT_CONFIG.tourismLicenseNo && (
                    <li className="flex items-center justify-between gap-2 py-1.5">
                      <span className="text-[#4B5565]">الترخيص السياحي</span>
                      <span className="font-en font-bold tabular-nums" dir="ltr">
                        {CONTACT_CONFIG.tourismLicenseNo}
                      </span>
                    </li>
                  )}
                </ul>

                <div className="rounded-[12px] bg-[#FBF7EC] border border-[#E8D6A4] p-3.5 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#947221] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="m-0 font-cairo text-xs text-[#4B5565] leading-relaxed">
                    مراجعة مستنداتك مبدئيًا مجانية بالكامل قبل بدء الإجراءات، مع متابعة مستمرة
                    لموعد تساهيل حتى استلام التأشيرة
                  </p>
                </div>
              </div>

              {/* Quick Self-Service Links */}
              <div className="rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] p-5 sm:p-6 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)] space-y-3">
                <h2 className="m-0 font-cairo text-base font-bold text-[#2E2F7F]">
                  خدمات سريعة قد تهمك
                </h2>
                <div className="grid grid-cols-1 gap-2.5">
                  <Link
                    to="/apply"
                    onClick={() =>
                      trackCtaClick({
                        button_name: 'contact_page_go_apply',
                        button_location: 'contact_quick_links',
                        section_name: 'contact_page',
                        event_source: 'contact_page',
                        target_path: '/apply',
                      })
                    }
                    className="flex items-center justify-between gap-3 min-h-[46px] px-4 py-3 rounded-[10px] bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] font-cairo text-sm font-bold transition-colors"
                  >
                    <span>ابدأ تقديم طلب التأشيرة الآن</span>
                    <ArrowLeft className="w-4 h-4 text-[#C9A13B] shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    to="/track"
                    className="flex items-center justify-between gap-3 min-h-[46px] px-4 py-3 rounded-[10px] border border-[#DFE5EC] bg-[#F7F8FB] hover:border-[#C9A13B] text-[#2E2F7F] font-cairo text-sm font-bold transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FileSearch className="w-4 h-4 text-[#947221] shrink-0" aria-hidden="true" />
                      <span>متابعة حالة طلب قائم</span>
                    </span>
                    <ArrowLeft className="w-4 h-4 text-[#947221] shrink-0" aria-hidden="true" />
                  </Link>

                  <Link
                    to="/faq"
                    className="flex items-center justify-between gap-3 min-h-[46px] px-4 py-3 rounded-[10px] border border-[#DFE5EC] bg-[#F7F8FB] hover:border-[#C9A13B] text-[#2E2F7F] font-cairo text-sm font-bold transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-[#947221] shrink-0" aria-hidden="true" />
                      <span>تصفح الأسئلة الشائعة</span>
                    </span>
                    <ArrowLeft className="w-4 h-4 text-[#947221] shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </CustomerLayout>
  );
}
