import React, { useState, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  Building2,
  Calculator,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  GOVERNORATES,
  AGENCIES,
  AI_SUGGESTED_PROMPTS,
} from '../data/manzilData';

interface Option4MarketOverviewProps {
  lang: 'en' | 'ar';
  stats: {
    listings: number;
    agents: number;
    agencies: number;
    areas: number;
  };
  onQuickFilter: (forType: 'sale' | 'rent' | 'commercial') => void;
  onScrollTo: (id: string) => void;
}

export const Option4MarketSnapshot: React.FC<Option4MarketOverviewProps> = ({
  lang,
  stats,
  onQuickFilter,
  onScrollTo,
}) => {
  const [mode, setMode] = useState<'rent' | 'sale'>('rent');
  const isAr = lang === 'ar';

  return (
    <section className="bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid items-center gap-6 rounded-3xl border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:gap-8 sm:p-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#483579]">
              {isAr ? 'أرقام السوق في البحرين' : 'Manzil Bahrain Overview'}
            </p>
            <h2 className="mt-2 font-heading text-xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
              {isAr
                ? 'تصفح إحصاءات العقارات في البحرين'
                : 'Browse verified Bahrain listings'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#494550]">
              Explore live residential and commercial inventory across all five Governorates, backed by verified specialists and direct agency contacts.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={() => onQuickFilter(mode)}
                className="min-h-[42px] cursor-pointer rounded-xl bg-[#311d61] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#483579] sm:min-h-0"
              >
                Start searching
              </button>
              <button
                type="button"
                onClick={() => onScrollTo('featured-properties')}
                className="min-h-[42px] cursor-pointer rounded-xl border border-[#e5e7eb] bg-white px-5 py-2.5 text-xs font-semibold text-[#311d61] hover:border-[#311d61] sm:min-h-0"
              >
                View featured
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
              <div className="inline-flex rounded-xl border border-[#e5e7eb] bg-white p-1">
                {[
                  { id: 'rent' as const, label: 'To rent' },
                  { id: 'sale' as const, label: 'For sale' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setMode(t.id)}
                    className={`cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                      mode === t.id
                        ? 'bg-[#e9ddff] text-[#311d61]'
                        : 'text-[#494550] hover:text-[#191c1d]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="text-xs font-medium text-[#494550]">
                Kingdom of Bahrain · Updated live
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: isAr ? 'إعلان نشط' : 'Live listings', value: stats.listings },
                { label: isAr ? 'وكيل معتمد' : 'Expert agents', value: stats.agents },
                { label: isAr ? 'وكالة عقارية' : 'Agencies', value: stats.agencies },
                { label: isAr ? 'منطقة مغطاة' : 'Areas covered', value: stats.areas },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-[#e5e7eb] bg-white p-4 text-center shadow-2xs"
                >
                  <p className="text-xs font-medium text-[#494550]">{stat.label}</p>
                  <p className="tabular-nums mt-2 font-heading text-2xl font-semibold text-[#311d61] sm:text-3xl">
                    {stat.value.toLocaleString('en-US')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface Option4TopCommunitiesProps {
  onSelectArea: (area: string) => void;
  onSelectGovernorate: (govKey: string) => void;
}

const TOP_BAHRAIN_COMMUNITIES = [
  {
    name: 'Bahrain Bay',
    gov: 'Capital',
    image: '/assets/manzil/prop-zy3umzqxvfndg7dy.webp',
    subtitle: 'Waterfront towers & luxury apartments',
  },
  {
    name: 'Amwaj Islands',
    gov: 'Muharraq',
    image: '/assets/manzil/prop-eboillr2iiz4pq1h.webp',
    subtitle: 'Beachfront villas & marina lifestyle',
  },
  {
    name: 'Saar',
    gov: 'Northern',
    image: '/assets/manzil/prop-txmw900rtod86t5w.webp',
    subtitle: 'Family compounds near top schools',
  },
  {
    name: 'Seef',
    gov: 'Capital',
    image: '/assets/manzil/prop-p7omqnhmewvivqc5.webp',
    subtitle: 'Walk-to-work residences & offices',
  },
  {
    name: 'Juffair',
    gov: 'Capital',
    image: '/assets/manzil/prop-plnky2oyxu4464bf.webp',
    subtitle: 'High-ROI investments & modern villas',
  },
  {
    name: 'Jasra',
    gov: 'Northern',
    image: '/assets/manzil/prop-ltnaplzdkixpejls.webp',
    subtitle: 'Quiet gardens & causeway access',
  },
];

export const Option4TopCommunities: React.FC<Option4TopCommunitiesProps> = ({
  onSelectArea,
  onSelectGovernorate,
}) => {
  const [selectedGov, setSelectedGov] = useState('All');
  const railRef = useRef<HTMLDivElement>(null);

  const visibleCommunities =
    selectedGov === 'All'
      ? TOP_BAHRAIN_COMMUNITIES
      : TOP_BAHRAIN_COMMUNITIES.filter((c) => c.gov === selectedGov);

  return (
    <section id="governorates" className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e9ddff] text-[#311d61]">
              <MapPin className="h-4 w-4" />
            </span>
            <h2 className="font-heading text-lg font-semibold tracking-[-0.02em] text-[#191c1d] sm:text-2xl">
              Search by top Bahrain communities
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Scroll communities left"
              onClick={() => railRef.current?.scrollBy({ left: -320, behavior: 'smooth' })}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61] sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Scroll communities right"
              onClick={() => railRef.current?.scrollBy({ left: 320, behavior: 'smooth' })}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61] sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Governorate Filter Tabs (Horizontal scroller on mobile) */}
        <div className="no-scrollbar -mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
          {['All', ...GOVERNORATES.map((g) => g.key)].map((govKey) => (
            <button
              key={govKey}
              type="button"
              onClick={() => setSelectedGov(govKey)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedGov === govKey
                  ? 'border-[#311d61] bg-[#e9ddff] text-[#311d61]'
                  : 'border-[#e5e7eb] bg-white text-[#494550] hover:border-[#483579]/40'
              }`}
            >
              {govKey === 'All' ? 'All Governorates' : `${govKey} Gov.`}
            </button>
          ))}
        </div>

        <div
          ref={railRef}
          className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-6 sm:gap-5 sm:px-0"
        >
          {visibleCommunities.map((comm) => (
            <div
              key={comm.name}
              className="flex w-[76vw] max-w-[290px] flex-none snap-start flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-3.5 shadow-2xs transition-all hover:border-[#483579]/40 hover:shadow-md sm:w-72 sm:max-w-none"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#edeeef]">
                  <img
                    src={comm.image}
                    alt={comm.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-2.5 start-2.5 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                    {comm.gov} Governorate
                  </span>
                </div>
                <h3 className="mt-3 font-heading text-sm font-semibold text-[#191c1d]">
                  {comm.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#494550]">
                  {comm.subtitle}
                </p>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onSelectArea(comm.name)}
                  className="min-h-[40px] cursor-pointer rounded-lg border border-[#e5e7eb] bg-white py-2 text-xs font-semibold text-[#311d61] hover:border-[#311d61] hover:bg-[#f8f9fa] sm:min-h-0"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => onSelectGovernorate(comm.gov)}
                  className="min-h-[40px] cursor-pointer rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] py-2 text-xs font-semibold text-[#191c1d] hover:border-[#311d61] hover:text-[#311d61] sm:min-h-0"
                >
                  Explore area
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface Option4MortgagePreApprovalProps {
  onOpenMortgage: (initialPrice: number) => void;
}

export const Option4MortgagePreApproval: React.FC<Option4MortgagePreApprovalProps> = ({
  onOpenMortgage,
}) => {
  const [priceInput, setPriceInput] = useState('185000');

  return (
    <section className="bg-white py-6">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid items-center gap-5 rounded-2xl border border-[#e9ddff] bg-[#f4f0fb] p-4 sm:gap-6 sm:p-8 lg:grid-cols-12">
          <div className="flex min-w-0 items-start gap-4 lg:col-span-7">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#311d61] shadow-xs sm:flex">
              <Calculator className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <h2 className="font-heading text-lg font-semibold text-[#191c1d] sm:text-2xl">
                Get started on your{' '}
                <span className="text-[#311d61]">Bahrain mortgage estimate</span>
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#494550] sm:space-y-1 sm:text-sm">
                <li className="flex items-start gap-2 sm:items-center">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#483579] sm:mt-0" />
                  <span>Calculate monthly BHD payments up to 25-year tenure</span>
                </li>
                <li className="flex items-start gap-2 sm:items-center">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#483579] sm:mt-0" />
                  <span>Compare down payment scenarios from 20% across Bahrain properties</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row lg:col-span-5">
            <input
              type="number"
              min={30000}
              step={5000}
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              aria-label="Property price in BHD"
              placeholder="Property Price (BHD)"
              className="h-11 w-full min-w-0 rounded-xl border border-[#e5e7eb] bg-white px-4 text-sm font-medium text-[#191c1d] outline-none focus:border-[#483579] sm:w-auto sm:flex-1"
            />
            <button
              type="button"
              onClick={() => onOpenMortgage(Number(priceInput) || 185000)}
              className="h-11 w-full shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#483579] sm:w-auto sm:text-sm"
            >
              Calculate Mortgage
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

interface Option4PartnerAgenciesProps {
  onOpenAgencies: () => void;
}

export const Option4PartnerAgencies: React.FC<Option4PartnerAgenciesProps> = ({
  onOpenAgencies,
}) => {
  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-semibold text-[#191c1d] sm:text-2xl">
            Partner agencies in Bahrain
          </h2>
          <button
            type="button"
            onClick={onOpenAgencies}
            className="min-h-[40px] shrink-0 cursor-pointer rounded-xl border border-[#e5e7eb] bg-white px-4 py-2 text-xs font-semibold text-[#311d61] hover:border-[#311d61] sm:min-h-0"
          >
            All agencies
          </button>
        </div>

        <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-5">
          {AGENCIES.map((agency) => (
            <button
              key={agency.id}
              type="button"
              onClick={onOpenAgencies}
              className="flex w-[72vw] max-w-[260px] flex-none snap-start cursor-pointer flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-4 text-start transition-all hover:border-[#483579]/40 hover:shadow-md sm:w-auto sm:max-w-none"
            >
              <div className="flex min-h-[48px] items-center gap-2.5 border-b border-[#f3f4f5] pb-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e9ddff] text-[#311d61]">
                  <Building2 className="h-4 w-4" />
                </span>
                <span className="font-heading text-xs font-semibold leading-snug text-[#191c1d]">
                  {agency.name}
                </span>
              </div>
              <div className="pt-3">
                <p className="text-xs font-medium leading-snug text-[#494550]">
                  {agency.specialty}
                </p>
                <p className="tabular-nums mt-1 text-[11px] font-semibold text-[#483579]">
                  {agency.listingsCount} active listings
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface Option4AiBannerProps {
  aiQuery: string;
  onAiQueryChange: (q: string) => void;
  onExecuteAiSearch: (promptOverride?: string) => void;
}

export const Option4ManzilAiBanner: React.FC<Option4AiBannerProps> = ({
  aiQuery,
  onAiQueryChange,
  onExecuteAiSearch,
}) => {
  return (
    <section className="bg-white py-6 sm:py-8">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl bg-[#311d61] p-4 text-white sm:gap-8 sm:p-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#ffdea4]">
              <Sparkles className="h-4 w-4" />
              <span>Manzil AI</span>
              <span className="rounded bg-[#ffdea4] px-1.5 py-0.5 text-[10px] font-bold text-[#261900]">
                BETA
              </span>
            </div>
            <h2 className="mt-3 font-heading text-xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Describe your lifestyle — Manzil AI finds your match.
            </h2>
            <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/80">
              Search naturally by commute, nearby Bahrain schools, sea view, pool, or budget in BHD.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onExecuteAiSearch();
              }}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <div className="relative min-w-0 flex-1">
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => onAiQueryChange(e.target.value)}
                  placeholder="Describe what you're looking for..."
                  className="h-11 w-full rounded-xl bg-white px-4 pe-10 text-sm text-[#191c1d] outline-none sm:pe-9"
                />
                {aiQuery && (
                  <button
                    type="button"
                    aria-label="Clear AI search"
                    onClick={() => onAiQueryChange('')}
                    className="absolute end-1 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center text-[#7a7581] sm:end-3 sm:h-auto sm:w-auto"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                className="h-11 w-full shrink-0 cursor-pointer rounded-xl bg-[#ffdea4] px-6 text-xs font-bold text-[#261900] transition-opacity hover:opacity-90 sm:w-auto sm:text-sm"
              >
                Find properties
              </button>
            </form>

            <div className="no-scrollbar mt-3 flex w-full min-w-0 items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:pb-0">
              {AI_SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => {
                    onAiQueryChange(prompt);
                    onExecuteAiSearch(prompt);
                  }}
                  className="shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/20 sm:py-1"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface Option4DirectoryProps {
  onSelectArea: (area: string) => void;
  onSelectType: (type: string) => void;
}

export const Option4ExploreDirectory: React.FC<Option4DirectoryProps> = ({
  onSelectArea,
  onSelectType,
}) => {
  const [selectedGovKey, setSelectedGovKey] = useState<string>('Capital');
  const currentGov =
    GOVERNORATES.find((g) => g.key === selectedGovKey) || GOVERNORATES[0];

  return (
    <section className="bg-white py-10 sm:py-12">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <h2 className="font-heading text-xl font-semibold text-[#191c1d] sm:text-2xl">
          Explore more across Bahrain
        </h2>

        <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto border-b border-[#e5e7eb] px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-4">
          {GOVERNORATES.map((gov) => (
            <button
              key={gov.key}
              type="button"
              onClick={() => setSelectedGovKey(gov.key)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedGovKey === gov.key
                  ? 'border-[#311d61] bg-[#e9ddff] text-[#311d61]'
                  : 'border-[#e5e7eb] bg-white text-[#494550] hover:border-[#483579]/40'
              }`}
            >
              {gov.name}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-1.5 min-[380px]:grid-cols-2 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-2.5 lg:grid-cols-4">
          {currentGov.areas.map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => onSelectArea(area)}
              className="flex min-h-[38px] cursor-pointer items-center justify-between gap-2 py-1.5 text-start text-xs font-medium text-[#494550] transition-colors hover:text-[#311d61] sm:min-h-0 sm:py-1"
            >
              <span className="leading-snug">{area}</span>
              <ArrowRight className="h-3 w-3 shrink-0 opacity-50" />
            </button>
          ))}
        </div>

        <div className="mt-6 border-t border-[#e5e7eb] pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-full text-xs font-semibold text-[#191c1d] sm:w-auto">
              Popular property types:
            </span>
            {['Apartment', 'Villa', 'Townhouse', 'Penthouse', 'Office', 'Land'].map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => onSelectType(type)}
                  className="min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1.5 text-xs font-medium text-[#311d61] hover:border-[#311d61] sm:min-h-0"
                >
                  {type}s in Bahrain
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
