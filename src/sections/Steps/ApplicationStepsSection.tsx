import React from 'react';
import { Fingerprint } from 'lucide-react';
import { APPLICATION_STEPS, BIOMETRIC_REQUIREMENT_CALLOUT } from '../../constants/content';
import { SectionHeader } from '../../components/common/SectionHeader';
import { NashkaStepCard } from '../../components/ui/NashkaStepCard';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import {
  BiometricGateGlyph,
  ReviewProcessGlyph,
  SubmitRequestGlyph,
  VisaIssuedGlyph,
} from '../../components/ui/NashkaCardIcons';

const STEP_ICONS = [
  SubmitRequestGlyph,
  BiometricGateGlyph,
  ReviewProcessGlyph,
  VisaIssuedGlyph,
] as const;

export function ApplicationStepsSection() {
  return (
    <section
      id="steps"
      dir="rtl"
      className="nashka-section bg-[#F3F7FC] border-b border-[#E6ECF4]"
    >
      <div className="nashka-shell-container">
        <NashkaReveal>
          <SectionHeader
            kicker="رحلتك تبدأ بخطوات بسيطة"
            title="خطوات التقديم"
            description="نتولى إجراءات طلبك بعناية، من استلام المستندات حتى صدور التأشيرة"
            mobileDescription="نتابع طلبك من استلام المستندات حتى النتيجة"
            align="center"
          />
        </NashkaReveal>

        <NashkaReveal delay={0.05}>
          <ol className="grid grid-cols-2 lg:grid-cols-4 auto-rows-fr gap-2.5 sm:gap-4 lg:gap-5 items-stretch w-full">
            {APPLICATION_STEPS.map((step, idx) => {
              const StepIcon = STEP_ICONS[idx] || VisaIssuedGlyph;

              return (
                <li key={step.stepNumber} className="flex">
                  <NashkaStepCard
                    icon={StepIcon}
                    stepNumber={step.stepNumber}
                    title={step.title}
                    description={step.description}
                    className="w-full"
                  />
                </li>
              );
            })}
          </ol>
        </NashkaReveal>

        {/* Full-Width Biometric Notice Aligned With Full-Width Steps Grid */}
        <NashkaReveal delay={0.08} className="mt-4 sm:mt-6 lg:mt-7">
          <aside
            aria-labelledby="biometric-mandatory-heading"
            data-testid="steps-biometric-notice"
            className="relative w-full overflow-hidden rounded-[20px] bg-white border border-[#C5E5FF] shadow-[0_6px_20px_-14px_rgba(22,26,141,0.10)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-l from-transparent via-[#D6AD55]/75 to-transparent"
            />

            <div className="px-3.5 py-4 sm:px-8 sm:py-6 flex flex-col items-stretch sm:items-center text-right sm:text-center gap-2 sm:gap-2.5">
              <div className="flex items-center gap-2.5 sm:flex-col sm:gap-2.5">
                <div
                  aria-hidden="true"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#EEF5FE] border border-[#C5E5FF] flex items-center justify-center shrink-0"
                >
                  <Fingerprint className="w-5 h-5 sm:w-6 sm:h-6 text-[#161A8D]" strokeWidth={1.8} />
                </div>

                <h3
                  id="biometric-mandatory-heading"
                  className="font-heading text-lg sm:text-xl font-extrabold text-[#161A8D] leading-snug"
                >
                  {BIOMETRIC_REQUIREMENT_CALLOUT.title}
                </h3>
              </div>

              <p className="font-body w-full text-[13.5px] sm:text-[length:var(--text-body)] font-medium text-[#475569] leading-relaxed sm:max-w-2xl sm:mx-auto">
                {BIOMETRIC_REQUIREMENT_CALLOUT.description}
              </p>
            </div>
          </aside>
        </NashkaReveal>
      </div>
    </section>
  );
}
