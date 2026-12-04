import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Star } from 'lucide-react';
import { CustomerTestimonial } from '../../types/testimonial';
import { subscribeToPublicTestimonials } from '../../services/testimonialService';
import { NashkaReveal } from '../../components/ui/NashkaReveal';

function getVisibleCardsCount(viewportWidth: number): number {
  if (viewportWidth >= 1280) return 4;
  if (viewportWidth >= 1024) return 3;
  if (viewportWidth >= 768) return 2;
  return 1;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ع';
  if (parts.length === 1) return parts[0].slice(0, 1);
  return `${parts[0].slice(0, 1)}${parts[parts.length - 1].slice(0, 1)}`;
}

function TestimonialAvatar({ name, avatarUrl }: { name: string; avatarUrl: string }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [avatarUrl]);

  if (!avatarUrl || hasError) {
    return (
      <span
        aria-hidden="true"
        className="w-[48px] h-[48px] lg:w-[56px] lg:h-[56px] rounded-full bg-[#FFFFFF] border border-[#DFE5EC] text-[#2E2F7F] font-cairo font-bold text-[16px] lg:text-[18px] flex items-center justify-center shrink-0 select-none"
      >
        {getInitials(name)}
      </span>
    );
  }

  return (
    <img
      src={avatarUrl}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-[48px] h-[48px] lg:w-[56px] lg:h-[56px] rounded-full object-cover object-top border border-[#DFE5EC] shrink-0 bg-[#FFFFFF]"
    />
  );
}

export function TestimonialsSection() {
  const [liveTestimonials, setLiveTestimonials] = useState<CustomerTestimonial[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCardsCount(window.innerWidth) : 4
  );
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToPublicTestimonials(
      (items) => {
        setLiveTestimonials(items);
      },
      () => {
        setLiveTestimonials([]);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCardsCount(window.innerWidth));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Only verified, published customer testimonials from Firestore are ever rendered.
  // Sample/dev testimonials are never displayed as real customer reviews.
  const displayedTestimonials = liveTestimonials;

  const totalPositions = Math.max(1, displayedTestimonials.length - visibleCount + 1);
  const showPagination = displayedTestimonials.length > visibleCount;

  useEffect(() => {
    setActiveIndex((prev) => Math.min(prev, totalPositions - 1));
  }, [totalPositions]);

  const handleScrollSync = useCallback(() => {
    const track = trackRef.current;
    if (!track || displayedTestimonials.length === 0) return;

    const trackRight = track.getBoundingClientRect().right;
    let closestIdx = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    for (let i = 0; i < totalPositions; i += 1) {
      const cardEl = cardRefs.current[i];
      if (!cardEl) continue;
      const distance = Math.abs(cardEl.getBoundingClientRect().right - trackRight);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, [displayedTestimonials.length, totalPositions]);

  const scrollToPosition = (index: number) => {
    const bounded = Math.max(0, Math.min(totalPositions - 1, index));
    const cardEl = cardRefs.current[bounded];
    if (cardEl) {
      cardEl.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'start',
      });
    }
    setActiveIndex(bounded);
  };

  if (displayedTestimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      dir="rtl"
      aria-labelledby="testimonials-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-[36px] md:py-[64px] lg:py-[80px] bg-[#FFFFFF] border-b border-[#DFE5EC]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[16px] md:px-[24px] lg:px-[32px]">
        {/* Section Heading */}
        <NashkaReveal className="text-center mb-[20px] md:mb-[32px] lg:mb-[48px]">
          <h2
            id="testimonials-heading"
            className="m-0 font-cairo font-extrabold text-[#2E2F7F] leading-[1.22] tracking-tight text-[24px] sm:text-[28px] md:text-[34px] lg:text-[40px]"
          >
            آراء عملائنا
          </h2>
        </NashkaReveal>

        {/* Responsive RTL Track */}
        <NashkaReveal delay={0.04}>
          <div
            ref={trackRef}
            onScroll={handleScrollSync}
            data-testid="testimonials-track"
            role="region"
            aria-roledescription={showPagination ? 'carousel' : undefined}
            aria-label="آراء عملائنا"
            className="flex flex-row items-stretch gap-[12px] md:gap-[16px] lg:gap-[24px] overflow-x-auto snap-x snap-mandatory scroll-smooth pb-[4px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {displayedTestimonials.map((item, idx) => (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={[
                  'snap-start shrink-0 md:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/3)] xl:w-[calc((100%-72px)/4)] bg-[#F7F8FB] hover:bg-[#FFFFFF] border border-[#DFE5EC] hover:border-[#C9A13B]/75 rounded-[16px] p-[20px] md:p-[24px] shadow-[0_2px_10px_-6px_rgba(46,47,127,0.05)] transition-colors duration-200 flex flex-col text-right',
                  displayedTestimonials.length > 1 ? 'w-[88%] sm:w-[80%]' : 'w-full',
                ].join(' ')}
              >
                {/* Top Row: Unified Circular Portrait + Name & Stars */}
                <header className="flex items-center gap-[12px]">
                  <TestimonialAvatar name={item.customerName} avatarUrl={item.avatarUrl} />

                  <div className="min-w-0 flex-1">
                    <h3 className="m-0 font-cairo font-bold text-[#2E2F7F] leading-[1.3] text-[17px] md:text-[18px] lg:text-[19px] truncate">
                      {item.customerName}
                    </h3>

                    <div
                      className="mt-[4px] flex items-center gap-[4px]"
                      aria-label={`تقييم ${item.rating} من 5 نجوم`}
                    >
                      {Array.from({ length: 5 }).map((_, starIdx) => {
                        const isFilled = starIdx < item.rating;
                        return (
                          <Star
                            key={starIdx}
                            aria-hidden="true"
                            className={[
                              'w-[16px] h-[16px] shrink-0',
                              isFilled
                                ? 'fill-[#C9A13B] text-[#C9A13B]'
                                : 'fill-transparent text-[#DFE5EC]',
                            ].join(' ')}
                            strokeWidth={1.8}
                          />
                        );
                      })}
                    </div>
                  </div>
                </header>

                {/* Testimonial Quote */}
                <p className="m-0 mt-[16px] font-cairo font-medium text-[#374151] leading-[1.7] text-[14.5px] md:text-[15.5px] text-right">
                  {item.quote}
                </p>
              </article>
            ))}
          </div>

          {/* Subtle Pagination Dots Only When Scrollable */}
          {showPagination && (
            <div
              data-testid="testimonials-dots"
              className="mt-[12px] md:mt-[20px] flex items-center justify-center gap-[2px]"
              role="tablist"
              aria-label="التنقل بين آراء العملاء"
            >
              {Array.from({ length: totalPositions }).map((_, dotIdx) => {
                const isActive = dotIdx === activeIndex;
                return (
                  <button
                    key={dotIdx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`عرض التقييم ${dotIdx + 1}`}
                    onClick={() => scrollToPosition(dotIdx)}
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
                  >
                    <span
                      className={[
                        'block h-[8px] rounded-full transition-all duration-200',
                        isActive ? 'w-[24px] bg-[#2E2F7F]' : 'w-[8px] bg-[#CBD5E1] hover:bg-[#C9A13B]',
                      ].join(' ')}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </NashkaReveal>
      </div>
    </section>
  );
}
