import React, { useEffect, useState } from 'react';
import { Check, Shield, SlidersHorizontal, X } from 'lucide-react';
import { TRACKING_CONFIG } from '../../tracking/config';
import { Button } from '../ui/Button';
import { NashkaIcon, NashkaIconBox } from '../ui/NashkaIcon';
import {
  acceptAllConsent,
  ConsentState,
  getConsentState,
  rejectOptionalConsent,
  saveCustomConsent,
  subscribeConsent,
  subscribeConsentPreferencesModal,
} from '../../tracking/consentManager';
import { handleTrackingConsentUpdated } from '../../tracking/trackingManager';

export function ConsentBanner() {
  const [consent, setConsent] = useState<ConsentState>(() => getConsentState());
  const [modalOpen, setModalOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState<boolean>(consent.analytics);
  const [draftMarketing, setDraftMarketing] = useState<boolean>(consent.marketing);

  useEffect(() => {
    const unsubConsent = subscribeConsent((nextState) => {
      setConsent(nextState);
      setDraftAnalytics(nextState.analytics);
      setDraftMarketing(nextState.marketing);
      handleTrackingConsentUpdated(nextState);
    });

    const unsubModal = subscribeConsentPreferencesModal((shouldOpen) => {
      if (shouldOpen) {
        const current = getConsentState();
        setDraftAnalytics(current.analytics);
        setDraftMarketing(current.marketing);
        setModalOpen(true);
      }
    });

    return () => {
      unsubConsent();
      unsubModal();
    };
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  if (!TRACKING_CONFIG.TRACKING_ENABLED || !TRACKING_CONFIG.CONSENT_REQUIRED) {
    return null;
  }

  const showInitialBanner = consent.decision === 'pending' && !modalOpen;

  const handleAcceptAll = () => {
    acceptAllConsent();
    setModalOpen(false);
  };

  const handleRejectOptional = () => {
    rejectOptionalConsent();
    setModalOpen(false);
  };

  const handleSaveCustom = () => {
    saveCustomConsent({
      analytics: draftAnalytics,
      marketing: draftMarketing,
    });
    setModalOpen(false);
  };

  return (
    <>
      {showInitialBanner && (
        <aside
          aria-label="إعدادات الخصوصية والتتبع"
          data-testid="consent-banner"
          className="fixed bottom-0 inset-x-0 md:bottom-2.5 md:inset-x-6 md:max-w-5xl md:mx-auto z-[55] rounded-none md:rounded-2xl bg-white/98 backdrop-blur-md border-t border-x-0 md:border border-[#E8EDF4] shadow-[0_-10px_28px_-14px_rgba(16,20,95,0.2)] md:shadow-[0_14px_34px_-12px_rgba(16,20,95,0.2)] px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 text-right"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1.5 md:gap-4">
            <div className="flex items-center gap-2.5 min-w-0 flex-1">
              <div className="hidden md:flex shrink-0">
                <NashkaIconBox icon={Shield} size="sm" tone="gold" iconTone="primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11.5px] sm:text-xs md:text-[13px] font-medium text-[#525E73] leading-snug">
                  <span className="md:hidden">نستخدم قياسًا اختياريًا لتحسين تجربتك دون بيانات شخصية</span>
                  <span className="hidden md:inline">
                    <strong className="font-heading font-bold text-[#161A8D] ml-1.5">
                      الخصوصية وقياس الأداء:
                    </strong>
                    نستخدم أدوات قياس اختيارية لتحسين تجربتك دون جمع أي بيانات شخصية أو مستندات من نموذج الطلب
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Button
                type="button"
                variant="primary"
                size="sm"
                data-testid="consent-accept-all"
                onClick={handleAcceptAll}
                leadingIcon={Check}
                leadingIconClassName="text-[#D6AD55]"
                className="flex-1 md:flex-none min-h-[36px] md:min-h-[38px] px-2.5 sm:px-3 text-[12px] md:text-[13px]"
              >
                <span className="sm:hidden">موافقة</span>
                <span className="hidden sm:inline">موافقة على الكل</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                data-testid="consent-reject-optional"
                onClick={handleRejectOptional}
                className="flex-1 md:flex-none min-h-[36px] md:min-h-[38px] px-2.5 sm:px-3 bg-[#F4F8FC] text-[#0B0B0D] text-[12px] md:text-[13px]"
              >
                <span className="sm:hidden">رفض</span>
                <span className="hidden sm:inline">رفض الاختيارية</span>
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="sm"
                data-testid="consent-customize"
                onClick={() => {
                  setDraftAnalytics(consent.analytics);
                  setDraftMarketing(consent.marketing);
                  setModalOpen(true);
                }}
                leadingIcon={SlidersHorizontal}
                className="min-h-[36px] md:min-h-[38px] px-2 sm:px-3 text-[#161A8D] text-[12px] md:text-[13px]"
              >
                <span>تخصيص</span>
              </Button>
            </div>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nashka-consent-modal-title"
          data-testid="consent-preferences-modal"
        >
          <div
            className="fixed inset-0 bg-[#10145F]/50 backdrop-blur-[2px]"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white border border-[#E6ECF4] shadow-2xl p-5 sm:p-6 space-y-5 text-right max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E8EDF4]">
              <div className="flex items-center gap-2.5">
                <NashkaIconBox icon={Shield} size="sm" tone="gold" iconTone="primary" />
                <div>
                  <h2
                    id="nashka-consent-modal-title"
                    className="text-base sm:text-lg font-bold text-[#161A8D]"
                  >
                    إدارة تفضيلات الخصوصية والتتبع
                  </h2>
                  <p className="text-xs text-[#525E73]">
                    تحكّم في أدوات التحليل والقياس الإعلاني الاختيارية في أي وقت
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="إغلاق نافذة التفضيلات"
                className="w-11 h-11 md:w-9 md:h-9 rounded-[var(--radius-btn)] border border-[#E8EDF4] text-[#525E73] hover:text-[#0B0B0D] hover:bg-[#F4F8FC] flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
              >
                <NashkaIcon icon={X} size="sm" tone="muted" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Necessary Cookies */}
              <div className="rounded-xl border border-[#E6ECF4] bg-[#F3F7FC] p-3.5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#17213B]">الضرورية لتشغيل المنصة</p>
                  <p className="mt-0.5 text-xs text-[#525E73] leading-relaxed">
                    مطلوبة لاستقرار التصفح وحفظ تفضيلات الخصوصية وتأمين إرسال طلب التأشيرة
                  </p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-white border border-[#E6ECF4] text-[#171C91] shrink-0">
                  مفعّلة دائماً
                </span>
              </div>

              {/* Analytics Category */}
              <label className="rounded-xl border border-[#E6ECF4] bg-white hover:border-[#C5E5FF] p-3.5 flex items-start justify-between gap-3 cursor-pointer transition-colors">
                <div>
                  <span className="block text-sm font-bold text-[#17213B]">
                    تحليلات الأداء والزيارات (GA4)
                  </span>
                  <span className="block mt-0.5 text-xs text-[#525E73] leading-relaxed">
                    تساعدنا في فهم أداء الصفحات وخطوات التقديم دون جمع أي بيانات شخصية
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#171C91] shrink-0 cursor-pointer"
                />
              </label>

              {/* Marketing / Attribution Category */}
              <label className="rounded-xl border border-[#E6ECF4] bg-white hover:border-[#C5E5FF] p-3.5 flex items-start justify-between gap-3 cursor-pointer transition-colors">
                <div>
                  <span className="block text-sm font-bold text-[#17213B]">
                    قياس الحملات والتحويلات (Meta)
                  </span>
                  <span className="block mt-0.5 text-xs text-[#525E73] leading-relaxed">
                    تتيح قياس فاعلية الإعلانات والتحويلات المؤكدة عبر أحداث مجمّعة وخالية من
                    البيانات الحساسة
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={draftMarketing}
                  onChange={(e) => setDraftMarketing(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#171C91] shrink-0 cursor-pointer"
                />
              </label>
            </div>

            {consent.updatedAtIso && (
              <p className="text-[11px] text-[#525E73] tabular-nums">
                آخر تحديث لتفضيلاتك:{' '}
                <span className="font-en" dir="ltr">
                  {consent.updatedAtIso}
                </span>
              </p>
            )}

            <div className="pt-3 border-t border-[#E8EDF4] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleRejectOptional}
                  className="flex-1 sm:flex-none bg-[#F4F8FC] text-[#0B0B0D] text-[13px]"
                >
                  رفض الاختيارية
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="md"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none text-[13px]"
                >
                  قبول الكل
                </Button>
              </div>

              <Button
                type="button"
                variant="primary"
                size="md"
                data-testid="consent-save-custom"
                onClick={handleSaveCustom}
                className="text-[13px]"
              >
                حفظ الاختيارات
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
