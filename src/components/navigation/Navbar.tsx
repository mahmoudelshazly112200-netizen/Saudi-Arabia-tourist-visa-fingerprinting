import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { NAV_LINKS } from '../../constants/content';
import { Button } from '../ui/Button';
import { NashkaIcon } from '../ui/NashkaIcon';
import { NashkaLogo } from '../ui/NashkaLogo';
import {
  trackCtaClick,
  trackWhatsAppClick,
} from '../../tracking/trackingManager';

export interface NavbarProps {
  navLinks?: ReadonlyArray<{ label: string; href: string }>;
  headerCtaLabel?: string;
  headerCtaTo?: string;
  headerCtaHref?: string;
  onHeaderCtaClick?: () => void;
  hasDarkHero?: boolean;
}

export function Navbar({
  navLinks = NAV_LINKS,
  headerCtaLabel = 'تتبع طلبك',
  headerCtaTo = '/track',
  headerCtaHref,
  onHeaderCtaClick,
  hasDarkHero = false,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeRoute = location.pathname === '/';
  const isHeroPage = isHomeRoute || hasDarkHero;
  const isApplyRoute = location.pathname.startsWith('/apply');
  const isHeroOverlay = hasDarkHero && !isScrolled;
  const isDarkNavbar = isHeroOverlay || isApplyRoute;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
      const ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
      setScrollProgress(ratio);
      setIsScrolled(scrollTop > 40);

      if (isHeroPage && scrollTop < 260) {
        setActiveSectionId('');
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHeroPage, location.pathname]);

  useEffect(() => {
    if (!isHeroPage) {
      setActiveSectionId('');
      return;
    }

    const sectionIds = navLinks
      .map((item) => {
        const idx = item.href.indexOf('#');
        return idx !== -1 ? item.href.slice(idx + 1) : '';
      })
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 260) {
          setActiveSectionId('');
          return;
        }
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId = '';
        let bestRatio = 0;
        for (const id of sectionIds) {
          const r = visibleRatios.get(id) ?? 0;
          if (r > bestRatio) {
            bestRatio = r;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSectionId(bestId);
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHeroPage, navLinks, location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleSectionLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const hashIndex = href.indexOf('#');
    if (hashIndex === -1) return;

    const targetId = href.slice(hashIndex + 1);
    const isSamePageHash = href.startsWith('#') || location.pathname === '/';
    event.preventDefault();
    setMobileMenuOpen(false);

    if (!isSamePageHash) {
      navigate(`/#${targetId}`);
      return;
    }

    const element = document.getElementById(targetId);
    if (element) {
      setActiveSectionId(targetId);
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `${location.pathname}#${targetId}`);
    }
  };

  const desktopCtaClass = [
    'inline-flex items-center justify-center h-11 min-[1440px]:h-[50px] min-[1920px]:h-[58px] px-5 min-[1440px]:px-7 min-[1920px]:px-8 rounded-full font-heading text-[13.5px] lg:text-[14.5px] min-[1440px]:text-[15.5px] min-[1920px]:text-[17px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2',
    isDarkNavbar
      ? 'border border-[#C9A13B]/75 bg-[#070B3A]/55 backdrop-blur-[6px] hover:bg-[#C9A13B]/25 text-[#F7EED7] hover:border-[#F2C96B] focus-visible:outline-[#F2C96B]'
      : 'border border-[#D6AD55]/55 bg-[#161A8D] hover:bg-[#10145F] text-white shadow-[0_10px_22px_-12px_rgba(22,26,141,0.45)] focus-visible:outline-[#161A8D]',
  ].join(' ');

  return (
    <>
      <header
        className={[
          hasDarkHero ? 'fixed top-0 inset-x-0' : 'sticky top-0',
          'relative z-50 w-full h-[var(--header-h)] transition-colors duration-200',
          isHeroOverlay
            ? 'bg-transparent text-white'
            : isApplyRoute
            ? 'bg-[#0B104E] text-white border-b border-white/12 shadow-[0_6px_24px_-14px_rgba(11,16,78,0.45)]'
            : 'bg-white/[0.97] backdrop-blur-md text-[#17213B] border-b border-[#E8EDF4] shadow-[0_6px_24px_-14px_rgba(22,26,141,0.14)]',
        ].join(' ')}
      >
        <div
          className="nashka-shell-container h-full flex items-center justify-between gap-4 md:gap-6 lg:gap-8"
        >
          {/* Zone 1 (Right in RTL): Compact Nashka Logo with Clean Breathing Space */}
          <Link
            to="/"
            aria-label="نشكا للسياحة — الصفحة الرئيسية"
            className="inline-flex items-center min-h-[44px] py-1 shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6AD55]"
          >
            <NashkaLogo
              variant={isDarkNavbar ? 'dark' : 'light'}
              size="header"
            />
          </Link>

          {/* Zone 2 (Center on Tablet & Desktop): Concise Links including Contact Us */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center justify-center gap-4 lg:gap-7 min-[1440px]:gap-10 min-[1920px]:gap-12 h-full text-[13px] lg:text-[15px] min-[1440px]:text-[16px] min-[1920px]:text-[18px] font-bold"
          >
            {navLinks.map((item) => {
              const isHashLink = item.href.includes('#');
              const targetId = isHashLink ? item.href.split('#')[1] : '';
              const isActive = isHashLink
                ? Boolean(targetId && activeSectionId === targetId)
                : location.pathname === item.href;

              const linkClass = [
                'relative h-full inline-flex items-center transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-sm',
                isDarkNavbar
                  ? [
                      'focus-visible:outline-[#F2C96B]',
                      isActive
                        ? 'text-[#F2C96B]'
                        : 'text-[#EBF2FF]/90 hover:text-[#F2C96B]',
                    ].join(' ')
                  : [
                      'focus-visible:outline-[#161A8D]',
                      isActive
                        ? 'text-[#161A8D]'
                        : 'text-[#17213B] hover:text-[#161A8D]',
                    ].join(' '),
              ].join(' ');

              const linkChildren = (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={[
                      'absolute inset-x-0 bottom-2.5 h-[2px] rounded-full transition-opacity duration-150',
                      isActive
                        ? 'bg-[#C9A13B] opacity-100'
                        : 'bg-[#C9A13B]/65 opacity-0 hover:opacity-100',
                    ].join(' ')}
                  />
                </>
              );

              if (!isHashLink) {
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={linkClass}
                  >
                    {linkChildren}
                  </Link>
                );
              }

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => handleSectionLinkClick(e, item.href)}
                  className={linkClass}
                >
                  {linkChildren}
                </a>
              );
            })}
          </nav>

          {/* Zone 3 (Left in RTL): Primary Header Action (Track Application) */}
          <div className="hidden md:flex items-center shrink-0">
            {onHeaderCtaClick ? (
              <button
                type="button"
                onClick={onHeaderCtaClick}
                className={desktopCtaClass}
              >
                <span>{headerCtaLabel}</span>
              </button>
            ) : headerCtaHref ? (
              <a
                href={headerCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={desktopCtaClass}
              >
                <span>{headerCtaLabel}</span>
              </a>
            ) : (
              <Link
                to={headerCtaTo}
                onClick={() =>
                  trackCtaClick({
                    button_name: 'header_track_application',
                    button_location: 'navbar_desktop',
                    section_name: 'header',
                    event_source: 'navbar',
                    target_path: headerCtaTo,
                  })
                }
                className={desktopCtaClass}
              >
                <span>{headerCtaLabel}</span>
              </Link>
            )}
          </div>

          {/* Mobile (< 768px) Left Control: Clean Menu Icon */}
          <div className="md:hidden flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'إغلاق القائمة الجانبية' : 'فتح القائمة الجانبية'}
              className={[
                'w-11 h-11 min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2',
                isDarkNavbar
                  ? 'border border-white/25 bg-white/8 text-white hover:bg-white/15 focus-visible:outline-[#F2C96B]'
                  : 'border border-[#E8EDF4] bg-[#F4F8FC] text-[#161A8D] hover:bg-[#E8EDF4]/70 focus-visible:outline-[#161A8D]',
              ].join(' ')}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Scroll Progress Thread (Visible once scrolled past Hero or on inner routes) */}
        {!isHeroOverlay && (
          <div className="nashka-scroll-rail" aria-hidden="true">
            <span
              className="nashka-scroll-rail-fill"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        )}
      </header>

      {/* Slide-Over Mobile Side Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="قائمة التنقل">
          <div
            className="nashka-fade-in fixed inset-0 bg-[#10145F]/35 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <nav
            id="mobile-navigation-drawer"
            aria-label="قائمة الجوال الجانبية"
            className="nashka-drawer-slide fixed inset-y-0 right-0 z-[75] w-[min(86vw,340px)] bg-white border-l border-[#E8EDF4] shadow-xl flex flex-col justify-between p-5 overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E8EDF4]">
                <NashkaLogo variant="light" size="sm" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="w-11 h-11 rounded-[var(--radius-btn)] border border-[#E8EDF4] text-[#0B0B0D] hover:bg-[#F4F8FC] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161A8D]"
                >
                  <NashkaIcon icon={X} size="lg" tone="black" />
                </button>
              </div>

              <ul className="mt-3 flex flex-col divide-y divide-[#E8EDF4]">
                {navLinks.map((item) => {
                  const isHashLink = item.href.includes('#');
                  const targetId = isHashLink ? item.href.split('#')[1] : '';
                  const isActive = isHashLink
                    ? Boolean(targetId && activeSectionId === targetId)
                    : location.pathname === item.href;

                  const mobileLinkClass = [
                    'flex items-center min-h-[48px] px-2.5 text-base font-bold transition-colors',
                    isActive
                      ? 'text-[#161A8D] bg-[#F4F8FC] border-r-2 border-[#D6AD55]'
                      : 'text-[#17213B] hover:text-[#161A8D]',
                  ].join(' ');

                  if (!isHashLink) {
                    return (
                      <li key={item.href}>
                        <Link
                          to={item.href}
                          aria-current={isActive ? 'page' : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={mobileLinkClass}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={isActive ? 'true' : undefined}
                        onClick={(e) => handleSectionLinkClick(e, item.href)}
                        className={mobileLinkClass}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <Link
                    to="/saudi-electronic-tourist-visa"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[48px] px-2.5 text-base font-semibold text-[#004AAD] hover:text-[#161A8D]"
                  >
                    التأشيرة السياحية الإلكترونية
                  </Link>
                </li>
                <li>
                  <Link
                    to="/umrah-visa"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[48px] px-2.5 text-base font-semibold text-[#004AAD] hover:text-[#161A8D]"
                  >
                    تأشيرة العمرة
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[48px] px-2.5 text-base font-semibold text-[#004AAD] hover:text-[#161A8D]"
                  >
                    صفحة الأسئلة الشائعة التفاعلية
                  </Link>
                </li>
                <li>
                  <Link
                    to="/track"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center min-h-[48px] px-2.5 text-base font-semibold text-[#004AAD] hover:text-[#161A8D]"
                  >
                    متابعة حالة الطلب
                  </Link>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#E8EDF4] space-y-2.5">
              {onHeaderCtaClick ? (
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  fullWidth
                  trailingIcon={ArrowLeft}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onHeaderCtaClick();
                  }}
                >
                  <span>{headerCtaLabel}</span>
                </Button>
              ) : headerCtaHref ? (
                <Button
                  href={headerCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="lg"
                  fullWidth
                  trailingIcon={ArrowLeft}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span>{headerCtaLabel}</span>
                </Button>
              ) : (
                <Button
                  to={headerCtaTo}
                  variant="primary"
                  size="lg"
                  fullWidth
                  trailingIcon={ArrowLeft}
                  onClick={() => {
                    trackCtaClick({
                      button_name: 'mobile_drawer_track_application',
                      button_location: 'navbar_mobile_drawer',
                      section_name: 'header',
                      event_source: 'mobile_drawer',
                      target_path: headerCtaTo,
                    });
                    setMobileMenuOpen(false);
                  }}
                >
                  <span>{headerCtaLabel}</span>
                </Button>
              )}
              <a
                href={CONTACT_CONFIG.getWhatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    button_name: 'mobile_drawer_whatsapp',
                    button_location: 'navbar_mobile_drawer',
                    section_name: 'header',
                    event_source: 'mobile_drawer',
                  })
                }
                className="flex items-center justify-center gap-2 min-h-[44px] rounded-[var(--radius-btn)] border border-[#E8EDF4] text-[#161A8D] font-bold text-sm hover:bg-[#F4F8FC]"
              >
                <NashkaIcon icon={MessageCircle} size="sm" tone="gold" />
                <span>استشارة عبر واتساب</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
