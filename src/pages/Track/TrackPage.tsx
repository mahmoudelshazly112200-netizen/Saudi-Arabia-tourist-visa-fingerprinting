import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, FileCheck2, Search } from 'lucide-react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { TextField } from '../../components/ui/FormControls';
import { Button } from '../../components/ui/Button';
import { NashkaIcon } from '../../components/ui/NashkaIcon';
import {
  ApplicationStatusBadge,
  DocumentStatusBadge,
} from '../../components/ui/StatusBadge';
import { queryApplicationTracking } from '../../services/applicationService';
import { TrackingResultData } from '../../types/visa';
import {
  ApplicationRecordStatus,
  DocumentVerificationStatus,
} from '../../types/admin';
import { formatApplicantsLabel, formatEgpAmount } from '../../utils/formatters';
import { usePageMeta } from '../../hooks/usePageMeta';

export function TrackPage() {
  usePageMeta({
    title: 'متابعة حالة طلب التأشيرة | نشكا للسياحة',
    description:
      'استعلم عن حالة طلب التأشيرة السياحية السعودية ومراجعة مستنداتك لدى نشكا للسياحة باستخدام رقم الطلب المرجعي ورقم الهاتف',
    robots: 'noindex, follow',
  });

  const [searchParams] = useSearchParams();
  const initialRef = searchParams.get('ref') || '';
  const initialPhone = searchParams.get('phone') || '';

  const [referenceCode, setReferenceCode] = useState(initialRef);
  const [phoneNumber, setPhoneNumber] = useState(initialPhone);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [trackingResult, setTrackingResult] = useState<TrackingResultData | null>(null);

  const executeLookup = useCallback(async (refVal: string, phoneVal: string) => {
    if (!refVal.trim() || !phoneVal.trim()) {
      setErrorMsg('يرجى إدخال رقم الطلب المرجعي ورقم الهاتف المسجل بالطلب للمتابعة');
      setTrackingResult(null);
      return;
    }

    setIsLoading(true);
    setErrorMsg('');
    const res = await queryApplicationTracking(refVal, phoneVal);
    setIsLoading(false);

    if (res.ok === false) {
      setTrackingResult(null);
      setErrorMsg(res.error);
      return;
    }

    setTrackingResult(res.tracking);
  }, []);

  useEffect(() => {
    if (initialRef && initialPhone) {
      void executeLookup(initialRef, initialPhone);
    }
  }, [initialRef, initialPhone, executeLookup]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void executeLookup(referenceCode, phoneNumber);
  };

  return (
    <CustomerLayout>
      <section className="bg-gradient-to-b from-[#FFFFFF] to-[#F7FAFE] text-[#17213B] py-4 sm:py-6 border-b border-[#E8EDF4]">
        <div className="w-full max-w-[960px] mx-auto px-[var(--page-outer-px)] sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h1 className="text-[20px] sm:text-[26px] lg:text-[28px] font-extrabold leading-tight text-[#161A8D]">
              متابعة حالة طلب التأشيرة السياحية
            </h1>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[length:var(--text-caption)] font-bold text-[#004AAD] hover:text-[#161A8D] min-h-[38px] px-2 -mx-2 rounded-[var(--radius-btn)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
            >
              <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
              <span>العودة إلى الصفحة الرئيسية</span>
            </Link>
          </div>
          <p className="mt-1.5 text-[13px] sm:text-[15px] font-normal text-[#525E73] leading-relaxed md:max-w-2xl">
            أدخل رقم الطلب المرجعي المؤكد ورقم الهاتف المسجل للاستعلام المباشر عن حالة مراجعة ملفك
            ومستنداتك لدى نشكا للسياحة
          </p>
        </div>
      </section>

      <section className="py-4 sm:py-10 lg:py-12 bg-[#F3F7FC]">
        <div className="w-full max-w-[960px] mx-auto px-[var(--page-outer-px)] sm:px-6 space-y-4 md:space-y-6">
          <form
            onSubmit={handleTrackSubmit}
            noValidate
            className="bg-white rounded-2xl border border-[#E6ECF4] p-4 sm:p-7 space-y-5 shadow-[var(--shadow-card)]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <TextField
                label="رقم الطلب المرجعي"
                placeholder="مثال: NSK-2026-123456"
                inputDir="ltr"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                requiredMark
              />

              <TextField
                label="رقم الهاتف المسجل بالطلب"
                type="tel"
                inputMode="tel"
                inputDir="ltr"
                placeholder="010XXXXXXXX"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                requiredMark
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl border border-[#DC3545]/35 bg-[#FDECEE] p-4 flex items-start gap-2.5 text-sm font-medium text-[#DC3545]"
              >
                <NashkaIcon icon={AlertCircle} size="sm" tone="destructive" className="mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              isLoading={isLoading}
              leadingIcon={Search}
              className="w-full sm:w-auto"
            >
              <span>{isLoading ? 'جاري البحث...' : 'استعلام عن حالة الطلب'}</span>
            </Button>
          </form>

          {/* Tracking Result Card */}
          {trackingResult && (
            <section
              data-testid="tracking-result-card"
              aria-live="polite"
              className="bg-white rounded-2xl border border-[#C5E5FF] p-4 sm:p-8 space-y-6 shadow-[var(--shadow-card)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#E6ECF4]">
                <div>
                  <span className="text-[length:var(--text-caption)] font-medium text-[#525E73] block">
                    رقم المرجع الرسمي
                  </span>
                  <h2
                    className="text-[length:var(--text-h3)] font-bold text-[#171C91] font-en tabular-nums text-right mt-0.5"
                    dir="ltr"
                  >
                    {trackingResult.referenceId}
                  </h2>
                </div>
                <ApplicationStatusBadge
                  status={trackingResult.status as ApplicationRecordStatus}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-[#F3F7FC] border border-[#E6ECF4]">
                  <span className="text-xs text-[#525E73] block">اسم المتقدم</span>
                  <span className="font-bold text-[#17213B] block mt-1">
                    {trackingResult.fullName}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#F3F7FC] border border-[#E6ECF4]">
                  <span className="text-xs text-[#525E73] block">تاريخ السفر المتوقع</span>
                  <span className="font-bold text-[#17213B] font-en tabular-nums block text-right mt-1" dir="ltr">
                    {trackingResult.expectedTravelDate}
                  </span>
                </div>
                <div className="p-4 rounded-xl bg-[#F3F7FC] border border-[#E6ECF4]">
                  <span className="text-xs text-[#525E73] block">الأفراد وإجمالي الباقة</span>
                  <span className="font-bold text-[#171C91] tabular-nums block mt-1">
                    {formatApplicantsLabel(trackingResult.applicantsCount)} ·{' '}
                    {formatEgpAmount(trackingResult.totalAmountEgp)} ج.م
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#17213B] mb-3 flex items-center gap-2">
                  <NashkaIcon icon={FileCheck2} size="sm" tone="gold" />
                  <span>حالة فحص المستندات المرفوعة</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trackingResult.documents.map((doc) => (
                    <div
                      key={doc.type}
                      className="p-3.5 rounded-xl border border-[#E6ECF4] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-semibold text-[#17213B]">{doc.labelAr}</span>
                        <DocumentStatusBadge
                          status={doc.verificationStatus as DocumentVerificationStatus}
                        />
                      </div>
                      {doc.replacementReason && (
                        <p className="text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-2.5 py-1.5 leading-relaxed">
                          سبب طلب الاستبدال: {doc.replacementReason}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </div>
      </section>
    </CustomerLayout>
  );
}
