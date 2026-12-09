import React, { useState } from 'react';
import {
  MapPin,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AI_SUGGESTED_PROMPTS,
  PROPERTIES,
  Property,
} from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';
import { ManzilSearchBar } from './ManzilSearchBar';
import luxuryVillaImg from '../assets/images/luxury_bahrain_villa_1795701942602.jpg';

interface HeroOption3Props {
  lang: 'en' | 'ar';
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  aiQuery: string;
  onAiQueryChange: (q: string) => void;
  onExecuteAiSearch: (promptOverride?: string) => void;
  stats: {
    listings: number;
    agents: number;
    agencies: number;
    areas: number;
  };
  onQuickFilter: (forType: 'sale' | 'rent' | 'commercial') => void;
  onSelectProperty: (property: Property) => void;
  onOpenMobileSearch: () => void;
}

export const HeroOption3: React.FC<HeroOption3Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  stats,
  onQuickFilter,
  onSelectProperty,
  onOpenMobileSearch,
}) => {
  const [searchMode, setSearchMode] = useState<'buy' | 'rent' | 'ai'>('buy');
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const spotlightList = PROPERTIES.filter((p) => p.isFeatured).slice(0, 5);
  const currentSpotlight = spotlightList[spotlightIndex % spotlightList.length] || PROPERTIES[0];
  const secondarySpotlight =
    spotlightList[(spotlightIndex + 1) % spotlightList.length] || PROPERTIES[1];
  const tertiarySpotlight =
    spotlightList[(spotlightIndex + 2) % spotlightList.length] || PROPERTIES[2];

  const isAr = lang === 'ar';
  const effectiveTab =
    searchMode === 'ai'
      ? 'ai'
      : filters.propertyFor === 'rent'
      ? 'rent'
      : 'buy';

  const handleModeChange = (mode: 'buy' | 'rent' | 'ai') => {
    setSearchMode(mode);
    if (mode === 'buy') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'sale',
        category: 'Residential',
        maxPrice: '',
      });
    } else if (mode === 'rent') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'rent',
        category: 'Residential',
        maxPrice: '',
      });
    }
  };

  return (
    <div id="top">
      {/* Option 3 Hero: Left-Aligned Headline over Architectural Luxury Villa + Compact Bottom Search Bar */}
      <section className="relative overflow-visible bg-[#201144]">
        <div className="relative min-h-[520px] w-full sm:min-h-[560px] lg:min-h-[600px]">
          {/* Clipped Media & Scrim Layer so dropdown menus overflow cleanly */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={luxuryVillaImg}
              alt="Luxury modern architectural villa in Bahrain"
              className="h-full w-full object-cover object-[center_48%]"
            />
            {/* Directional Left-to-Right Deep Manzil Violet Scrim matching Option 3 Reference */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#1a0d38]/92 via-[#2b1858]/68 to-[#311d61]/25"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#191c1d]/70 to-transparent"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto flex min-h-[500px] max-w-[1280px] flex-col justify-between px-3 pt-24 pb-4 sm:min-h-[560px] sm:px-8 sm:pt-28 sm:pb-6 lg:min-h-[600px]">
            {/* Left-Aligned Architectural Headline & Interactive Quick Filters */}
            <div className="max-w-2xl px-1 sm:px-0">
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:inline-flex sm:flex-wrap sm:pb-0">
                {[
                  { label: isAr ? 'شراء' : 'Buy', action: () => onQuickFilter('sale') },
                  { label: isAr ? 'إيجار' : 'Rent', action: () => onQuickFilter('rent') },
                  { label: isAr ? 'تجاري' : 'Commercial', action: () => onQuickFilter('commercial') },
                ].map((chip) => (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={chip.action}
                    className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-white/25 bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#311d61] transition-colors hover:bg-[#ffdea4] hover:text-[#261900] sm:py-1"
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <h1 className="text-balance mt-3.5 font-heading text-[clamp(1.85rem,7.2vw,2.35rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:mt-4 sm:text-[clamp(2rem,4.4vw,3.9rem)] sm:leading-[1.06]">
                {isAr
                  ? 'اعثر على منزلك القادم في البحرين'
                  : 'Find Your Next Home in Bahrain'}
              </h1>

              <p className="mt-2.5 max-w-lg text-xs leading-relaxed text-white/85 sm:mt-3 sm:text-base">
                {isAr
                  ? 'نربط المشترين والمستأجرين بعقارات موثوقة ووكلاء معتمدين عبر المحافظات الخمس.'
                  : 'Browse hundreds of villas and apartments for sale and rent across the Kingdom with verified listings and direct agent access.'}
              </p>
            </div>

            {/* Compact Embedded White Search Bar always anchored at the bottom */}
            <div className="mt-6 w-full max-w-4xl rounded-2xl border border-white/20 bg-white px-3 py-2.5 shadow-[0_24px_54px_rgba(20,10,46,0.36)] sm:mt-auto sm:px-4 sm:py-3">
              <div className="flex items-center justify-between gap-2 pb-2">
                <div className="no-scrollbar inline-flex max-w-full items-center overflow-x-auto rounded-full bg-[#f3f4f5] p-0.5">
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
                        onClick={() => handleModeChange(tab.id)}
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap sm:px-3 ${
                          active
                            ? 'bg-[#311d61] text-white'
                            : 'text-[#494550] hover:text-[#311d61]'
                        }`}
                      >
                        <span>{tab.label}</span>
                        {tab.badge && (
                          <span
                            className={`rounded px-1 py-0.5 text-[9px] font-bold tracking-wider ${
                              active
                                ? 'bg-[#ffdea4] text-[#261900]'
                                : 'bg-[#e9ddff] text-[#311d61]'
                            }`}
                          >
                            {tab.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <span className="tabular-nums shrink-0 text-[11px] font-medium text-[#494550]">
                  <span className="sm:hidden">{stats.listings} live</span>
                  <span className="hidden sm:inline">
                    {stats.listings.toLocaleString('en-US')} Live listings · {stats.areas} areas
                  </span>
                </span>
              </div>

              {effectiveTab !== 'ai' ? (
                <>
                  {/* Mobile Single Trigger Bar */}
                  <button
                    type="button"
                    onClick={onOpenMobileSearch}
                    className="flex h-12 w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl bg-[#f3f4f5] px-3 text-start transition-colors hover:bg-[#edeeef] md:hidden"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-[#483579]" />
                      <span className="truncate text-xs font-medium text-[#191c1d]">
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
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#311d61] text-white">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  {/* Desktop Manzil 5-Dropdown Search Bar */}
                  <ManzilSearchBar
                    lang={lang}
                    filters={filters}
                    onUpdateFilters={onUpdateFilters}
                    onExecuteSearch={onExecuteSearch}
                    variant="option3"
                  />
                </>
              ) : (
                <div>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      onExecuteAiSearch();
                    }}
                    className="flex flex-col gap-2 sm:flex-row"
                  >
                    <div className="relative flex-1">
                      <Sparkles className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#483579]" />
                      <input
                        type="text"
                        value={aiQuery}
                        onChange={(e) => onAiQueryChange(e.target.value)}
                        placeholder="Describe what you're looking for — schools, commute..."
                        className="h-11 w-full rounded-lg bg-[#f3f4f5] ps-9 pe-10 text-sm text-[#191c1d] outline-none focus:bg-white focus:ring-1 focus:ring-[#483579] sm:h-9 sm:pe-8 sm:text-xs"
                      />
                      {aiQuery && (
                        <button
                          type="button"
                          aria-label="Clear AI search"
                          onClick={() => onAiQueryChange('')}
                          className="absolute end-1 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center text-[#7a7581] hover:text-[#191c1d] sm:end-2.5 sm:h-auto sm:w-auto"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="h-11 shrink-0 cursor-pointer rounded-full bg-[#311d61] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#483579] sm:h-9"
                    >
                      Find properties
                    </button>
                  </form>

                  <div className="no-scrollbar mt-2 flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:pb-0">
                    {AI_SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => {
                          onAiQueryChange(prompt);
                          onExecuteAiSearch(prompt);
                        }}
                        className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1.5 text-[11px] font-medium text-[#311d61] transition-colors hover:border-[#483579] hover:bg-[#e9ddff]/50 sm:py-0.5"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Option 3 Section 2: Editorial 3-Tile Spotlight Carousel + Centered 4-Stat Strip */}
      <section className="bg-white py-10 sm:py-18">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid items-end gap-4 sm:gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-balance font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl lg:text-4xl">
                {isAr
                  ? 'مساكن استثنائية مختارة في البحرين'
                  : 'Curated Residences Across Bahrain'}
              </h2>
            </div>
            <div className="lg:col-span-6 lg:ps-10">
              <p className="text-sm leading-relaxed text-[#494550] sm:text-base">
                {isAr
                  ? 'نربط المشترين والمستأجرين مباشرة بأفضل العقارات الموثوقة والوكلاء المعتمدين في المملكة.'
                  : 'We connect buyers and tenants directly with verified Bahrain listings, transparent pricing, and experienced property specialists across all five Governorates.'}
              </p>
            </div>
          </div>

          {/* 3-Tile Asymmetric Architectural Gallery matching Option 3 Reference */}
          <div className="mt-6 grid gap-5 sm:mt-8 lg:grid-cols-12">
            {/* Tile 1: Wide Spotlight Property Photo */}
            <div
              onClick={() => onSelectProperty(currentSpotlight)}
              className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl bg-[#edeeef] sm:aspect-[16/11] lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
            >
              <img
                src={currentSpotlight.thumbnail}
                alt={currentSpotlight.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191c1d]/80 via-[#191c1d]/20 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white sm:inset-x-5 sm:bottom-5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#ffdea4]">
                    {currentSpotlight.community}, {currentSpotlight.governorate}
                  </p>
                  <p className="mt-0.5 font-heading text-base font-semibold leading-[1.25] sm:text-lg">
                    {currentSpotlight.title}
                  </p>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#311d61] sm:h-9 sm:w-9">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>

            {/* Tile 2: Middle Preview + Price + Details Button */}
            <div className="flex flex-col justify-between lg:col-span-3">
              <div
                onClick={() => onSelectProperty(secondarySpotlight)}
                className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-2xl bg-[#edeeef]"
              >
                <img
                  src={secondarySpotlight.thumbnail}
                  alt={secondarySpotlight.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-3.5 sm:pt-4">
                <p className="tabular-nums font-heading text-lg font-semibold text-[#191c1d]">
                  {secondarySpotlight.propertyFor === 'rent'
                    ? `Rent ${secondarySpotlight.price.toLocaleString('en-US')} BHD/mo`
                    : `Price from ${secondarySpotlight.price.toLocaleString('en-US')} BHD`}
                </p>
                <p className="mt-1 text-xs text-[#494550]">
                  {secondarySpotlight.community} · {secondarySpotlight.propertyType}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectProperty(secondarySpotlight)}
                  className="mt-3 min-h-[42px] w-full cursor-pointer rounded-full border border-[#e5e7eb] bg-white py-2 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#f8f9fa] sm:min-h-0"
                >
                  View details
                </button>
              </div>
            </div>

            {/* Tile 3: Tall Architectural Frame with < > Carousel Controls */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#edeeef] sm:aspect-[4/4.3] lg:col-span-3 lg:aspect-auto lg:min-h-[320px]">
              <img
                src={tertiarySpotlight.thumbnail}
                alt={tertiarySpotlight.title}
                onClick={() => onSelectProperty(tertiarySpotlight)}
                className="h-full w-full cursor-pointer object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#191c1d]/60 via-transparent to-transparent" />
              <div className="absolute end-3 top-3 flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous spotlight property"
                  onClick={() =>
                    setSpotlightIndex(
                      (i) => (i - 1 + spotlightList.length) % spotlightList.length
                    )
                  }
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm transition-colors hover:bg-[#311d61] hover:text-white sm:h-8 sm:w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next spotlight property"
                  onClick={() =>
                    setSpotlightIndex((i) => (i + 1) % spotlightList.length)
                  }
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm transition-colors hover:bg-[#311d61] hover:text-white sm:h-8 sm:w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
              <div
                onClick={() => onSelectProperty(tertiarySpotlight)}
                className="absolute inset-x-4 bottom-4 cursor-pointer text-white"
              >
                <p className="text-[11px] font-medium text-[#ffdea4]">
                  {tertiarySpotlight.community}
                </p>
                <p className="tabular-nums font-heading text-sm font-semibold">
                  {tertiarySpotlight.price.toLocaleString('en-US')} BHD
                  {tertiarySpotlight.propertyFor === 'rent' ? '/mo' : ''}
                </p>
              </div>
            </div>
          </div>

          {/* 4-Column Centered Bold Statistics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#e5e7eb] pt-8 text-center sm:mt-12 sm:grid-cols-4 sm:gap-6 sm:pt-10">
            {[
              {
                label: isAr ? 'إعلان نشط' : 'Live listings',
                value: stats.listings,
              },
              {
                label: isAr ? 'وكيل معتمد' : 'Expert agents',
                value: stats.agents,
              },
              {
                label: isAr ? 'وكالة عقارية' : 'Agencies',
                value: stats.agencies,
              },
              {
                label: isAr ? 'منطقة مغطاة' : 'Areas covered',
                value: stats.areas,
              },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-xs font-medium text-[#494550]">{stat.label}</p>
                <p className="tabular-nums mt-1 font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:mt-1.5 sm:text-4xl">
                  {stat.value.toLocaleString('en-US')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
