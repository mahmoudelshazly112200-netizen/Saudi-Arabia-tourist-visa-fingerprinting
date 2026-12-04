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
      <section className="bg-[#FFFFFF] text-[#161616] py-4 sm:py-8 border-b border-[#DFE5EC]">
        <div className="w-full max-w-[960px] mx-auto px-[16px] md:px-[24px]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
            <h1 className="m-0 font-cairo text-[21px] sm:text-[28px] lg:text-[32px] font-extrabold leading-tight text-[#2E2F7F]">
              متابعة حالة طلب التأشيرة السياحية
            </h1>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 font-cairo text-[13.5px] font-bold text-[#2E2F7F] hover:text-[#947221] min-h-[44px] px-2.5 -mx-2.5 rounded-[10px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
            >
              <NashkaIcon icon={ArrowRight} size="sm" tone="inherit" />
              <span>العودة إلى الصفحة الرئيسية</span>
            </Link>
          </div>
          <p className="mt-1.5 sm:mt-2 font-cairo text-[13.5px] sm:text-[15.5px] font-medium text-[#4B5565] leading-relaxed md:max-w-2xl">
            أدخل رقم الطلب المرجعي المؤكد ورقم الهاتف المسجل للاستعلام المباشر عن حالة مراجعة ملفك
            ومستنداتك لدى نشكا للسياحة
          </p>
        </div>
      </section>

      <section className="py-5 sm:py-10 lg:py-12 bg-[#F7F8FB]">
        <div className="w-full max-w-[960px] mx-auto px-[16px] md:px-[24px] space-y-5 md:space-y-6">
          <form
            onSubmit={handleTrackSubmit}
            noValidate
            className="bg-[#FFFFFF] rounded-[16px] border border-[#DFE5EC] p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-[0_2px_10px_-6px_rgba(22,22,22,0.05)]"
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
                className="rounded-[12px] border border-[#DC3545]/35 bg-[#FDECEE] p-4 flex items-start gap-2.5 font-cairo text-sm font-medium text-[#DC3545]"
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
              className="bg-[#FFFFFF] rounded-[16px] border border-[#E8D6A4] p-5 sm:p-8 space-y-6 shadow-[0_6px_20px_-10px_rgba(46,47,127,0.1)]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#DFE5EC]">
                <div>
                  <span className="font-cairo text-xs font-semibold text-[#4B5565] block">
                    رقم المرجع الرسمي
                  </span>
                  <h2
                    className="m-0 text-[20px] sm:text-[24px] font-extrabold text-[#2E2F7F] font-en tabular-nums text-right mt-0.5"
                    dir="ltr"
                  >
                    {trackingResult.referenceId}
                  </h2>
                </div>
                <ApplicationStatusBadge
                  status={trackingResult.status as ApplicationRecordStatus}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-cairo text-sm">
                <div className="p-4 rounded-[12px] bg-[#F7F8FB] border border-[#DFE5EC]">
                  <span className="text-xs text-[#4B5565] block">اسم المتقدم</span>
                  <span className="font-bold text-[#161616] block mt-1">
                    {trackingResult.fullName}
                  </span>
                </div>
                <div className="p-4 rounded-[12px] bg-[#F7F8FB] border border-[#DFE5EC]">
                  <span className="text-xs text-[#4B5565] block">تاريخ السفر المتوقع</span>
                  <span className="font-bold text-[#161616] font-en tabular-nums block text-right mt-1" dir="ltr">
                    {trackingResult.expectedTravelDate}
                  </span>
                </div>
                <div className="p-4 rounded-[12px] bg-[#F7F8FB] border border-[#DFE5EC]">
                  <span className="text-xs text-[#4B5565] block">الأفراد وإجمالي الباقة</span>
                  <span className="font-bold text-[#2E2F7F] tabular-nums block mt-1">
                    {formatApplicantsLabel(trackingResult.applicantsCount)} ·{' '}
                    {formatEgpAmount(trackingResult.totalAmountEgp)} ج.م
                  </span>
                </div>
              </div>

              <div>
                <h3 className="m-0 font-cairo text-sm font-bold text-[#161616] mb-3 flex items-center gap-2">
                  <NashkaIcon icon={FileCheck2} size="sm" tone="gold" />
                  <span>حالة فحص المستندات المرفوعة</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {trackingResult.documents.map((doc) => (
                    <div
                      key={doc.type}
                      className="p-3.5 rounded-[12px] border border-[#DFE5EC] space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-cairo text-sm font-semibold text-[#161616]">{doc.labelAr}</span>
                        <DocumentStatusBadge
                          status={doc.verificationStatus as DocumentVerificationStatus}
                        />
                      </div>
                      {doc.replacementReason && (
                        <p className="m-0 font-cairo text-xs text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-[8px] px-2.5 py-1.5 leading-relaxed">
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
