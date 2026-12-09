import React, { useState, useEffect } from 'react';
import { Heart, Menu, X, User, Globe } from 'lucide-react';
import { ManzilLogo } from './ManzilLogo';

interface NavbarProps {
  lang: 'en' | 'ar';
  onToggleLang: () => void;
  savedCount: number;
  onOpenSaved: () => void;
  onOpenMortgage: () => void;
  onOpenAgencies: () => void;
  onOpenListProperty: () => void;
  onQuickFilter: (forType: 'sale' | 'rent' | 'commercial') => void;
  onScrollTo: (id: string) => void;
  activeNav: string;
  overlayMode?: boolean;
  option3Glass?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  savedCount,
  onOpenSaved,
  onOpenMortgage,
  onOpenAgencies,
  onOpenListProperty,
  onQuickFilter,
  onScrollTo,
  activeNav,
  overlayMode = false,
  option3Glass = false,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isTransparent = overlayMode && !isScrolled && !mobileOpen;

  const navItems = [
    {
      id: 'buy',
      label: isAr ? 'شراء' : 'Buy',
      onClick: () => onQuickFilter('sale'),
    },
    {
      id: 'rent',
      label: isAr ? 'إيجار' : 'Rent',
      onClick: () => onQuickFilter('rent'),
    },
    {
      id: 'commercial',
      label: isAr ? 'تجاري' : 'Commercial',
      onClick: () => onQuickFilter('commercial'),
    },
    {
      id: 'projects',
      label: isAr ? 'مشاريع جديدة' : 'New Projects',
      onClick: () => onScrollTo('new-projects'),
    },
    {
      id: 'agents',
      label: isAr ? 'الوكلاء' : 'Agents',
      onClick: () => onScrollTo('agents'),
    },
    {
      id: 'agencies',
      label: isAr ? 'الوكالات' : 'Agencies',
      onClick: onOpenAgencies,
    },
    {
      id: 'mortgage',
      label: isAr ? 'التمويل' : 'Mortgage',
      onClick: onOpenMortgage,
    },
  ];

  return (
    <header
      className={`${
        overlayMode ? 'fixed inset-x-0 top-0' : 'sticky top-0'
      } z-40 transition-all duration-300 ${
        isTransparent
          ? 'border-b border-white/10 bg-gradient-to-b from-[#1a0d38]/65 via-[#1a0d38]/25 to-transparent text-white'
          : 'border-b border-[#e5e7eb] bg-white/95 text-[#191c1d] shadow-[0_2px_20px_rgba(49,29,97,0.06)] backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-2 px-3.5 py-3 sm:gap-4 sm:px-8 sm:py-3.5">
        {/* Zone 1: Official Manzil Logo & Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#483579]"
        >
          <ManzilLogo
            variant={isTransparent ? 'white' : 'blue'}
            className="h-11 sm:h-12"
            alt="Manzil"
          />
        </a>

        {/* Zone 2: Clean Typographic Navigation (with frosted glass capsule container in Option 3 hero) */}
        <nav
          aria-label="Primary"
          className={`hidden items-center lg:flex ${
            option3Glass && isTransparent
              ? 'gap-1 rounded-full border border-white/25 bg-white/12 px-2 py-1.5 backdrop-blur-md xl:gap-1.5'
              : 'gap-5 xl:gap-7'
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeNav === item.id;
            if (option3Glass && isTransparent) {
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onClick}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-white font-semibold text-[#311d61] shadow-xs'
                      : 'text-white/90 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            }
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`group relative cursor-pointer whitespace-nowrap shrink-0 py-1.5 text-[13.5px] font-medium tracking-[-0.005em] transition-colors duration-150 ${
                  isTransparent
                    ? isActive
                      ? 'font-semibold text-white'
                      : 'text-white/85 hover:text-white'
                    : isActive
                    ? 'font-semibold text-[#311d61]'
                    : 'text-[#494550] hover:text-[#311d61]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-center rounded-full transition-transform duration-200 ${
                    isTransparent ? 'bg-[#ffdea4]' : 'bg-[#311d61]'
                  } ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Saved, List Property CTA & Language Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label="Saved properties"
            className={`relative inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-all duration-150 ${
              isTransparent
                ? 'border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
                : 'border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#483579]/40 hover:bg-[#f8f9fa]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${
                savedCount > 0
                  ? isTransparent
                    ? 'fill-[#ffdea4] text-[#ffdea4]'
                    : 'fill-[#483579] text-[#483579]'
                  : isTransparent
                  ? 'text-white'
                  : 'text-[#494550]'
              }`}
            />
            {savedCount > 0 && (
              <span
                className={`tabular-nums inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  isTransparent
                    ? 'bg-[#ffdea4] text-[#261900]'
                    : 'bg-[#311d61] text-white'
                }`}
              >
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenListProperty}
            aria-label="List your property"
            className={`hidden h-10 cursor-pointer items-center gap-2 rounded-full px-4.5 text-xs font-semibold transition-all duration-150 sm:inline-flex whitespace-nowrap shrink-0 ${
              isTransparent
                ? 'bg-white text-[#311d61] shadow-sm hover:bg-[#ffdea4] hover:text-[#261900]'
                : 'bg-[#311d61] text-white hover:bg-[#483579]'
            }`}
          >
            <User className="h-3.5 w-3.5" />
            <span>{isAr ? 'أدرج عقارك' : 'List Property'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className={`hidden h-10 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-all duration-150 sm:inline-flex whitespace-nowrap shrink-0 ${
              isTransparent
                ? 'border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20'
                : 'border-[#e5e7eb] bg-white text-[#311d61] hover:border-[#483579]/40 hover:bg-[#f8f9fa]'
            }`}
          >
            <Globe
              className={`h-3.5 w-3.5 ${
                isTransparent ? 'text-[#ffdea4]' : 'text-[#483579]'
              }`}
            />
            <span>{isAr ? 'English' : 'العربية'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border lg:hidden ${
              isTransparent
                ? 'border-white/25 bg-white/10 text-white backdrop-blur-md'
                : 'border-[#e5e7eb] text-[#311d61]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer + Tap-Outside Backdrop */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-30 bg-black/25 backdrop-blur-[1px] lg:hidden"
          />
          <div className="relative z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[#e5e7eb] bg-white px-4 py-4 text-[#191c1d] shadow-xl lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      item.onClick();
                    }}
                    className={`flex min-h-[44px] cursor-pointer items-center rounded-xl border px-3 py-2.5 text-start text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-[#311d61] bg-[#e9ddff]/50 font-semibold text-[#311d61]'
                        : 'border-[#e5e7eb] text-[#191c1d] hover:border-[#483579]/40 hover:bg-[#f8f9fa]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onToggleLang();
                }}
                className="flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[#e5e7eb] px-3 py-2.5 text-start text-sm font-semibold text-[#311d61] hover:bg-[#f8f9fa]"
              >
                {isAr ? 'English' : 'العربية'}
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenListProperty();
              }}
              className="mt-3 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#311d61] px-4 py-3 text-sm font-semibold text-white"
            >
              <User className="h-4 w-4" />
              <span>{isAr ? 'أدرج عقارك' : 'List Property'}</span>
            </button>
          </div>
        </>
      )}
    </header>
  );
};
