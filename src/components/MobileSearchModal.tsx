import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  X,
  Check,
  MapPin,
  ChevronDown,
  ChevronUp,
  Building2,
  BedDouble,
  Banknote,
  Sparkles,
} from 'lucide-react';
import {
  GOVERNORATES,
  Property,
  filterProperties,
} from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';

interface MobileSearchModalProps {
  open: boolean;
  lang: 'en' | 'ar';
  properties: Property[];
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  onSwitchToAi?: () => void;
  onClose: () => void;
}

const INITIAL_PROPERTY_TYPE_CHIPS = [
  'Apartment',
  'Office Space',
  'Retail',
  'Villa',
  'Shop',
  'Townhouse',
];

const EXTRA_PROPERTY_TYPE_CHIPS = [
  'Penthouse',
  'Duplex',
  'Land',
  'Warehouse',
  'Compound',
  'Building',
];

const BEDROOM_OPTIONS = ['Studio', '1', '2', '3', '4', '5', '6', '7+'];
const BATHROOM_OPTIONS = ['1', '2', '3', '4', '5', '6', '7+'];

export const MobileSearchModal: React.FC<MobileSearchModalProps> = ({
  open,
  lang,
  properties,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  onSwitchToAi,
  onClose,
}) => {
  const [areaQuery, setAreaQuery] = useState('');
  const [citiesDropdownOpen, setCitiesDropdownOpen] = useState(false);
  const [showMoreTypes, setShowMoreTypes] = useState(false);
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (citiesDropdownOpen) setCitiesDropdownOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, citiesDropdownOpen, onClose]);

  const matchingCount = useMemo(
    () => filterProperties(properties, filters).length,
    [properties, filters]
  );

  if (!open) return null;

  const isRentMode = filters.propertyFor === 'rent';

  const pricePresets = isRentMode
    ? [
        { value: '', label: isAr ? 'أي سعر' : 'Any' },
        { value: '600', label: '≤ 600' },
        { value: '1000', label: '≤ 1,000' },
        { value: '1500', label: '≤ 1,500' },
        { value: '2500', label: '≤ 2,500' },
      ]
    : [
        { value: '', label: isAr ? 'أي سعر' : 'Any' },
        { value: '75000', label: '≤ 75k' },
        { value: '120000', label: '≤ 120k' },
        { value: '200000', label: '≤ 200k' },
        { value: '350000', label: '≤ 350k' },
      ];

  const selectedTypes =
    filters.propertyTypes ?? (filters.propertyType ? [filters.propertyType] : []);

  const visibleTypeChips = showMoreTypes
    ? [...INITIAL_PROPERTY_TYPE_CHIPS, ...EXTRA_PROPERTY_TYPE_CHIPS]
    : INITIAL_PROPERTY_TYPE_CHIPS;

  const togglePropertyType = (typeName: string) => {
    const exists = selectedTypes.includes(typeName);
    const next = exists
      ? selectedTypes.filter((t) => t !== typeName)
      : [...selectedTypes, typeName];
    onUpdateFilters({
      ...filters,
      propertyTypes: next,
      propertyType: next.length === 1 ? next[0] : '',
    });
  };

  const toggleLocation = (area: string) => {
    const exists = filters.locations.includes(area);
    const next = exists
      ? filters.locations.filter((l) => l !== area)
      : [...filters.locations, area];
    onUpdateFilters({ ...filters, locations: next, governorate: '' });
  };

  const handleClearAll = () => {
    setAreaQuery('');
    onUpdateFilters({
      propertyFor: 'all',
      locations: [],
      propertyType: '',
      propertyTypes: [],
      bedrooms: '',
      bathrooms: '',
      minPrice: '',
      maxPrice: '',
      rentalPeriod: 'Yearly',
      amenities: [],
      rentIn12: false,
      governorate: '',
      category: 'all',
    });
  };

  const handlePurposeChange = (
    mode: 'buy' | 'rent' | 'commercial_buy' | 'commercial_rent'
  ) => {
    if (mode === 'buy') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'sale',
        category: 'Residential',
        minPrice: '',
        maxPrice: '',
      });
    } else if (mode === 'rent') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'rent',
        category: 'Residential',
        minPrice: '',
        maxPrice: '',
      });
    } else if (mode === 'commercial_buy') {
      onUpdateFilters({
        ...filters,
        propertyFor: 'sale',
        category: 'Commercial',
        minPrice: '',
        maxPrice: '',
      });
    } else {
      onUpdateFilters({
        ...filters,
        propertyFor: 'rent',
        category: 'Commercial',
        minPrice: '',
        maxPrice: '',
      });
    }
  };

  const normalizedQuery = areaQuery.trim().toLowerCase();
  const filteredGovernorates = GOVERNORATES.map((g) => ({
    ...g,
    filteredAreas: g.areas.filter((a) =>
      a.toLowerCase().includes(normalizedQuery)
    ),
  })).filter((g) => g.filteredAreas.length > 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Bahrain properties"
      className="fixed inset-0 z-50 flex flex-col bg-white md:hidden"
    >
      {/* Top Search Header with Direct Cities & Areas Dropdown Anchor */}
      <div className="relative z-30 border-b border-[#e5e7eb] bg-white px-3.5 pt-3 pb-3 sm:px-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#191c1d] hover:bg-[#f3f4f5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div
            className={`flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border px-3 transition-colors ${
              citiesDropdownOpen
                ? 'border-[#311d61] bg-white ring-2 ring-[#311d61]/15'
                : 'border-transparent bg-[#f3f4f5]'
            }`}
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#494550]" />
            <input
              type="text"
              value={areaQuery}
              onFocus={() => setCitiesDropdownOpen(true)}
              onChange={(e) => {
                setAreaQuery(e.target.value);
                if (!citiesDropdownOpen) setCitiesDropdownOpen(true);
              }}
              placeholder={
                filters.locations.length > 0
                  ? `${filters.locations.length} ${
                      filters.locations.length === 1 ? 'area' : 'areas'
                    } selected`
                  : filters.governorate
                  ? `${filters.governorate} Governorate`
                  : isAr
                  ? 'اختر المدن والمناطق'
                  : 'Select cities & areas'
              }
              className="w-full min-w-0 bg-transparent text-sm text-[#191c1d] outline-none placeholder:text-[#494550]"
            />
            {areaQuery && (
              <button
                type="button"
                aria-label="Clear area search"
                onClick={() => setAreaQuery('')}
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#7a7581] hover:text-[#191c1d]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            <button
              type="button"
              aria-label={
                citiesDropdownOpen
                  ? 'Hide cities and areas'
                  : 'Show cities and areas'
              }
              aria-expanded={citiesDropdownOpen}
              onClick={() => setCitiesDropdownOpen((v) => !v)}
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#311d61] hover:bg-[#e9ddff]/50"
            >
              {citiesDropdownOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Selected Cities / Areas Chips */}
        {(filters.locations.length > 0 || filters.governorate) && (
          <div className="no-scrollbar mt-2.5 flex items-center gap-2 overflow-x-auto pb-0.5 ps-12">
            {filters.governorate && (
              <button
                type="button"
                onClick={() => onUpdateFilters({ ...filters, governorate: '' })}
                className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#311d61] bg-[#e9ddff]/40 px-2.5 py-1 text-xs font-medium text-[#311d61]"
              >
                <span>{filters.governorate} Governorate</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {filters.locations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => toggleLocation(loc)}
                className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-[#311d61] bg-[#e9ddff]/40 px-2.5 py-1 text-xs font-medium text-[#311d61]"
              >
                <span>{loc}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        )}

        {/* Dropdown Directly Attached to Top Select Cities & Areas Bar */}
        {citiesDropdownOpen && (
          <div className="absolute inset-x-3.5 top-full z-40 mt-1.5 flex max-h-[60dvh] flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_20px_48px_rgba(24,12,54,0.22)]">
            <div className="flex-1 overflow-y-auto">
              {filteredGovernorates.length === 0 ? (
                <p className="p-5 text-center text-xs text-[#494550]">
                  No Bahrain area matches "{areaQuery}".
                </p>
              ) : (
                filteredGovernorates.map((gov) => (
                  <div key={gov.key}>
                    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#f3f4f5] bg-[#f8f9fa] px-4 py-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#311d61]">
                        {gov.key}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateFilters({
                            ...filters,
                            governorate:
                              filters.governorate === gov.key ? '' : gov.key,
                            locations: [],
                          })
                        }
                        className="min-h-[32px] cursor-pointer px-1 text-[11px] font-semibold text-[#483579] hover:underline"
                      >
                        {filters.governorate === gov.key ? 'Selected ✓' : 'Select all'}
                      </button>
                    </div>
                    <div className="divide-y divide-[#f3f4f5]">
                      {gov.filteredAreas.map((area) => {
                        const checked = filters.locations.includes(area);
                        return (
                          <button
                            key={area}
                            type="button"
                            onClick={() => toggleLocation(area)}
                            className="flex min-h-[44px] w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-start text-sm text-[#191c1d] transition-colors hover:bg-[#f8f9fa]"
                          >
                            <span
                              className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border transition-colors ${
                                checked
                                  ? 'border-[#311d61] bg-[#311d61] text-white'
                                  : 'border-[#cac4d1] bg-white'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3 stroke-[3]" />}
                            </span>
                            <span className="leading-snug">{area}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#e5e7eb] bg-[#f8f9fa] px-4 py-2.5">
              <span className="tabular-nums text-xs text-[#494550]">
                {filters.locations.length > 0
                  ? `${filters.locations.length} selected`
                  : filters.governorate
                  ? `${filters.governorate} Gov.`
                  : 'All Bahrain'}
              </span>
              <button
                type="button"
                onClick={() => setCitiesDropdownOpen(false)}
                className="min-h-[38px] cursor-pointer rounded-lg bg-[#311d61] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tap-outside Backdrop when Cities Dropdown is Open */}
      {citiesDropdownOpen && (
        <div
          aria-hidden="true"
          onClick={() => setCitiesDropdownOpen(false)}
          className="fixed inset-0 z-20 bg-black/25"
        />
      )}

      {/* Scrollable Search Fields Body */}
      <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
        {/* 1. Purpose (Buy, Rent, Commercial buy, Commercial rent) */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#494550]">
            {isAr ? 'الغرض' : 'Purpose'}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {[
              {
                id: 'buy' as const,
                label: isAr ? 'شراء' : 'Buy',
                active:
                  filters.propertyFor === 'sale' &&
                  filters.category !== 'Commercial',
              },
              {
                id: 'rent' as const,
                label: isAr ? 'إيجار' : 'Rent',
                active:
                  filters.propertyFor === 'rent' &&
                  filters.category !== 'Commercial',
              },
              {
                id: 'commercial_buy' as const,
                label: isAr ? 'تجاري للبيع' : 'Commercial buy',
                active:
                  filters.propertyFor === 'sale' &&
                  filters.category === 'Commercial',
              },
              {
                id: 'commercial_rent' as const,
                label: isAr ? 'تجاري للإيجار' : 'Commercial rent',
                active:
                  filters.propertyFor === 'rent' &&
                  filters.category === 'Commercial',
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handlePurposeChange(item.id)}
                className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
                  item.active
                    ? 'border-[#311d61] bg-[#311d61] text-white'
                    : 'border-[#e5e7eb] bg-white text-[#191c1d]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Property Type (Multi-select chips + View more matching Desktop) */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[#311d61]" />
              <h3 className="font-heading text-sm font-semibold text-[#191c1d]">
                {isAr ? 'نوع العقار' : 'Property type'}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setShowMoreTypes((v) => !v)}
              className="cursor-pointer py-1 text-xs font-semibold text-[#483579] hover:underline"
            >
              {showMoreTypes ? 'View less' : 'View more'}
            </button>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {visibleTypeChips.map((chip) => {
              const active = selectedTypes.includes(chip);
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => togglePropertyType(chip)}
                  className={`min-h-[40px] cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#483579] bg-[#483579] text-white'
                      : 'border-[#e5e7eb] bg-white text-[#494550]'
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Bedrooms & Bathrooms */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-[#311d61]" />
              <h3 className="font-heading text-sm font-semibold text-[#191c1d]">
                {isAr ? 'غرف النوم' : 'Bedrooms'}
              </h3>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {BEDROOM_OPTIONS.map((opt) => {
                const value = opt === 'Studio' ? '0' : opt;
                const active =
                  filters.bedrooms === value || filters.bedrooms === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      onUpdateFilters({
                        ...filters,
                        bedrooms: active ? '' : value,
                      })
                    }
                    className={`min-h-[40px] min-w-[44px] cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#483579] bg-[#483579] text-white'
                        : 'border-[#e5e7eb] bg-white text-[#333]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#494550]">
              {isAr ? 'دورات المياه' : 'Bathrooms'}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {BATHROOM_OPTIONS.map((opt) => {
                const active = filters.bathrooms === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      onUpdateFilters({
                        ...filters,
                        bathrooms: active ? '' : opt,
                      })
                    }
                    className={`min-h-[40px] min-w-[44px] cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#483579] bg-[#483579] text-white'
                        : 'border-[#e5e7eb] bg-white text-[#333]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 4. Price (Min / Max BHD inputs + Quick Presets) */}
        <div>
          <div className="flex items-center gap-2">
            <Banknote className="h-4 w-4 text-[#311d61]" />
            <h3 className="font-heading text-sm font-semibold text-[#191c1d]">
              {isAr ? 'السعر (د.ب)' : 'Price (BHD)'}
            </h3>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <input
              type="number"
              min={0}
              value={filters.minPrice ?? ''}
              onChange={(e) =>
                onUpdateFilters({ ...filters, minPrice: e.target.value })
              }
              placeholder="Min. Price (BHD)"
              className="h-11 min-w-0 flex-1 rounded-xl border border-[#e5e7eb] bg-white px-3 text-sm text-[#191c1d] outline-none placeholder:text-[#7a7581] focus:border-[#483579]"
            />
            <span className="h-[1.5px] w-3 shrink-0 bg-[#555363]" />
            <input
              type="number"
              min={0}
              value={filters.maxPrice}
              onChange={(e) =>
                onUpdateFilters({ ...filters, maxPrice: e.target.value })
              }
              placeholder="Max. Price (BHD)"
              className="h-11 min-w-0 flex-1 rounded-xl border border-[#e5e7eb] bg-white px-3 text-sm text-[#191c1d] outline-none placeholder:text-[#7a7581] focus:border-[#483579]"
            />
          </div>
          <div className="no-scrollbar -mx-4 mt-2.5 flex gap-2 overflow-x-auto px-4 pb-1">
            {pricePresets.map((opt) => {
              const active = filters.maxPrice === opt.value && !filters.minPrice;
              return (
                <button
                  key={opt.value || 'any'}
                  type="button"
                  onClick={() =>
                    onUpdateFilters({
                      ...filters,
                      minPrice: '',
                      maxPrice: opt.value,
                    })
                  }
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#311d61] bg-[#e9ddff]/45 text-[#311d61]'
                      : 'border-[#e5e7eb] bg-white text-[#494550]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {onSwitchToAi && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onSwitchToAi();
            }}
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#e9ddff] bg-[#f4f0fb] p-3.5 text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#311d61] text-[#ffdea4]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="flex items-center gap-1.5 text-xs font-bold text-[#311d61]">
                  <span>Manzil AI</span>
                  <span className="rounded bg-[#311d61] px-1.5 py-0.5 text-[9px] font-bold text-[#ffdea4]">
                    BETA
                  </span>
                </p>
                <p className="text-[11px] text-[#494550]">
                  Describe your lifestyle — we find the match
                </p>
              </div>
            </div>
            <span className="shrink-0 text-xs font-semibold text-[#311d61]">
              Try AI →
            </span>
          </button>
        )}
      </div>

      {/* Bottom Sticky Footer: Clear + Show X Results */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[#e5e7eb] bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={handleClearAll}
          className="min-h-[44px] cursor-pointer px-2 py-2 text-sm font-semibold text-[#311d61] underline underline-offset-4"
        >
          {isAr ? 'مسح' : 'Clear'}
        </button>

        <button
          type="button"
          onClick={() => {
            onClose();
            onExecuteSearch();
          }}
          className="tabular-nums min-h-[44px] cursor-pointer rounded-xl bg-[#311d61] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#483579]"
        >
          {isAr
            ? `عرض ${matchingCount} عقار`
            : `Show ${matchingCount} ${matchingCount === 1 ? 'result' : 'results'}`}
        </button>
      </div>
    </div>
  );
};
