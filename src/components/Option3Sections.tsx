import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Award,
} from 'lucide-react';
import { GOVERNORATES, AGENTS, Property } from '../data/manzilData';
import { WhatsAppIcon } from './PropertyCard';

interface Option3GovernorateProps {
  lang: 'en' | 'ar';
  onSelectGovernorate: (govKey: string) => void;
}

export const Option3GovernorateSpotlight: React.FC<Option3GovernorateProps> = ({
  lang,
  onSelectGovernorate,
}) => {
  const [selectedGov, setSelectedGov] = useState(GOVERNORATES[0]);
  const isAr = lang === 'ar';

  return (
    <section id="governorates" className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid items-center gap-6 overflow-hidden rounded-3xl border border-[#e9ddff] bg-[#f4f0fb] p-4 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:p-12">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="text-balance font-heading text-xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
              {isAr
                ? 'استكشف العقارات عبر محافظات البحرين'
                : 'Discover Properties Across Bahrain'}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#494550] sm:mt-3 sm:text-base">
              {isAr
                ? 'تصفح 48 منطقة سكنية وتجارية عبر المحافظات الخمس مع وصول مباشر للوكلاء.'
                : 'Explore 48 neighbourhoods across all five Governorates — from Bahrain Bay and Seef to Saar, Jasra, and Amwaj Islands.'}
            </p>

            <div className="no-scrollbar mt-4 flex w-full min-w-0 items-center gap-2 overflow-x-auto pb-1 sm:mt-5 sm:flex-wrap sm:pb-0">
              {GOVERNORATES.map((gov) => {
                const active = selectedGov.key === gov.key;
                return (
                  <button
                    key={gov.key}
                    type="button"
                    onClick={() => setSelectedGov(gov)}
                    className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#311d61] text-white'
                        : 'border border-[#e5e7eb] bg-white text-[#494550] hover:border-[#483579] hover:text-[#311d61]'
                    }`}
                  >
                    {gov.key}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onSelectGovernorate(selectedGov.key)}
              className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#311d61] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#483579] sm:mt-6 sm:w-auto sm:px-6 sm:text-sm"
            >
              <span className="truncate">Explore {selectedGov.name}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="relative min-w-0 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-4 shadow-sm sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] pb-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#311d61] text-[#ffdea4] shadow-xs sm:h-11 sm:w-11">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-semibold leading-snug text-[#191c1d] sm:text-lg">
                      {selectedGov.name}
                    </h3>
                    <p className="tabular-nums text-xs text-[#494550]">
                      {selectedGov.areas.length} Bahrain neighbourhoods covered
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectGovernorate(selectedGov.key)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline"
                >
                  <span>Filter listings</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 sm:mt-5 sm:grid-cols-3 sm:gap-2.5">
                {selectedGov.areas.map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => onSelectGovernorate(selectedGov.key)}
                    className="flex min-h-[42px] min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-2 text-start text-xs font-medium text-[#191c1d] transition-colors hover:border-[#483579] hover:bg-[#e9ddff]/45 hover:text-[#311d61]"
                  >
                    <span className="leading-snug">{area}</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0 text-[#483579]" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface Option3HowItWorksProps {
  lang: 'en' | 'ar';
  onOpenSaved: () => void;
  onScrollTo: (id: string) => void;
  onOpenMortgage: () => void;
}

export const Option3HowItWorksAccordion: React.FC<Option3HowItWorksProps> = ({
  lang,
  onOpenSaved,
  onScrollTo,
  onOpenMortgage,
}) => {
  const [openIdx, setOpenIdx] = useState(0);
  const isAr = lang === 'ar';

  const items = [
    {
      title: isAr ? '1. ابحث وصفّ حسب احتياجك' : 'Search & filter across Bahrain',
      body: 'Use smart filters by location, property type, bedrooms, and BHD budget — or describe your lifestyle with Manzil AI Beta to instantly surface the best matching homes.',
      ctaLabel: 'Start searching',
      onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    },
    {
      title: isAr ? '2. احفظ العقارات وقارنها' : 'Shortlist & compare verified listings',
      body: 'Save your favourite villas, apartments, and off-plan residences, inspect high-resolution photography, floor sizes in m², and inclusive or exclusive EWA details.',
      ctaLabel: 'Open saved list',
      onClick: onOpenSaved,
    },
    {
      title: isAr ? '3. تواصل مع الوكيل مباشرة' : 'Talk directly to the listing agent',
      body: 'Call or WhatsApp Manzil’s licensed Bahrain property specialists and partner agencies directly from any listing card — transparent guidance with zero middlemen.',
      ctaLabel: 'Meet our agents',
      onClick: () => onScrollTo('agents'),
    },
    {
      title: isAr ? '4. المشاريع الجديدة والتمويل العقاري' : 'Explore off-plan projects & Bahrain mortgage plans',
      body: 'Estimate monthly BHD payments with our interactive Bahrain Mortgage Calculator or register interest in landmark developments like Marassi Shores Residences.',
      ctaLabel: 'Calculate mortgage',
      onClick: onOpenMortgage,
    },
  ];

  return (
    <section className="bg-white py-10 sm:py-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid items-end gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl lg:text-4xl">
              {isAr ? 'كيف يعمل منزل' : 'How Manzil works'}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:ps-10">
            <p className="text-sm leading-relaxed text-[#494550] sm:text-base">
              {isAr
                ? 'من البحث إلى استلام المفاتيح بثلاث خطوات واضحة ومباشرة.'
                : 'From search to keys in three simple steps — built for buyers, tenants, and investors in Bahrain.'}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3 sm:mt-8">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.title}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#483579]/35 bg-[#f8f9fa]'
                    : 'border-[#e5e7eb] bg-white hover:border-[#483579]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[54px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-start sm:px-6 sm:py-5"
                >
                  <span className="font-heading text-sm font-semibold text-[#191c1d] sm:text-lg">
                    {item.title}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#483579] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#e5e7eb] px-4 pt-3.5 pb-5 sm:px-6 sm:pt-4 sm:pb-6">
                    <p className="max-w-3xl text-sm leading-relaxed text-[#494550]">
                      {item.body}
                    </p>
                    <button
                      type="button"
                      onClick={item.onClick}
                      className="mt-3.5 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#311d61] hover:underline sm:mt-4 sm:min-h-0"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface Option3AgentsSliderProps {
  lang: 'en' | 'ar';
  properties: Property[];
  onSelectAgent: (agentId: number) => void;
}

export const Option3AgentsSlider: React.FC<Option3AgentsSliderProps> = ({
  lang,
  properties,
  onSelectAgent,
}) => {
  const [idx, setIdx] = useState(1);
  const agent = AGENTS[idx % AGENTS.length];
  const listingsCount = properties.filter((p) => p.agent.id === agent.id).length;
  const isAr = lang === 'ar';

  return (
    <section id="agents" className="bg-white py-12 sm:py-18">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="grid items-end gap-4 lg:grid-cols-12">
          <div className="flex items-end justify-between gap-4 lg:col-span-6">
            <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl lg:text-4xl">
              {isAr ? 'تعرف على وكلائنا' : 'Meet our agents'}
            </h2>
            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                aria-label="Previous agent"
                onClick={() => setIdx((i) => (i - 1 + AGENTS.length) % AGENTS.length)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next agent"
                onClick={() => setIdx((i) => (i + 1) % AGENTS.length)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="lg:col-span-6 lg:ps-10">
            <p className="text-sm leading-relaxed text-[#494550] sm:text-base">
              Connect directly with Bahrain property specialists for verified viewings, investment insights, and neighbourhood expertise.
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-4 sm:mt-10">
          <button
            type="button"
            aria-label="Previous agent"
            onClick={() => setIdx((i) => (i - 1 + AGENTS.length) % AGENTS.length)}
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] transition-colors hover:border-[#311d61] hover:text-[#311d61] sm:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="grid min-w-0 flex-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Agent Portrait */}
            <div className="relative aspect-[4/3] max-h-[260px] min-w-0 overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f3f4f5] sm:aspect-[4/4] sm:max-h-none lg:col-span-4 lg:aspect-auto lg:min-h-[300px]">
              {agent.photoUrl ? (
                <img
                  src={agent.photoUrl}
                  alt={agent.name}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#311d61] font-heading text-4xl font-semibold text-white">
                  {agent.name
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)}
                </div>
              )}
            </div>

            {/* Agent Details Card */}
            <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#e9ddff] bg-[#f4f0fb] p-5 sm:p-10 lg:col-span-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#483579]">
                    {agent.agency || 'Manzil Specialist'}
                  </span>
                  {agent.isSuperagent && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#311d61]">
                      <Award className="h-4 w-4 text-[#483579]" />
                      SuperAgent
                    </span>
                  )}
                </div>

                <h3 className="mt-2.5 font-heading text-xl font-semibold text-[#191c1d] sm:mt-3 sm:text-3xl">
                  {agent.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#483579] sm:text-sm">
                  {agent.designation}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#191c1d] sm:mt-5 sm:text-base">
                  “Dedicated to transparent guidance across Bahrain’s residential and waterfront communities — from Bahrain Bay and Seef to Saar, Jasra, and Amwaj Islands.”
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e7eb] pt-4 sm:mt-8 sm:gap-4 sm:pt-5">
                <button
                  type="button"
                  onClick={() => onSelectAgent(agent.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#311d61] hover:underline"
                >
                  <span className="tabular-nums">
                    {listingsCount > 0
                      ? `View ${listingsCount} active listings`
                      : 'Explore Manzil portfolio'}
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#e5e7eb] bg-white px-5 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call</span>
                  </a>
                  <a
                    href={`https://wa.me/${agent.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp ${agent.name}`}
                    title="WhatsApp"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white transition-opacity hover:opacity-90"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next agent"
            onClick={() => setIdx((i) => (i + 1) % AGENTS.length)}
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] transition-colors hover:border-[#311d61] hover:text-[#311d61] sm:inline-flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Agent Quick Selector Strip (Horizontal scroller on mobile) */}
        <div className="no-scrollbar mt-5 flex items-center gap-2 overflow-x-auto pb-1 sm:mt-6 sm:flex-wrap sm:justify-center sm:pb-0">
          {AGENTS.map((a, i) => (
            <button
              key={a.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                i === idx
                  ? 'bg-[#311d61] font-semibold text-white'
                  : 'border border-[#e5e7eb] bg-[#f8f9fa] text-[#494550] hover:border-[#483579] hover:text-[#311d61]'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface Option3ListBannerProps {
  lang: 'en' | 'ar';
  onOpenListProperty: () => void;
}

export const Option3ListPropertyBanner: React.FC<Option3ListBannerProps> = ({
  lang,
  onOpenListProperty,
}) => {
  const isAr = lang === 'ar';

  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f4f0fb] px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* Flanked Architectural Images matching Option 3 Reference */}
          <img
            src="/assets/manzil/prop-zy3umzqxvfndg7dy.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-0 hidden h-full w-44 object-cover opacity-85 lg:block xl:w-56"
          />
          <img
            src="/assets/manzil/prop-zzrytemy6kgtdeva.webp"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 end-0 hidden h-full w-44 object-cover opacity-85 lg:block xl:w-56"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-transparent via-[#f4f0fb] to-transparent lg:block"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-xl">
            <h2 className="text-balance font-heading text-3xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-4xl lg:text-[2.75rem]">
              {isAr
                ? 'هل لديك عقار للبيع أو الإيجار؟'
                : 'Have a property to rent or sell?'}
            </h2>
            <p className="mx-auto mt-3.5 max-w-md text-sm leading-relaxed text-[#494550] sm:text-base">
              {isAr
                ? 'أعلن مع منزل وتواصل مع مشترين ومستأجرين موثوقين في البحرين.'
                : 'List with Manzil and reach verified buyers and tenants across Bahrain.'}
            </p>
            <button
              type="button"
              onClick={onOpenListProperty}
              className="mt-7 inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#311d61] px-7 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#483579]"
            >
              <span>{isAr ? 'أدرج عقارك' : 'List your property'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
