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
          className="fixed bottom-0 inset-x-0 md:bottom-3 md:inset-x-6 md:max-w-5xl md:mx-auto z-[55] rounded-none md:rounded-[14px] bg-[#FFFFFF]/98 backdrop-blur-md border-t border-x-0 md:border border-[#DFE5EC] shadow-[0_-8px_24px_-12px_rgba(27,28,84,0.18)] md:shadow-[0_14px_32px_-12px_rgba(27,28,84,0.18)] px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-3 text-right font-cairo"
        >
          <div className="flex flex-row items-center justify-between gap-2 md:gap-4">
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <div className="hidden md:flex shrink-0">
                <NashkaIconBox icon={Shield} size="sm" tone="gold" iconTone="primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] sm:text-xs md:text-[13px] font-semibold text-[#4B5565] leading-tight">
                  <span className="md:hidden block truncate">قياس اختياري للخصوصية</span>
                  <span className="hidden md:inline">
                    <strong className="font-bold text-[#2E2F7F] ml-1.5">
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
                leadingIconClassName="text-[#C9A13B] hidden sm:inline-block"
                className="min-h-[44px] md:min-h-[38px] px-3 text-[12px] md:text-[13px]"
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
                className="min-h-[44px] md:min-h-[38px] px-2.5 sm:px-3 bg-[#F7F8FB] text-[#161616] text-[12px] md:text-[13px]"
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
                aria-label="تخصيص تفضيلات الخصوصية"
                className="min-h-[44px] min-w-[44px] md:min-h-[38px] px-2 sm:px-3 text-[#2E2F7F] text-[12px] md:text-[13px]"
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0 sm:hidden" aria-hidden="true" />
                <span className="hidden sm:inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>تخصيص</span>
                </span>
              </Button>
            </div>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 font-cairo"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nashka-consent-modal-title"
          data-testid="consent-preferences-modal"
        >
          <div
            className="fixed inset-0 bg-[#1B1C54]/50 backdrop-blur-[2px]"
            onClick={() => setModalOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 w-full max-w-lg rounded-[16px] bg-[#FFFFFF] border border-[#DFE5EC] shadow-2xl p-5 sm:p-6 space-y-5 text-right max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#DFE5EC]">
              <div className="flex items-center gap-2.5">
                <NashkaIconBox icon={Shield} size="sm" tone="gold" iconTone="primary" />
                <div>
                  <h2
                    id="nashka-consent-modal-title"
                    className="text-base sm:text-lg font-bold text-[#2E2F7F]"
                  >
                    إدارة تفضيلات الخصوصية والتتبع
                  </h2>
                  <p className="text-xs text-[#4B5565]">
                    تحكّم في أدوات التحليل والقياس الإعلاني الاختيارية في أي وقت
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="إغلاق نافذة التفضيلات"
                className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-[10px] border border-[#DFE5EC] text-[#4B5565] hover:text-[#161616] hover:bg-[#F7F8FB] flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
              >
                <NashkaIcon icon={X} size="sm" tone="muted" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Necessary Cookies */}
              <div className="rounded-[12px] border border-[#DFE5EC] bg-[#F7F8FB] p-3.5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#161616]">الضرورية لتشغيل المنصة</p>
                  <p className="mt-0.5 text-xs text-[#4B5565] leading-relaxed">
                    مطلوبة لاستقرار التصفح وحفظ تفضيلات الخصوصية وتأمين إرسال طلب التأشيرة
                  </p>
                </div>
                <span className="text-[12px] font-bold text-[#947221] shrink-0 whitespace-nowrap pt-0.5">
                  مفعّلة دائماً
                </span>
              </div>

              {/* Analytics Category */}
              <label className="rounded-[12px] border border-[#DFE5EC] bg-[#FFFFFF] hover:border-[#2E2F7F]/40 p-3.5 flex items-start justify-between gap-3 cursor-pointer transition-colors">
                <div>
                  <span className="block text-sm font-bold text-[#161616]">
                    تحليلات الأداء والزيارات (GA4)
                  </span>
                  <span className="block mt-0.5 text-xs text-[#4B5565] leading-relaxed">
                    تساعدنا في فهم أداء الصفحات وخطوات التقديم دون جمع أي بيانات شخصية
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#2E2F7F] shrink-0 cursor-pointer"
                />
              </label>

              {/* Marketing / Attribution Category */}
              <label className="rounded-[12px] border border-[#DFE5EC] bg-[#FFFFFF] hover:border-[#2E2F7F]/40 p-3.5 flex items-start justify-between gap-3 cursor-pointer transition-colors">
                <div>
                  <span className="block text-sm font-bold text-[#161616]">
                    قياس الحملات والتحويلات (Meta)
                  </span>
                  <span className="block mt-0.5 text-xs text-[#4B5565] leading-relaxed">
                    تتيح قياس فاعلية الإعلانات والتحويلات المؤكدة عبر أحداث مجمّعة وخالية من
                    البيانات الحساسة
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={draftMarketing}
                  onChange={(e) => setDraftMarketing(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#2E2F7F] shrink-0 cursor-pointer"
                />
              </label>
            </div>

            {consent.updatedAtIso && (
              <p className="text-[11px] text-[#647084] tabular-nums">
                آخر تحديث لتفضيلاتك:{' '}
                <span className="font-en" dir="ltr">
                  {consent.updatedAtIso}
                </span>
              </p>
            )}

            <div className="pt-3.5 border-t border-[#DFE5EC] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleRejectOptional}
                  className="flex-1 sm:flex-none bg-[#F7F8FB] text-[#161616]"
                >
                  رفض الاختيارية
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleAcceptAll}
                  className="flex-1 sm:flex-none"
                >
                  قبول الكل
                </Button>
              </div>

              <Button
                type="button"
                variant="primary"
                size="sm"
                data-testid="consent-save-custom"
                onClick={handleSaveCustom}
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
