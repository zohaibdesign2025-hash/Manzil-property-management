import React, { useState } from 'react';
import {
  MapPin,
  Sparkles,
  X,
  Home,
  UserCheck,
  Building2,
  Map,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AI_SUGGESTED_PROMPTS,
} from '../data/manzilData';
import { ManzilSearchBar } from './ManzilSearchBar';
import luxuryVillaImg from '../assets/images/luxury_bahrain_villa_1795701942602.jpg';

export interface SearchFilters {
  propertyFor: 'all' | 'sale' | 'rent';
  locations: string[];
  propertyType: string;
  propertyTypes?: string[];
  bedrooms: string;
  bathrooms?: string;
  minPrice?: string;
  maxPrice: string;
  rentalPeriod?: 'Yearly' | 'Monthly' | 'Weekly' | 'Daily';
  amenities?: string[];
  rentIn12?: boolean;
  governorate: string;
  category: 'all' | 'Residential' | 'Commercial';
}

interface HeroOption2Props {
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
  onExploreClick: () => void;
  onOpenMobileSearch: () => void;
}

export const HeroOption2: React.FC<HeroOption2Props> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
  stats,
  onOpenMobileSearch,
}) => {
  const [searchMode, setSearchMode] = useState<'buy' | 'rent' | 'ai'>('buy');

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
      {/* Option 2 Reference Hero Header: Full-bleed Twilight Purple Sky + Luxury Bahrain Villa + Integrated Top Bar + Centered Headline + Compact Bottom Search Bar */}
      <section className="relative overflow-visible bg-white">
        <div className="relative flex min-h-[470px] w-full flex-col justify-between gap-6 bg-[#27164e] sm:min-h-[500px] sm:gap-0 lg:min-h-[540px]">
          {/* Clipped Media & Scrim Layer so dropdown menus can overflow cleanly */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src={luxuryVillaImg}
              alt="Luxury contemporary villa in Bahrain with private infinity pool"
              className="h-full w-full object-cover object-[center_48%]"
            />

            {/* Subtle Manzil Violet Top Sky Scrim for Crystal-Clear Nav & Headline Contrast */}
            <div
              className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#23124a]/75 via-[#311d61]/35 to-transparent sm:h-80"
              aria-hidden="true"
            />

            {/* Subtle Bottom Lawn Contrast Scrim behind Compact Search Bar */}
            <div
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#191c1d]/45 to-transparent"
              aria-hidden="true"
            />
          </div>

          {/* Centered Display Headline positioned cleanly in the open sky above the villa roofline */}
          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pt-24 text-center sm:px-8 sm:pt-32">
            <h1 className="text-balance mx-auto max-w-3xl font-heading text-[clamp(1.85rem,7.2vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(24,12,54,0.45)] sm:text-[clamp(2.1rem,4.3vw,3.7rem)] sm:leading-[1.05]">
              {isAr ? (
                'اعثر على منزلك القادم في البحرين'
              ) : (
                <>
                  Find Your Next Home
                  <br className="hidden sm:inline" /> in Bahrain
                </>
              )}
            </h1>
            <p className="mx-auto mt-2 max-w-xl text-xs font-normal leading-relaxed tracking-[0.01em] text-white/85 sm:text-sm">
              {isAr
                ? 'فلل فاخرة وشقق ومشاريع حصرية في جميع محافظات المملكة.'
                : 'Curated villas, waterfront residences, and investment homes across the Kingdom.'}
            </p>
          </div>

          {/* Compact White Search Bar always anchored at the bottom of the hero image */}
          <div className="relative z-20 mx-auto mt-auto w-full max-w-4xl px-3 pb-4 sm:px-8 sm:pb-6">
            <div className="rounded-2xl border border-[#e5e7eb] bg-white px-3 py-2.5 shadow-[0_20px_50px_rgba(24,12,54,0.22)] sm:px-4 sm:py-3">
              {/* Slim Mode Switch Row */}
              <div className="flex items-center justify-between gap-2 pb-2">
                <div className="no-scrollbar inline-flex max-w-full items-center overflow-x-auto rounded-lg bg-[#f3f4f5] p-0.5">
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
                        className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap sm:px-3 ${
                          active
                            ? 'bg-[#311d61] text-white shadow-xs'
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

              {/* Mobile Single Trigger -> Full-Screen Modal; Desktop Manzil 5-Dropdown Search Bar */}
              {effectiveTab !== 'ai' ? (
                <>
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
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#311d61] text-white">
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <ManzilSearchBar
                    lang={lang}
                    filters={filters}
                    onUpdateFilters={onUpdateFilters}
                    onExecuteSearch={onExecuteSearch}
                    variant="option2"
                  />
                </>
              ) : (
                /* Compact Manzil AI Beta Lifestyle Search */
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
                        placeholder="Describe your lifestyle — schools, commute, family size..."
                        className="h-11 w-full rounded-lg bg-[#f3f4f5] ps-9 pe-10 text-sm text-[#191c1d] outline-none transition-colors focus:bg-white focus:ring-1 focus:ring-[#483579] sm:h-9 sm:pe-8 sm:text-xs"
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
                      className="h-11 shrink-0 cursor-pointer rounded-lg bg-[#483579] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#311d61] sm:h-9"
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
                        className="shrink-0 cursor-pointer whitespace-nowrap rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1.5 text-[11px] font-medium text-[#311d61] transition-colors hover:border-[#483579] hover:bg-[#e9ddff]/50 sm:py-0.5"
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

      {/* Option 2 Asymmetric About + Bordered Statistics Cards */}
      <section className="bg-white pt-9 pb-11 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#483579]">
                {isAr ? 'منصة منزل البحرين' : 'Bahrain Real Estate'}
              </p>
            </div>

            <div className="lg:col-span-8">
              <p className="font-heading text-xl font-medium leading-[1.25] tracking-[-0.025em] text-[#191c1d] sm:text-[1.75rem]">
                {isAr
                  ? 'تصفح مئات الفلل والشقق للبيع والإيجار في جميع أنحاء المملكة.'
                  : 'Browse hundreds of villas and apartments for sale and rent across the Kingdom.'}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#494550] sm:mt-4 sm:text-base">
                {isAr
                  ? 'ابحث بالفلاتر الذكية أو صف أسلوب حياتك عبر منزل AI للعثور على العقار الأنسب لك في المحافظات الخمس.'
                  : 'Use smart filters or describe your lifestyle with Manzil AI to shortlist verified homes, compare details, and message listing agents directly with no middlemen.'}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-4 sm:gap-4">
                {[
                  {
                    value: stats.listings,
                    label: isAr ? 'إعلان نشط' : 'Live listings',
                    icon: <Home className="h-4 w-4" />,
                  },
                  {
                    value: stats.agents,
                    label: isAr ? 'وكيل معتمد' : 'Expert agents',
                    icon: <UserCheck className="h-4 w-4" />,
                  },
                  {
                    value: stats.agencies,
                    label: isAr ? 'وكالة عقارية' : 'Agencies',
                    icon: <Building2 className="h-4 w-4" />,
                  },
                  {
                    value: stats.areas,
                    label: isAr ? 'منطقة مغطاة' : 'Areas covered',
                    icon: <Map className="h-4 w-4" />,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] p-3.5 sm:p-5"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#e9ddff] text-[#311d61]">
                      {stat.icon}
                    </span>
                    <div className="tabular-nums mt-3 font-heading text-2xl font-bold tracking-tight text-[#191c1d] sm:mt-4 sm:text-3xl">
                      {stat.value.toLocaleString('en-US')}
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#494550]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
