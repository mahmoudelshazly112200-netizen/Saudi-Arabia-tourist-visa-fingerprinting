import React, { useState } from 'react';
import { ArrowLeft, ChevronUp, MapPin, Plane } from 'lucide-react';
import {
  ALL_DESTINATIONS_GUIDE,
  JOURNEY_DESTINATIONS,
} from '../../constants/content';
import { SectionHeader } from '../../components/common/SectionHeader';
import { Button } from '../../components/ui/Button';
import { NashkaIcon, NashkaIconBox } from '../../components/ui/NashkaIcon';
import { ResilientImage } from '../../components/ui/ResilientImage';
import { NashkaReveal } from '../../components/ui/NashkaReveal';
import { trackCtaClick } from '../../tracking/trackingManager';

const FOCAL_CLASSES: Record<number, string> = {
  0: 'object-[38%_38%]',
  1: 'object-[56%_42%]',
  2: 'object-[50%_44%]',
  3: 'object-[48%_36%]',
  4: 'object-[44%_38%]',
};

export function JourneySection() {
  const [isAllOpen, setIsAllOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleCardSelect = (id: string) => {
    setSelectedId((prev) => {
      if (prev === id && isAllOpen) {
        return null;
      }
      return id;
    });
    setIsAllOpen(true);
  };

  const handleToggleAll = () => {
    setIsAllOpen((prev) => {
      if (!prev) {
        trackCtaClick({
          button_name: 'journey_explore_destinations',
          button_location: 'journey_footer',
          section_name: 'journey',
          event_source: 'journey_section',
        });
      }
      if (prev) {
        setSelectedId(null);
      }
      return !prev;
    });
  };

  return (
    <section
      id="journey"
      dir="rtl"
      className="nashka-gallery-section nashka-section"
    >
      <div className="nashka-gallery-ambient" aria-hidden="true" />

      <div className="relative z-10 nashka-shell-container">
        <NashkaReveal>
          <SectionHeader
            kicker="اكتشف المملكة"
            title="وجهة عالمية بتجربة استثنائية"
            description="أبرز المدن والمعالم التي بانتظارك في المملكة العربية السعودية"
            align="center"
          />
        </NashkaReveal>

        {/* Editorial 5-Card Bento Showcase:
            - Desktop (lg+): Tall Riyadh Lead (right 6 cols, 2 rows) + Equal 2x2 Grid (left 6 cols) with aligned top & bottom edges
            - Tablet & Mobile (< lg): Riyadh Lead full width above, 4 destination photos in uniform 2x2 grid below */}
        <NashkaReveal
          delay={0.05}
          className="grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-[252px_252px] xl:grid-rows-[274px_274px] min-[1920px]:grid-rows-[320px_320px] gap-2.5 sm:gap-4 lg:gap-5"
        >
          {JOURNEY_DESTINATIONS.map((dest, idx) => {
            const cardNumber = String(idx + 1).padStart(2, '0');
            const isLead = idx === 0;
            const isSelected = selectedId === dest.id;
            const focalClass = FOCAL_CLASSES[idx] ?? 'object-center';

            return (
              <article
                key={dest.id}
                data-gallery-slot={cardNumber}
                className={[
                  'group relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#0D104A] border transition-[border-color,box-shadow] duration-250',
                  isLead
                    ? 'col-span-2 h-[196px] sm:h-[280px] lg:h-full lg:col-span-6 lg:row-span-2'
                    : 'col-span-1 h-[152px] sm:h-[224px] lg:h-full lg:col-span-3 lg:row-span-1',
                  isSelected
                    ? 'border-[#C9A13B] shadow-[0_12px_26px_-14px_rgba(16,20,95,0.34)] ring-2 ring-[#C9A13B]/30'
                    : 'border-[#DCE8F8] hover:border-[#C9A13B]/75 shadow-[0_6px_18px_-12px_rgba(22,26,141,0.12)]',
                ].join(' ')}
              >
                <button
                  type="button"
                  onClick={() => handleCardSelect(dest.id)}
                  aria-expanded={isAllOpen && isSelected}
                  className="relative flex flex-col w-full h-full p-0 border-0 bg-transparent text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#F2C96B]"
                >
                  <span
                    className="nashka-gallery-numeral font-heading tabular-nums"
                    aria-hidden="true"
                  >
                    {cardNumber}
                  </span>

                  <ResilientImage
                    src={dest.imageUrl}
                    alt={`${dest.city} — ${dest.landmark}`}
                    fallbackLabel={dest.city}
                    loading="eager"
                    containerClassName="absolute inset-0 w-full h-full overflow-hidden bg-[#0D104A]"
                    className={`w-full h-full object-cover ${focalClass} motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)] motion-safe:group-hover:scale-[1.03]`}
                  />

                  {/* Subtle Dark Bottom Scrim Keeping Destination Labels Crisp & Legible */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[62%] bg-gradient-to-t from-[#080B3B]/90 via-[#0C104D]/45 to-transparent"
                  />

                  <div className="relative z-[6] mt-auto w-full flex items-end justify-between gap-2 p-2.5 sm:p-5 lg:p-5">
                    <div className="min-w-0 flex-1">
                      <h3
                        className={[
                          'font-heading font-bold text-white leading-[1.28] drop-shadow-[0_2px_8px_rgba(8,11,59,0.55)]',
                          isLead
                            ? 'text-[18px] sm:text-[22px] lg:text-[24px]'
                            : 'text-[14.5px] sm:text-[18px] lg:text-[19px]',
                        ].join(' ')}
                      >
                        {dest.city}
                      </h3>
                      <p
                        className={[
                          'mt-0.5 sm:mt-1 flex items-center gap-1 sm:gap-1.5 font-body font-medium text-[#EBF2FF] leading-[1.4]',
                          isLead ? 'text-[12.5px] sm:text-sm' : 'text-[11px] sm:text-xs lg:text-[13px]',
                        ].join(' ')}
                      >
                        <NashkaIcon
                          icon={MapPin}
                          size="sm"
                          tone="gold"
                          className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-[#F2C96B]"
                        />
                        <span className="truncate sm:whitespace-normal">{dest.landmark}</span>
                      </p>
                    </div>

                    <span
                      className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/15 border border-white/40 text-white backdrop-blur-[4px] shrink-0 transition-all duration-200 group-hover:bg-[#C9A13B] group-hover:border-[#C9A13B] group-hover:text-[#0D105A] group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    >
                      <NashkaIcon icon={ArrowLeft} size="sm" tone="inherit" />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </NashkaReveal>

        {/* Centered Discover Button Below Gallery */}
        <div className="mt-5 sm:mt-8 flex justify-center">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={handleToggleAll}
            aria-expanded={isAllOpen}
            aria-controls="nashka-destinations-overview"
            trailingIcon={isAllOpen ? ChevronUp : ArrowLeft}
            className="min-w-[236px] sm:min-w-[260px]"
          >
            <span>{isAllOpen ? 'إخفاء دليل الوجهات' : 'اكتشف جميع الوجهات'}</span>
          </Button>
        </div>

        {/* Interactive Destination Overview Drawer (Includes Diriyah Heritage) */}
        {isAllOpen && (
          <div
            id="nashka-destinations-overview"
            className="nashka-gallery-drawer nashka-panel-reveal"
          >
            <div className="nashka-gallery-drawer-header">
              <div className="flex items-center gap-3">
                <NashkaIconBox icon={Plane} size="sm" tone="gold" iconTone="primary" />
                <div>
                  <h3 className="text-[length:var(--text-h3)] font-bold text-[#17213B]">
                    دليل الوجهات المعتمدة
                  </h3>
                  <p className="text-[length:var(--text-caption)] text-[#525E73]">
                    تتيح لك التأشيرة التنقل بحرية بين أبرز مدن المملكة ومعالمها التراثية والعصرية
                  </p>
                </div>
              </div>
              <Button
                to="/apply"
                variant="primary"
                size="md"
                trailingIcon={ArrowLeft}
                onClick={() =>
                  trackCtaClick({
                    button_name: 'journey_drawer_apply',
                    button_location: 'journey_destinations_drawer',
                    section_name: 'journey',
                    event_source: 'journey_section',
                    target_path: '/apply',
                  })
                }
              >
                <span>تقديم طلب التأشيرة</span>
              </Button>
            </div>

            <div className="nashka-gallery-drawer-grid">
              {ALL_DESTINATIONS_GUIDE.map((dest, idx) => {
                const badgeNum = String(idx + 1).padStart(2, '0');
                const isHighlighted = selectedId === dest.id;
                return (
                  <div
                    key={dest.id}
                    className={`nashka-gallery-drawer-item ${
                      isHighlighted ? 'nashka-gallery-drawer-item--active' : ''
                    }`}
                  >
                    <span className="nashka-gallery-drawer-num font-heading tabular-nums">{badgeNum}</span>
                    <div className="min-w-0">
                      <p className="font-heading font-bold text-[#17213B] text-[length:var(--text-body)]">
                        {dest.city}
                      </p>
                      <p className="font-body text-[length:var(--text-caption)] text-[#525E73] mt-0.5">
                        {dest.landmark}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
