import React, { useState } from 'react';
import {
  MapPin,
  Sparkles,
  X,
  ArrowRight,
  Home,
  UserCheck,
  MessageSquare,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AI_SUGGESTED_PROMPTS,
  PROJECTS,
  Project,
} from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';
import { ManzilSearchBar } from './ManzilSearchBar';
import luxuryVillaImg from '../assets/images/luxury_bahrain_villa_1795701942602.jpg';

interface HeroOption4Props {
  lang: 'en' | 'ar';
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  aiQuery: string;
  onAiQueryChange: (q: string) => void;
  onExecuteAiSearch: (promptOverride?: string) => void;
  onQuickFilter: (forType: 'sale' | 'rent' | 'commercial') => void;
  onScrollTo: (id: string) => void;
  onOpenProject: (project: Project) => void;
  onOpenListProperty: () => void;
  onOpenMobileSearch: () => void;
}

export const HeroOption4: React.FC<HeroOption4Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  onOpenProject,
  onOpenListProperty,
  onOpenMobileSearch,
}) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'rent' | 'ai'>('buy');

  const isAr = lang === 'ar';
  const featuredProject = PROJECTS[0];
  const effectiveTab =
    activeTab === 'ai'
      ? 'ai'
      : filters.propertyFor === 'rent'
      ? 'rent'
      : 'buy';

  const handleTabClick = (tabId: typeof activeTab) => {
    setActiveTab(tabId);
    if (tabId === 'buy') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'sale',
        category: 'Residential',
        maxPrice: '',
      });
    } else if (tabId === 'rent') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'rent',
        category: 'Residential',
        maxPrice: '',
      });
    }
  };

  return (
    <div id="top" className="bg-white">
      {/* 1. Full-Bleed Dark Twilight Architectural Search Hero (Option 4 Reference) */}
      <section className="relative overflow-visible bg-[#170c33] py-8 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={luxuryVillaImg}
            alt="Luxury Bahrain waterfront residence at twilight"
            className="h-full w-full object-cover object-center opacity-55"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#170c33]/85 via-[#25144f]/70 to-[#170c33]/92"
            aria-hidden="true"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-3.5 text-center sm:px-8">
          <h1 className="text-balance font-heading text-[clamp(1.7rem,6.5vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-[clamp(1.85rem,4.3vw,3.5rem)] sm:leading-[1.08]">
            {isAr
              ? 'ابحث عن منزلك القادم في البحرين'
              : 'Your Bahrain home search starts here'}
          </h1>
          <p className="mt-2 text-xs font-medium text-white/85 sm:mt-2.5 sm:text-base">
            {isAr
              ? 'تصفح مئات الفلل والشقق للبيع والإيجار في جميع أنحاء المملكة.'
              : 'Find properties to rent, buy or invest across the Kingdom.'}
          </p>

          {/* Floating Centered Tab Switcher Pill (Buy, Rent, Manzil AI) */}
          <div className="mt-5 flex justify-center sm:mt-7">
            <div className="no-scrollbar inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-white p-1 shadow-xl sm:p-1.5">
              {[
                { id: 'buy' as const, label: isAr ? 'شراء' : 'Buy' },
                { id: 'rent' as const, label: isAr ? 'إيجار' : 'Rent' },
                { id: 'ai' as const, label: 'Manzil AI', badge: 'BETA' },
              ].map((tab) => {
                const active = effectiveTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTabClick(tab.id)}
                    className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap sm:px-5 sm:py-1.5 ${
                      active
                        ? 'bg-[#e9ddff] text-[#311d61]'
                        : 'text-[#494550] hover:bg-[#f3f4f5] hover:text-[#191c1d]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className="rounded bg-[#311d61] px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#ffdea4]">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Wide Crisp White Search Console Box */}
          <div className="mt-3.5 rounded-2xl border border-white/15 bg-white p-3.5 text-start shadow-[0_24px_60px_rgba(12,6,28,0.45)] sm:mt-4 sm:p-5">
            {effectiveTab === 'ai' ? (
              <div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onExecuteAiSearch();
                  }}
                  className="flex flex-col gap-2 sm:flex-row sm:gap-2.5"
                >
                  <div className="relative flex-1">
                    <Sparkles className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#483579]" />
                    <input
                      type="text"
                      value={aiQuery}
                      onChange={(e) => onAiQueryChange(e.target.value)}
                      placeholder="Describe your lifestyle — e.g. 3 bed villa near schools in Saar..."
                      className="h-11 w-full rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] ps-10 pe-9 text-sm text-[#191c1d] outline-none focus:border-[#483579] focus:bg-white"
                    />
                    {aiQuery && (
                      <button
                        type="button"
                        aria-label="Clear AI search"
                        onClick={() => onAiQueryChange('')}
                        className="absolute end-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#7a7581] hover:text-[#191c1d]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#483579]"
                  >
                    Find properties
                  </button>
                </form>
                <div className="no-scrollbar mt-2.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:mt-3 sm:flex-wrap sm:gap-2 sm:pb-0">
                  <span className="shrink-0 text-[11px] font-semibold text-[#494550]">
                    Try:
                  </span>
                  {AI_SUGGESTED_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => {
                        onAiQueryChange(prompt);
                        onExecuteAiSearch(prompt);
                      }}
                      className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 text-xs font-medium text-[#311d61] hover:border-[#483579] hover:bg-[#e9ddff]/50"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                {/* Mobile Single Trigger Bar -> opens full-screen MobileSearchModal */}
                <button
                  type="button"
                  onClick={onOpenMobileSearch}
                  className="flex h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 text-start transition-colors hover:border-[#311d61]/50 hover:bg-white md:hidden"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#483579]" />
                    <span className="truncate text-sm font-medium text-[#191c1d]">
                      {filters.locations.length > 0
                        ? filters.locations.join(', ')
                        : filters.governorate
                        ? `${filters.governorate} Governorate`
                        : filters.propertyTypes?.length ||
                          filters.propertyType ||
                          filters.bedrooms ||
                          filters.bathrooms ||
                          filters.minPrice ||
                          filters.maxPrice
                        ? [
                            filters.propertyTypes?.length
                              ? filters.propertyTypes.join(', ')
                              : filters.propertyType,
                            filters.bedrooms === '0'
                              ? 'Studio'
                              : filters.bedrooms
                              ? `${filters.bedrooms}+ beds`
                              : '',
                            filters.bathrooms ? `${filters.bathrooms}+ baths` : '',
                            filters.maxPrice ? `≤ ${Number(filters.maxPrice).toLocaleString('en-US')} BHD` : '',
                          ]
                            .filter(Boolean)
                            .join(' · ')
                        : isAr
                        ? 'اختر المدن والمناطق'
                        : 'Select cities & areas'}
                    </span>
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#311d61] text-white">
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </span>
                </button>

                {/* Desktop Manzil 5-Dropdown Search Bar */}
                <ManzilSearchBar
                  lang={lang}
                  filters={filters}
                  onUpdateFilters={onUpdateFilters}
                  onExecuteSearch={onExecuteSearch}
                  variant="option4"
                />
              </>
            )}
          </div>
        </div>
      </section>

      {/* 2. Featured New Project Strip directly below Hero (Marassi Shores Residences) */}
      <div className="mx-auto max-w-[1280px] px-4 pt-4 sm:px-8 sm:pt-5">
        <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:px-5 sm:py-3.5">
          <div className="flex items-center gap-3 sm:gap-4">
            <img
              src={featuredProject.image}
              alt={featuredProject.name}
              className="h-12 w-16 shrink-0 rounded-lg object-cover sm:h-11"
            />
            <div className="min-w-0">
              <p className="font-heading text-sm font-semibold text-[#191c1d]">
                {featuredProject.name}{' '}
                <span className="font-normal text-[#494550]">
                  by {featuredProject.developer}
                </span>
              </p>
              <p className="tabular-nums mt-0.5 text-xs text-[#494550]">
                {featuredProject.location} · From{' '}
                {featuredProject.priceFrom.toLocaleString('en-US')} BHD ·{' '}
                {featuredProject.handover}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenProject(featuredProject)}
            className="min-h-[42px] w-full shrink-0 cursor-pointer rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-4 py-2 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#e9ddff]/40 sm:min-h-0 sm:w-auto"
          >
            Learn more
          </button>
        </div>
      </div>

      {/* 3. Deep Manzil Purple List Property + How Manzil Works Banner */}
      <div className="mx-auto max-w-[1280px] px-4 pt-4 pb-6 sm:px-8 sm:pt-5">
        <div className="grid items-center gap-5 overflow-hidden rounded-2xl bg-[#311d61] p-4 text-white sm:gap-6 sm:p-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="font-heading text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
              {isAr
                ? 'هل لديك عقار للبيع أو الإيجار؟'
                : 'Have a property to rent or sell today?'}
            </h2>
            <p className="mt-1.5 text-xs text-white/80 sm:text-sm">
              {isAr
                ? 'أعلن مع منزل وتواصل مع مشترين ومستأجرين موثوقين في البحرين.'
                : 'List with Manzil and reach verified buyers and tenants across Bahrain.'}
            </p>
            <button
              type="button"
              onClick={onOpenListProperty}
              className="mt-4 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-white px-5 text-xs font-semibold text-[#311d61] shadow-sm transition-colors hover:bg-[#ffdea4] hover:text-[#261900] sm:h-10"
            >
              <span>{isAr ? 'أدرج عقارك' : 'Get Started'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="no-scrollbar flex w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto pb-0.5 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:col-span-7">
            {[
              {
                icon: <Home className="h-4 w-4 text-[#311d61]" />,
                title: 'Search & filter',
                sub: 'Smart filters & AI',
              },
              {
                icon: <UserCheck className="h-4 w-4 text-[#311d61]" />,
                title: 'Shortlist & compare',
                sub: 'Save & verify specs',
              },
              {
                icon: <MessageSquare className="h-4 w-4 text-[#311d61]" />,
                title: 'Talk to the agent',
                sub: 'Direct WhatsApp & call',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex w-[72vw] max-w-[240px] flex-none snap-start items-start gap-3 rounded-xl bg-white p-3.5 text-[#191c1d] shadow-xs sm:w-auto sm:max-w-none"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e9ddff]">
                  {item.icon}
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-xs font-semibold text-[#191c1d]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#494550]">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
