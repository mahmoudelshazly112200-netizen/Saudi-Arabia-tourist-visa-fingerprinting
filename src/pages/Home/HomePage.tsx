import React from 'react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { NashkaFlowDivider } from '../../components/layout/NashkaFlowDivider';
import { HeroSection } from '../../sections/Hero/HeroSection';
import { WhyNashkaSection } from '../../sections/Features/WhyNashkaSection';
import { VisaBenefitsSection } from '../../sections/Benefits/VisaBenefitsSection';
import { VisaDetailsSection } from '../../sections/VisaDetails/VisaDetailsSection';
import { PricingSection } from '../../sections/Pricing/PricingSection';
import { JourneySection } from '../../sections/Journey/JourneySection';
import { RequiredDocumentsSection } from '../../sections/Documents/RequiredDocumentsSection';
import { ApplicationStepsSection } from '../../sections/Steps/ApplicationStepsSection';
import { FaqSection } from '../../sections/FAQ/FaqSection';
import { FinalCtaSection } from '../../sections/CTA/FinalCtaSection';
import { usePageMeta } from '../../hooks/usePageMeta';

export function HomePage() {
  usePageMeta({
    title: 'Nashka Saudi Tourist Visa Platform — نشكا للسياحة | التأشيرة السياحية السعودية',
    description:
      'تقديم إلكتروني متكامل على التأشيرة السياحية السعودية عبر شركة نشكا للسياحة بسعر 7,900 جنيه للفرد شامل مراجعة المستندات وحجز موعد البصمة والمتابعة حتى الإصدار',
    robots: 'index, follow',
    canonicalPath: '/',
  });

  return (
    <CustomerLayout>
      <div className="nashka-flow-page">
        {/* SECTION 02 */}
        <HeroSection />

        {/* SECTION 03 */}
        <WhyNashkaSection />
        <NashkaFlowDivider variant="royal-wave" fromColor="#F4F8FC" toColor="#FFFFFF" />

        {/* SECTION 04 */}
        <VisaBenefitsSection />
        <NashkaFlowDivider variant="flight-trail" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* SECTION 05 */}
        <VisaDetailsSection />
        <NashkaFlowDivider variant="horizon-skyline" fromColor="#F4F8FC" toColor="#FFFFFF" />

        {/* SECTION 06 */}
        <PricingSection />
        <NashkaFlowDivider variant="golden-arc" fromColor="#FFFFFF" toColor="#f3f7fc" mirror />

        {/* SECTION 07 */}
        <JourneySection />
        <NashkaFlowDivider variant="royal-wave" fromColor="#f7faff" toColor="#FFFFFF" mirror />

        {/* SECTION 08 */}
        <RequiredDocumentsSection />
        <NashkaFlowDivider variant="flight-trail" fromColor="#FFFFFF" toColor="#F4F8FC" mirror />

        {/* SECTION 09 */}
        <ApplicationStepsSection />
        <NashkaFlowDivider variant="horizon-skyline" fromColor="#F4F8FC" toColor="#FFFFFF" mirror />

        {/* SECTION 10 */}
        <FaqSection />
        <NashkaFlowDivider variant="golden-arc" fromColor="#FFFFFF" toColor="#F4F8FC" />

        {/* SECTION 11 */}
        <FinalCtaSection />
        <NashkaFlowDivider variant="royal-wave" fromColor="#F4F8FC" toColor="#13186D" />
      </div>
    </CustomerLayout>
  );
}
