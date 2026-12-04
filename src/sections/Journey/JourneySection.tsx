import React from 'react';
import { GENERATED_IMAGES } from '../../constants/content';
import { ResilientImage } from '../../components/ui/ResilientImage';
import { NashkaReveal } from '../../components/ui/NashkaReveal';

const TRAVEL_DESTINATIONS = [
  {
    id: 'dest-riyadh',
    city: 'الرياض',
    imageUrl: GENERATED_IMAGES.riyadhSkyline,
    focalClass: 'object-[38%_38%]',
    isLead: true,
  },
  {
    id: 'dest-jeddah',
    city: 'جدة',
    imageUrl: GENERATED_IMAGES.jeddahEvents,
    focalClass: 'object-[56%_42%]',
    isLead: false,
  },
  {
    id: 'dest-alula',
    city: 'العُلا',
    imageUrl: GENERATED_IMAGES.alulaRocks,
    focalClass: 'object-[50%_44%]',
    isLead: false,
  },
  {
    id: 'dest-makkah',
    city: 'مكة المكرمة',
    imageUrl: GENERATED_IMAGES.makkahHaram,
    focalClass: 'object-[48%_36%]',
    isLead: false,
  },
  {
    id: 'dest-madinah',
    city: 'المدينة المنورة',
    imageUrl: GENERATED_IMAGES.madinahMosque,
    focalClass: 'object-[44%_38%]',
    isLead: false,
  },
] as const;

export function JourneySection() {
  return (
    <section
      id="journey"
      dir="rtl"
      aria-labelledby="journey-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#F7F8FB] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="journey-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            اكتشف المملكة
          </h2>
        </NashkaReveal>

        {/* Asymmetric Bento Grid */}
        <NashkaReveal delay={0.04}>
          <div
            data-testid="journey-bento-grid"
            className="grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-[240px_240px] xl:grid-rows-[272px_272px] gap-[10px] sm:gap-[12px] md:gap-[16px] lg:gap-[24px]"
          >
            {TRAVEL_DESTINATIONS.map((dest) => (
              <figure
                key={dest.id}
                className={[
                  '[container-type:inline-size] group relative m-0 overflow-hidden bg-[#1B1C54] rounded-[16px] border border-[#DFE5EC] shadow-[0_6px_18px_-12px_rgba(22,22,22,0.18)]',
                  dest.isLead
                    ? 'col-span-2 aspect-[16/10] lg:aspect-auto lg:h-full lg:col-span-6 lg:row-span-2'
                    : 'col-span-1 aspect-square lg:aspect-auto lg:h-full lg:col-span-3 lg:row-span-1',
                ].join(' ')}
              >
                <ResilientImage
                  src={dest.imageUrl}
                  alt={dest.city}
                  fallbackLabel={dest.city}
                  loading="lazy"
                  containerClassName="absolute inset-0 w-full h-full overflow-hidden bg-[#1B1C54]"
                  className={`w-full h-full object-cover ${dest.focalClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.03]`}
                />

                {/* Subtle Bottom-Only Dark Gradient Scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#161616]/82 via-[#161616]/28 to-transparent"
                />

                {/* Bottom-Right White City Title */}
                <figcaption className="relative z-10 flex items-end justify-start w-full h-full p-[12px] sm:p-[16px] md:p-[24px]">
                  <span
                    className={[
                      'block font-cairo font-bold text-[#FFFFFF] leading-[1.3] whitespace-nowrap drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]',
                      dest.isLead
                        ? 'text-[clamp(22px,8cqi,26px)] md:text-[32px] lg:text-[36px]'
                        : 'text-[clamp(13.5px,10.5cqi,16px)] md:text-[22px] lg:text-[clamp(18px,10.2cqi,24px)]',
                    ].join(' ')}
                  >
                    {dest.city}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </NashkaReveal>
      </div>
    </section>
  );
}
