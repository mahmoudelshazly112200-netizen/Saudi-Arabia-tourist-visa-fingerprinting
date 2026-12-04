import React from 'react';
import { CustomerLayout } from '../../components/layout/CustomerLayout';
import { HeroSection } from '../../sections/Hero/HeroSection';
import { WhyNashkaSection } from '../../sections/Features/WhyNashkaSection';
import { VisaBenefitsSection } from '../../sections/Benefits/VisaBenefitsSection';
import { VisaDetailsSection } from '../../sections/VisaDetails/VisaDetailsSection';
import { PricingSection } from '../../sections/Pricing/PricingSection';
import { JourneySection } from '../../sections/Journey/JourneySection';
import { RequiredDocumentsSection } from '../../sections/Documents/RequiredDocumentsSection';
import { ApplicationStepsSection } from '../../sections/Steps/ApplicationStepsSection';
import { TestimonialsSection } from '../../sections/Testimonials/TestimonialsSection';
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
      <div>
        {/* SECTION 01: Hero & Trust Rail */}
        <HeroSection />

        {/* SECTION 02: Why Nashka */}
        <WhyNashkaSection />

        {/* SECTION 03: Visa Benefits */}
        <VisaBenefitsSection />

        {/* SECTION 04: Visa Details & Biometric Callout */}
        <VisaDetailsSection />

        {/* SECTION 05: Pricing & Fees */}
        <PricingSection />

        {/* SECTION 06: Saudi Tourist Destinations */}
        <JourneySection />

        {/* SECTION 07: Required Documents */}
        <RequiredDocumentsSection />

        {/* SECTION 08: Application Steps */}
        <ApplicationStepsSection />

        {/* SECTION 09: Customer Reviews */}
        <TestimonialsSection />

        {/* SECTION 10: FAQ */}
        <FaqSection />

        {/* SECTION 11: Final Conversion CTA */}
        <FinalCtaSection />
      </div>
    </CustomerLayout>
  );
}
