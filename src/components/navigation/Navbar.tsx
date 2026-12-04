import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { CONTACT_CONFIG } from '../../constants/brand';
import { NAV_LINKS } from '../../constants/content';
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomeRoute = location.pathname === '/';
  const isHeroPage = isHomeRoute || hasDarkHero;
  const isTrackRoute = location.pathname.startsWith('/track');
  const isHeroOverlay = hasDarkHero && !isScrolled;
  const isDarkNavbar = isHeroOverlay;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 24);
      if (isHeroPage && scrollTop < 260) {
        setActiveSectionId('');
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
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
    'inline-flex items-center justify-center h-[44px] px-[24px] rounded-[12px] font-cairo font-bold text-[14px] lg:text-[15px] leading-none transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2',
    isDarkNavbar
      ? 'bg-[#C9A13B] hover:bg-[#B8902E] text-[#2E2F7F] focus-visible:outline-[#FFFFFF]'
      : 'bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] focus-visible:outline-[#2E2F7F]',
  ].join(' ');

  return (
    <>
      <header
        dir="rtl"
        className={[
          hasDarkHero ? 'fixed top-0 inset-x-0' : 'sticky top-0',
          'z-50 w-full h-[var(--header-h)] font-cairo transition-[background-color,border-color,box-shadow] duration-200',
          isHeroOverlay
            ? 'bg-transparent text-[#FFFFFF] border-b border-transparent'
            : [
                'bg-[#FFFFFF]/95 backdrop-blur-md text-[#161616] border-b border-[#DFE5EC]',
                isScrolled ? 'shadow-[0_4px_18px_-12px_rgba(46,47,127,0.16)]' : '',
              ].join(' '),
        ].join(' ')}
      >
        <div className="w-full max-w-[1440px] mx-auto px-[14px] sm:px-[16px] md:px-[24px] lg:px-[32px] h-full flex items-center justify-between gap-[10px] md:gap-[24px] lg:gap-[32px]">
          {/* Zone 1 (Right in RTL): Official Brand Wordmark */}
          <Link
            to="/"
            aria-label="نشكا للسياحة — الصفحة الرئيسية"
            className="inline-flex items-center min-h-[44px] shrink-0 rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A13B]"
          >
            <NashkaLogo
              variant={isDarkNavbar ? 'dark' : 'light'}
              imgClassName="w-[106px] sm:w-[118px] md:w-[136px] lg:w-[152px] h-auto"
            />
          </Link>

          {/* Zone 2 (Center on Tablet & Desktop): Clean Single-Line Navigation */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden md:flex items-center justify-center gap-[16px] lg:gap-[24px] xl:gap-[32px] h-full"
          >
            {navLinks.map((item) => {
              const isHashLink = item.href.includes('#');
              const targetId = isHashLink ? item.href.split('#')[1] : '';
              const isActive = isHashLink
                ? Boolean(targetId && activeSectionId === targetId)
                : location.pathname === item.href;

              const linkClass = [
                'group relative h-full inline-flex items-center font-cairo text-[14px] lg:text-[15.5px] leading-none transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 rounded-[4px]',
                isActive ? 'font-bold' : 'font-semibold',
                isDarkNavbar
                  ? [
                      'focus-visible:outline-[#C9A13B]',
                      isActive
                        ? 'text-[#C9A13B]'
                        : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]',
                    ].join(' ')
                  : [
                      'focus-visible:outline-[#2E2F7F]',
                      isActive
                        ? 'text-[#2E2F7F]'
                        : 'text-[#2D3648] hover:text-[#2E2F7F]',
                    ].join(' '),
              ].join(' ');

              const linkChildren = (
                <>
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={[
                      'absolute inset-x-0 bottom-0 h-[2px] bg-[#C9A13B] origin-center transition-transform duration-200',
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100',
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

          {/* Zone 3 (Left in RTL): Single Primary Header Action */}
          <div className="hidden md:flex items-center shrink-0">
            {onHeaderCtaClick ? (
              <button
                type="button"
                onClick={onHeaderCtaClick}
                className={desktopCtaClass}
              >
                {headerCtaLabel}
              </button>
            ) : headerCtaHref ? (
              <a
                href={headerCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={desktopCtaClass}
              >
                {headerCtaLabel}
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
                {headerCtaLabel}
              </Link>
            )}
          </div>

          {/* Mobile (< 768px) Quick Action + Menu Toggle */}
          <div className="md:hidden flex items-center gap-2 shrink-0">
            {onHeaderCtaClick ? (
              <button
                type="button"
                onClick={onHeaderCtaClick}
                className={[
                  'inline-flex items-center justify-center min-h-[44px] h-[44px] px-3 rounded-[10px] font-cairo font-bold text-[12.5px] leading-none whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
                  isDarkNavbar
                    ? 'bg-[#C9A13B] hover:bg-[#B8902E] text-[#1B1C54] focus-visible:outline-[#FFFFFF]'
                    : 'bg-[#EEF1FA] hover:bg-[#DCE3F5] text-[#2E2F7F] border border-[#DCE3F5] focus-visible:outline-[#2E2F7F]',
                ].join(' ')}
              >
                <span className="max-[359px]:hidden">{headerCtaLabel}</span>
                <span className="hidden max-[359px]:inline">تأكيد الأهلية</span>
              </button>
            ) : headerCtaHref ? (
              <a
                href={headerCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className={[
                  'inline-flex items-center justify-center min-h-[44px] h-[44px] px-3 rounded-[10px] font-cairo font-bold text-[12.5px] leading-none whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
                  isDarkNavbar
                    ? 'bg-[#C9A13B] hover:bg-[#B8902E] text-[#1B1C54] focus-visible:outline-[#FFFFFF]'
                    : 'bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] focus-visible:outline-[#2E2F7F]',
                ].join(' ')}
              >
                {headerCtaLabel}
              </a>
            ) : (
              <Link
                to={isTrackRoute ? '/apply' : headerCtaTo}
                onClick={() =>
                  trackCtaClick({
                    button_name: isTrackRoute ? 'header_apply_mobile' : 'header_track_mobile',
                    button_location: 'navbar_mobile',
                    section_name: 'header',
                    event_source: 'navbar_mobile',
                    target_path: isTrackRoute ? '/apply' : headerCtaTo,
                  })
                }
                className={[
                  'inline-flex items-center justify-center min-h-[44px] h-[44px] px-3.5 rounded-[10px] font-cairo font-bold text-[12.5px] leading-none whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2',
                  isDarkNavbar
                    ? 'bg-[#C9A13B] hover:bg-[#B8902E] text-[#1B1C54] focus-visible:outline-[#FFFFFF]'
                    : 'bg-[#EEF1FA] hover:bg-[#DCE3F5] text-[#2E2F7F] border border-[#DCE3F5] focus-visible:outline-[#2E2F7F]',
                ].join(' ')}
              >
                {isTrackRoute ? 'قدّم الآن' : headerCtaLabel}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? 'إغلاق القائمة الجانبية' : 'فتح القائمة الجانبية'}
              className={[
                'w-[44px] h-[44px] min-w-[44px] min-h-[44px] rounded-[10px] flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2',
                isDarkNavbar
                  ? 'border border-white/25 bg-white/10 text-[#FFFFFF] hover:bg-white/15 focus-visible:outline-[#C9A13B]'
                  : 'border border-[#DFE5EC] bg-[#FFFFFF] text-[#2E2F7F] hover:bg-[#F5F7FB] focus-visible:outline-[#2E2F7F]',
              ].join(' ')}
            >
              {mobileMenuOpen ? (
                <X className="w-[20px] h-[20px]" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu className="w-[20px] h-[20px]" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Clean Slide-Over Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          dir="rtl"
          className="md:hidden fixed inset-0 z-[70] font-cairo"
          role="dialog"
          aria-modal="true"
          aria-label="قائمة التنقل"
        >
          <div
            className="nashka-fade-in fixed inset-0 bg-[#1B1C54]/35 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          <nav
            id="mobile-navigation-drawer"
            aria-label="قائمة الجوال الجانبية"
            className="nashka-drawer-slide fixed inset-y-0 right-0 z-[75] w-[min(84vw,320px)] bg-[#FFFFFF] border-l border-[#DFE5EC] shadow-xl flex flex-col justify-between p-5 overflow-y-auto"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#DFE5EC]">
                <NashkaLogo variant="light" imgClassName="w-[116px] h-auto" />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="إغلاق القائمة"
                  className="w-[40px] h-[40px] min-w-[44px] min-h-[44px] rounded-[10px] border border-[#DFE5EC] text-[#2E2F7F] hover:bg-[#F5F7FB] flex items-center justify-center cursor-pointer transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E2F7F]"
                >
                  <X className="w-[20px] h-[20px]" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>

              {/* Primary Navigation Links */}
              <ul className="m-0 mt-3 p-0 list-none flex flex-col gap-1">
                {navLinks.map((item) => {
                  const isHashLink = item.href.includes('#');
                  const targetId = isHashLink ? item.href.split('#')[1] : '';
                  const isActive = isHashLink
                    ? Boolean(targetId && activeSectionId === targetId)
                    : location.pathname === item.href;

                  const mobileLinkClass = [
                    'flex items-center min-h-[46px] px-3 rounded-[10px] text-[15px] leading-[1.4] transition-colors duration-200',
                    isActive
                      ? 'font-bold text-[#2E2F7F] bg-[#F5F7FB]'
                      : 'font-semibold text-[#161616] hover:text-[#2E2F7F] hover:bg-[#F5F7FB]',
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
              </ul>

              {/* Secondary Visa Pages */}
              <div className="mt-3 pt-3 border-t border-[#DFE5EC]">
                <ul className="m-0 p-0 list-none flex flex-col gap-1">
                  <li>
                    <Link
                      to="/saudi-electronic-tourist-visa"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center min-h-[44px] px-3 rounded-[10px] text-[14px] font-semibold text-[#4B5563] hover:text-[#2E2F7F] hover:bg-[#F5F7FB] transition-colors duration-200"
                    >
                      التأشيرة الإلكترونية
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/umrah-visa"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center min-h-[44px] px-3 rounded-[10px] text-[14px] font-semibold text-[#4B5563] hover:text-[#2E2F7F] hover:bg-[#F5F7FB] transition-colors duration-200"
                    >
                      تأشيرة العمرة
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 mt-4 border-t border-[#DFE5EC] space-y-2.5">
              {!location.pathname.startsWith('/apply') && !onHeaderCtaClick && !headerCtaHref && (
                <Link
                  to="/apply"
                  onClick={() => {
                    trackCtaClick({
                      button_name: 'mobile_drawer_apply',
                      button_location: 'navbar_mobile_drawer',
                      section_name: 'header',
                      event_source: 'mobile_drawer',
                      target_path: '/apply',
                    });
                    setMobileMenuOpen(false);
                  }}
                  className="w-full min-h-[46px] rounded-[10px] bg-[#C9A13B] hover:bg-[#B8902E] text-[#1B1C54] font-cairo font-extrabold text-[15px] inline-flex items-center justify-center transition-colors duration-200"
                >
                  قدّم طلبك الآن
                </Link>
              )}

              {onHeaderCtaClick ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onHeaderCtaClick();
                  }}
                  className="w-full min-h-[46px] rounded-[10px] bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] font-cairo font-bold text-[15px] inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  {headerCtaLabel}
                </button>
              ) : headerCtaHref ? (
                <a
                  href={headerCtaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[46px] rounded-[10px] bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] font-cairo font-bold text-[15px] inline-flex items-center justify-center transition-colors duration-200"
                >
                  {headerCtaLabel}
                </a>
              ) : (
                <Link
                  to={headerCtaTo}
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
                  className="w-full min-h-[46px] rounded-[10px] bg-[#2E2F7F] hover:bg-[#232466] text-[#FFFFFF] font-cairo font-bold text-[15px] inline-flex items-center justify-center transition-colors duration-200"
                >
                  {headerCtaLabel}
                </Link>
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
                className="w-full min-h-[44px] rounded-[10px] border border-[#DFE5EC] hover:border-[#2E2F7F]/40 bg-[#FFFFFF] hover:bg-[#F5F7FB] text-[#2E2F7F] font-cairo font-bold text-[14px] inline-flex items-center justify-center gap-2 transition-colors duration-200"
              >
                <MessageCircle className="w-[17px] h-[17px] text-[#C9A13B] shrink-0" aria-hidden="true" />
                <span>واتساب</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
