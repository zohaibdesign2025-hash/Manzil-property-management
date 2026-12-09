import React, { useState, useRef, useEffect } from 'react';
import {
  MapPin,
  ChevronDown,
  ChevronUp,
  Check,
  Search,
} from 'lucide-react';
import { GOVERNORATES } from '../data/manzilData';
import type { SearchFilters } from './HeroOption2';

interface ManzilSearchBarProps {
  lang: 'en' | 'ar';
  filters: SearchFilters;
  onUpdateFilters: (next: SearchFilters) => void;
  onExecuteSearch: () => void;
  variant?: 'option2' | 'option3' | 'option4';
}

type OpenDropdown = 'purpose' | 'location' | 'type' | 'beds' | 'price' | null;

const PURPOSE_OPTIONS = [
  { id: 'buy', label: 'Buy', propertyFor: 'sale' as const, category: 'Residential' as const },
  { id: 'rent', label: 'Rent', propertyFor: 'rent' as const, category: 'Residential' as const },
  { id: 'commercial_buy', label: 'Commercial buy', propertyFor: 'sale' as const, category: 'Commercial' as const },
  { id: 'commercial_rent', label: 'Commercial rent', propertyFor: 'rent' as const, category: 'Commercial' as const },
];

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

export const ManzilSearchBar: React.FC<ManzilSearchBarProps> = ({
  lang,
  filters,
  onUpdateFilters,
  onExecuteSearch,
  variant = 'option2',
}) => {
  const [openDropdown, setOpenDropdown] = useState<OpenDropdown>(null);
  const [showMoreTypes, setShowMoreTypes] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isAr = lang === 'ar';

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const toggleMenu = (key: Exclude<OpenDropdown, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  // Derive active purpose label matching exact 4 options
  const activePurpose = (() => {
    if (filters.category === 'Commercial') {
      return filters.propertyFor === 'rent' ? PURPOSE_OPTIONS[3] : PURPOSE_OPTIONS[2];
    }
    return filters.propertyFor === 'rent' ? PURPOSE_OPTIONS[1] : PURPOSE_OPTIONS[0];
  })();

  const selectedTypes = filters.propertyTypes ?? (filters.propertyType ? [filters.propertyType] : []);

  const toggleLocation = (area: string) => {
    const exists = filters.locations.includes(area);
    const next = exists
      ? filters.locations.filter((l) => l !== area)
      : [...filters.locations, area];
    onUpdateFilters({ ...filters, locations: next, governorate: '' });
  };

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

  const visibleTypeChips = showMoreTypes
    ? [...INITIAL_PROPERTY_TYPE_CHIPS, ...EXTRA_PROPERTY_TYPE_CHIPS]
    : INITIAL_PROPERTY_TYPE_CHIPS;

  const typeLabel = (() => {
    if (selectedTypes.length === 0) return isAr ? 'نوع العقار' : 'Property type';
    if (selectedTypes.length === 1) return selectedTypes[0];
    return `${selectedTypes.length} types`;
  })();

  const bedsLabel = (() => {
    const parts: string[] = [];
    if (filters.bedrooms) {
      parts.push(
        filters.bedrooms === '0' || filters.bedrooms === 'Studio'
          ? 'Studio'
          : `${filters.bedrooms} Beds`
      );
    }
    if (filters.bathrooms) {
      parts.push(`${filters.bathrooms} Baths`);
    }
    return parts.length > 0 ? parts.join(', ') : isAr ? 'الغرف' : 'Beds';
  })();

  const priceLabel = (() => {
    if (filters.minPrice && filters.maxPrice) {
      return `${Number(filters.minPrice).toLocaleString()} - ${Number(
        filters.maxPrice
      ).toLocaleString()} BHD`;
    }
    if (filters.minPrice) {
      return `From ${Number(filters.minPrice).toLocaleString()} BHD`;
    }
    if (filters.maxPrice) {
      return `Up to ${Number(filters.maxPrice).toLocaleString()} BHD`;
    }
    return isAr ? 'السعر' : 'Price';
  })();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setOpenDropdown(null);
        onExecuteSearch();
      }}
      className="hidden md:block"
    >
      <div ref={containerRef}>
        {/* Single Row of 5 Manzil Dropdown Triggers + Original Inline Search Button */}
        <div className="flex items-center gap-1.5 lg:gap-2">
          {/* 1. Purpose Dropdown: Buy / Rent / Commercial buy / Commercial rent */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleMenu('purpose')}
              aria-expanded={openDropdown === 'purpose'}
              className={`flex h-11 min-w-[84px] cursor-pointer items-center justify-between gap-1.5 whitespace-nowrap rounded-xl border bg-white px-3 text-sm font-medium text-[#191c1d] transition-all lg:min-w-[96px] lg:gap-2 lg:px-3.5 ${
                openDropdown === 'purpose'
                  ? 'border-[#3d2d70] ring-2 ring-[#3d2d70]/15'
                  : 'border-[#e2e0eb] hover:border-[#483579]/50'
              }`}
            >
              <span>{activePurpose.label}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
            </button>

            {openDropdown === 'purpose' && (
              <div className="absolute start-0 top-full z-50 mt-0.5 min-w-[164px] overflow-hidden rounded-[4px] border border-[#767676]/60 bg-white py-0.5 shadow-lg">
                {PURPOSE_OPTIONS.map((opt) => {
                  const isSelected = activePurpose.id === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        onUpdateFilters({
                          ...filters,
                          propertyFor: opt.propertyFor,
                          category: opt.category,
                        });
                        setOpenDropdown(null);
                      }}
                      className={`block w-full cursor-pointer px-3 py-1.5 text-start text-[14px] leading-snug transition-colors ${
                        isSelected
                          ? 'bg-[#1967d2] font-normal text-white'
                          : 'bg-white text-[#191c1d] hover:bg-[#1967d2] hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2. Select cities & areas Dropdown */}
          <div className="relative min-w-[140px] flex-1">
            <button
              type="button"
              onClick={() => toggleMenu('location')}
              aria-expanded={openDropdown === 'location'}
              className={`flex h-11 w-full cursor-pointer items-center justify-between gap-1.5 rounded-xl border bg-white px-3 text-start text-sm transition-all lg:gap-2 lg:px-3.5 ${
                openDropdown === 'location'
                  ? 'border-[#3d2d70] ring-2 ring-[#3d2d70]/15'
                  : 'border-[#e2e0eb] hover:border-[#483579]/50'
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#494550]" />
                <span
                  className={`truncate ${
                    filters.locations.length > 0 || filters.governorate
                      ? 'font-medium text-[#191c1d]'
                      : 'text-[#494550]'
                  }`}
                >
                  {filters.locations.length > 0
                    ? `${filters.locations.length} ${
                        filters.locations.length === 1 ? 'area' : 'areas'
                      } selected`
                    : filters.governorate
                    ? `${filters.governorate} Governorate`
                    : isAr
                    ? 'اختر المدن والمناطق'
                    : 'Select cities & areas'}
                </span>
              </span>
              {openDropdown === 'location' ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              )}
            </button>

            {openDropdown === 'location' && (
              <div className="absolute start-0 top-full z-50 mt-1.5 w-full min-w-[290px] overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_12px_36px_rgba(24,12,54,0.16)]">
                <div className="max-h-[280px] overflow-y-scroll">
                  {GOVERNORATES.map((gov) => (
                    <div key={gov.key}>
                      <div className="sticky top-0 z-10 bg-[#f7f7f9] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#5b4e83]">
                        {gov.key}
                      </div>
                      <div className="py-1">
                        {gov.areas.map((area) => {
                          const checked = filters.locations.includes(area);
                          return (
                            <button
                              key={area}
                              type="button"
                              onClick={() => toggleLocation(area)}
                              className="flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-start text-[14px] text-[#191c1d] transition-colors hover:bg-[#f8f9fa]"
                            >
                              <span
                                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                                  checked
                                    ? 'border-[#483579] bg-[#483579] text-white'
                                    : 'border-[#dcdce3] bg-white'
                                }`}
                              >
                                {checked && <Check className="h-3 w-3 stroke-[3]" />}
                              </span>
                              <span>{area}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 3. Property type Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleMenu('type')}
              aria-expanded={openDropdown === 'type'}
              className={`flex h-11 min-w-[118px] cursor-pointer items-center justify-between gap-1.5 whitespace-nowrap rounded-xl border bg-white px-3 text-sm font-medium text-[#191c1d] transition-all lg:min-w-[132px] lg:gap-2 lg:px-3.5 ${
                openDropdown === 'type'
                  ? 'border-[#3d2d70] ring-2 ring-[#3d2d70]/15'
                  : 'border-[#e2e0eb] hover:border-[#483579]/50'
              }`}
            >
              <span className="truncate">{typeLabel}</span>
              {openDropdown === 'type' ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              )}
            </button>

            {openDropdown === 'type' && (
              <div className="absolute start-0 top-full z-50 mt-1.5 w-[336px] rounded-2xl border border-[#e5e7eb] bg-white p-4 text-start shadow-[0_12px_36px_rgba(24,12,54,0.16)]">
                <div className="flex flex-wrap gap-2">
                  {visibleTypeChips.map((chip) => {
                    const selected = selectedTypes.includes(chip);
                    return (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => togglePropertyType(chip)}
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                          selected
                            ? 'border-[#483579] bg-[#483579] text-white'
                            : 'border-[#e5e7eb] bg-white text-[#494550] hover:border-[#483579]'
                        }`}
                      >
                        {chip}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setShowMoreTypes((v) => !v)}
                  className="mt-3.5 inline-block cursor-pointer text-[13px] font-semibold text-[#483579] hover:underline"
                >
                  {showMoreTypes ? 'View less' : 'View more'}
                </button>
              </div>
            )}
          </div>

          {/* 4. Beds Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleMenu('beds')}
              aria-expanded={openDropdown === 'beds'}
              className={`flex h-11 min-w-[78px] cursor-pointer items-center justify-between gap-1.5 whitespace-nowrap rounded-xl border bg-white px-3 text-sm font-medium text-[#191c1d] transition-all lg:min-w-[88px] lg:gap-2 lg:px-3.5 ${
                openDropdown === 'beds'
                  ? 'border-[#3d2d70] ring-2 ring-[#3d2d70]/15'
                  : 'border-[#e2e0eb] hover:border-[#483579]/50'
              }`}
            >
              <span className="truncate">{bedsLabel}</span>
              {openDropdown === 'beds' ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              )}
            </button>

            {openDropdown === 'beds' && (
              <div className="absolute end-0 top-full z-50 mt-1.5 w-[356px] rounded-2xl border border-[#e5e7eb] bg-white p-4 text-start shadow-[0_12px_36px_rgba(24,12,54,0.16)] sm:start-0 sm:end-auto sm:w-[388px]">
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-[#555363]">
                  BEDROOMS
                </p>
                <div className="flex flex-wrap gap-2">
                  {BEDROOM_OPTIONS.map((opt) => {
                    const value = opt === 'Studio' ? '0' : opt;
                    const selected =
                      filters.bedrooms === value || filters.bedrooms === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          onUpdateFilters({
                            ...filters,
                            bedrooms: selected ? '' : value,
                          })
                        }
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                          selected
                            ? 'border-[#483579] bg-[#483579] text-white'
                            : 'border-[#e5e7eb] bg-white text-[#333] hover:border-[#483579]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                <p className="mb-2.5 mt-4 text-[11px] font-bold uppercase tracking-wider text-[#555363]">
                  BATHROOMS
                </p>
                <div className="flex flex-wrap gap-2">
                  {BATHROOM_OPTIONS.map((opt) => {
                    const selected = filters.bathrooms === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() =>
                          onUpdateFilters({
                            ...filters,
                            bathrooms: selected ? '' : opt,
                          })
                        }
                        className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                          selected
                            ? 'border-[#483579] bg-[#483579] text-white'
                            : 'border-[#e5e7eb] bg-white text-[#333] hover:border-[#483579]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 5. Price Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => toggleMenu('price')}
              aria-expanded={openDropdown === 'price'}
              className={`flex h-11 min-w-[78px] cursor-pointer items-center justify-between gap-1.5 whitespace-nowrap rounded-xl border bg-white px-3 text-sm font-medium text-[#191c1d] transition-all lg:min-w-[88px] lg:gap-2 lg:px-3.5 ${
                openDropdown === 'price'
                  ? 'border-[#3d2d70] ring-2 ring-[#3d2d70]/15'
                  : 'border-[#e2e0eb] hover:border-[#483579]/50'
              }`}
            >
              <span className="truncate">{priceLabel}</span>
              {openDropdown === 'price' ? (
                <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
              )}
            </button>

            {openDropdown === 'price' && (
              <div className="absolute end-0 top-full z-50 mt-1.5 w-[332px] rounded-2xl border border-[#e5e7eb] bg-white p-4 text-start shadow-[0_12px_36px_rgba(24,12,54,0.16)]">
                <div className="flex items-center gap-2.5">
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
              </div>
            )}
          </div>
          {/* Original Option-Specific Inline Search Button */}
          {variant === 'option2' ? (
            <button
              type="submit"
              className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#191c1d] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#311d61]"
            >
              <Search className="h-4 w-4" />
              <span className="whitespace-nowrap">
                {isAr ? 'بحث' : 'Search'}
              </span>
            </button>
          ) : variant === 'option3' ? (
            <button
              type="submit"
              className="flex h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#311d61] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#483579]"
            >
              <Search className="h-4 w-4" />
              <span className="whitespace-nowrap">
                {isAr ? 'بحث' : 'Search'}
              </span>
            </button>
          ) : (
            <button
              type="submit"
              className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#483579]"
            >
              {isAr ? 'بحث' : 'Search'}
            </button>
          )}
        </div>
      </div>
    </form>
  );
};
