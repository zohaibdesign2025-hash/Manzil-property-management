import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Building2,
  Home,
  Warehouse,
  Crown,
  Briefcase,
  Mountain,
  Search,
  Heart,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Calendar,
  Phone,
  Award,
  SlidersHorizontal,
  X,
  CheckCircle2,
  Sparkles,
  Plus,
  Minus,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ManzilLogo } from './components/ManzilLogo';
import { HeroOption2, SearchFilters } from './components/HeroOption2';
import { HeroOption3 } from './components/HeroOption3';
import { HeroOption4 } from './components/HeroOption4';
import {
  Option3GovernorateSpotlight,
  Option3HowItWorksAccordion,
} from './components/Option3Sections';
import {
  Option4MarketSnapshot,
  Option4TopCommunities,
  Option4PartnerAgencies,
  Option4ManzilAiBanner,
  Option4ExploreDirectory,
} from './components/Option4Sections';
import { Option5Body, Option5PropertyCard } from './components/Option5Body';
import { PropertyCard, WhatsAppIcon } from './components/PropertyCard';
import {
  PropertyDetailModal,
  SavedPropertiesModal,
  MortgageCalculatorModal,
  ListPropertyModal,
  AgenciesModal,
  ProjectModal,
} from './components/Modals';
import { MobileSearchModal } from './components/MobileSearchModal';
import {
  PROPERTIES,
  AGENTS,
  PROJECTS,
  GOVERNORATES,
  PROPERTY_TYPES,
  AGENCIES,
  BASE_LIVE_LISTINGS_COUNT,
  Property,
  Project,
  parseManzilAiQuery,
  filterProperties,
} from './data/manzilData';

const INITIAL_FILTERS: SearchFilters = {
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
};

const TYPE_ICONS: Record<string, React.ReactNode> = {
  Apartment: <Building2 className="h-5 w-5" />,
  Villa: <Home className="h-5 w-5" />,
  Townhouse: <Warehouse className="h-5 w-5" />,
  Penthouse: <Crown className="h-5 w-5" />,
  Office: <Briefcase className="h-5 w-5" />,
  Land: <Mountain className="h-5 w-5" />,
};

export default function App() {
  const [designOption, setDesignOption] = useState<'option2' | 'option3' | 'option4' | 'option5'>('option4');
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [activeNav, setActiveNav] = useState('');
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [hasActiveSearch, setHasActiveSearch] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiMatchIds, setAiMatchIds] = useState<number[] | null>(null);
  const [aiSummary, setAiSummary] = useState('');
  const [selectedAgentId, setSelectedAgentId] = useState<number | null>(null);
  const [sortBy, setSortBy] = useState<'newest' | 'priceAsc' | 'priceDesc'>('newest');

  const [savedIds, setSavedIds] = useState<number[]>(() => {
    try {
      const raw = localStorage.getItem('manzil_saved_ids');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('manzil_saved_ids', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const [featuredTab, setFeaturedTab] = useState<'all' | 'rent' | 'sale'>('all');
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [showAllAgents, setShowAllAgents] = useState(false);

  const [activeProperty, setActiveProperty] = useState<Property | null>(null);
  const [savedOpen, setSavedOpen] = useState(false);
  const [mortgageOpen, setMortgageOpen] = useState(false);
  const [mortgageInitialPrice, setMortgageInitialPrice] = useState(185000);
  const [listPropertyOpen, setListPropertyOpen] = useState(false);
  const [agenciesOpen, setAgenciesOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [openFooterMenus, setOpenFooterMenus] = useState<Record<string, boolean>>({
    buyRent: false,
    manzil: false,
    newsletter: true,
  });

  const toggleFooterMenu = (key: string) => {
    setOpenFooterMenus((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resultsRef = useRef<HTMLDivElement>(null);
  const recentRailRef = useRef<HTMLDivElement>(null);
  const agentsRailRef = useRef<HTMLDivElement>(null);

  const isAr = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
    document.documentElement.lang = isAr ? 'ar' : 'en';
  }, [isAr]);

  const toggleSave = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const stats = useMemo(() => {
    const addedCount = properties.length - PROPERTIES.length;
    const totalAreas = GOVERNORATES.reduce((acc, g) => acc + g.areas.length, 0);
    return {
      listings: BASE_LIVE_LISTINGS_COUNT + addedCount,
      agents: AGENTS.length,
      agencies: AGENCIES.length,
      areas: totalAreas,
    };
  }, [properties]);

  const searchResults = useMemo(() => {
    let list = [...properties];

    if (aiMatchIds !== null) {
      const orderMap = new Map(aiMatchIds.map((id, i) => [id, i]));
      list = list
        .filter((p) => orderMap.has(p.id))
        .sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
      return list;
    }

    if (selectedAgentId !== null) {
      list = list.filter((p) => p.agent.id === selectedAgentId);
    }

    list = filterProperties(list, filters);

    if (sortBy === 'priceAsc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      list.sort((a, b) => b.price - a.price);
    } else {
      list.sort((a, b) => b.id - a.id);
    }

    return list;
  }, [properties, filters, aiMatchIds, selectedAgentId, sortBy]);

  const featuredProperties = useMemo(() => {
    const base = properties.filter((p) => p.isFeatured);
    const byTab =
      featuredTab === 'all'
        ? base
        : base.filter((p) => p.propertyFor === featuredTab);
    const limit = 6;
    return showAllFeatured ? byTab : byTab.slice(0, limit);
  }, [properties, featuredTab, showAllFeatured]);

  const recentProperties = useMemo(
    () => properties.filter((p) => p.isRecent),
    [properties]
  );

  const savedProperties = useMemo(
    () => properties.filter((p) => savedIds.includes(p.id)),
    [properties, savedIds]
  );

  const scrollToSection = (id: string) => {
    setActiveNav(id === 'new-projects' ? 'projects' : id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToResults = () => {
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleExecuteSearch = () => {
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleExecuteAiSearch = (promptOverride?: string) => {
    const query = (promptOverride ?? aiQuery).trim();
    if (!query) return;
    const { matched, summary } = parseManzilAiQuery(query, properties);
    setFilters(INITIAL_FILTERS);
    setSelectedAgentId(null);
    setAiMatchIds(matched.map((m) => m.id));
    setAiSummary(summary);
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleQuickFilter = (forType: 'sale' | 'rent' | 'commercial') => {
    setActiveNav(forType === 'sale' ? 'buy' : forType);
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    if (forType === 'commercial') {
      setFilters({
        ...INITIAL_FILTERS,
        category: 'Commercial',
      });
    } else {
      setFilters({
        ...INITIAL_FILTERS,
        propertyFor: forType,
      });
    }
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleTypeSelect = (type: string) => {
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setFilters({
      ...INITIAL_FILTERS,
      propertyType: type,
      propertyTypes: type ? [type] : [],
    });
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleGovernorateSelect = (govKey: string) => {
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setFilters({
      ...INITIAL_FILTERS,
      governorate: govKey,
    });
    setHasActiveSearch(true);
    scrollToResults();
  };

  const handleAgentSelect = (agentId: number) => {
    setAiMatchIds(null);
    setAiSummary('');
    setFilters(INITIAL_FILTERS);
    setSelectedAgentId(agentId);
    setHasActiveSearch(true);
    scrollToResults();
  };

  const resetSearch = () => {
    setActiveNav('');
    setFilters(INITIAL_FILTERS);
    setAiMatchIds(null);
    setAiSummary('');
    setSelectedAgentId(null);
    setHasActiveSearch(false);
  };

  const scrollRail = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: 'left' | 'right'
  ) => {
    if (!ref.current) return;
    const amount = dir === 'left' ? -380 : 380;
    ref.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const handlePublishProperty = (newProp: Property) => {
    setProperties((prev) => [newProp, ...prev]);
  };

  const switchDesign = (opt: 'option2' | 'option3' | 'option4' | 'option5') => {
    setDesignOption(opt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-white pb-22 text-[#191c1d] sm:pb-16">
      {/* 1. Modern, Professional Official Manzil Header */}
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        savedCount={savedIds.length}
        onOpenSaved={() => setSavedOpen(true)}
        onOpenMortgage={() => {
          setActiveNav('mortgage');
          setMortgageInitialPrice(185000);
          setMortgageOpen(true);
        }}
        onOpenAgencies={() => {
          setActiveNav('agencies');
          setAgenciesOpen(true);
        }}
        onOpenListProperty={() => setListPropertyOpen(true)}
        onQuickFilter={handleQuickFilter}
        onScrollTo={scrollToSection}
        activeNav={activeNav}
        overlayMode={designOption === 'option2' || designOption === 'option3' || designOption === 'option5'}
        option3Glass={designOption === 'option3'}
      />

      <main>
        {/* 2 & 3. Hero Section (Option 2, 3, 4, or 5) + Manzil AI Beta + Dynamic Stats */}
        {designOption === 'option2' || designOption === 'option5' ? (
          <HeroOption2
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            stats={stats}
            onExploreClick={() => scrollToSection('featured-properties')}
            onOpenMobileSearch={() => setMobileSearchOpen(true)}
          />
        ) : designOption === 'option3' ? (
          <HeroOption3
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            stats={stats}
            onQuickFilter={handleQuickFilter}
            onSelectProperty={setActiveProperty}
            onOpenMobileSearch={() => setMobileSearchOpen(true)}
          />
        ) : (
          <HeroOption4
            lang={lang}
            filters={filters}
            onUpdateFilters={setFilters}
            onExecuteSearch={handleExecuteSearch}
            aiQuery={aiQuery}
            onAiQueryChange={setAiQuery}
            onExecuteAiSearch={handleExecuteAiSearch}
            onQuickFilter={handleQuickFilter}
            onScrollTo={scrollToSection}
            onOpenProject={setActiveProject}
            onOpenListProperty={() => setListPropertyOpen(true)}
            onOpenMobileSearch={() => setMobileSearchOpen(true)}
          />
        )}

        {/* Interactive Filtered Results Section */}
        {hasActiveSearch && (
          <section
            ref={resultsRef}
            className="border-y border-[#e5e7eb] bg-[#f8f9fa] py-8 sm:py-12"
          >
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#483579]">
                    {aiSummary ? (
                      <>
                        <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        <span>Manzil AI Results</span>
                      </>
                    ) : (
                      <>
                        <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                        <span>Filtered Portfolio</span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1 font-heading text-xl font-bold text-[#191c1d] sm:text-2xl">
                    {aiSummary
                      ? aiSummary
                      : selectedAgentId
                      ? `Listings by ${
                          AGENTS.find((a) => a.id === selectedAgentId)?.name || 'Agent'
                        }`
                      : `${searchResults.length} ${
                          searchResults.length === 1 ? 'property' : 'properties'
                        } found`}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    aria-label="Sort search results"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="h-10 min-w-0 flex-1 cursor-pointer rounded-xl border border-[#e5e7eb] bg-white px-3 text-xs font-semibold text-[#191c1d] outline-none sm:flex-none"
                  >
                    <option value="newest">Newest</option>
                    <option value="priceAsc">Price: Low to High</option>
                    <option value="priceDesc">Price: High to Low</option>
                  </select>

                  <button
                    type="button"
                    onClick={resetSearch}
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white px-4 text-xs font-semibold text-[#311d61] hover:bg-[#f3f4f5]"
                  >
                    <X className="h-3.5 w-3.5" />
                    Clear filters
                  </button>
                </div>
              </div>

              {searchResults.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-[#e5e7eb] bg-white p-10 text-center">
                  <p className="font-heading text-lg font-bold text-[#191c1d]">
                    No properties match your current filters
                  </p>
                  <p className="mt-1 text-sm text-[#494550]">
                    Try widening your budget, selecting another area in Bahrain, or clearing filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetSearch}
                    className="mt-5 cursor-pointer rounded-full bg-[#311d61] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                  {searchResults.map((prop) =>
                    designOption === 'option5' ? (
                      <Option5PropertyCard
                        key={prop.id}
                        property={prop}
                        isSaved={savedIds.includes(prop.id)}
                        onToggleSave={toggleSave}
                        onSelect={setActiveProperty}
                        lang={lang}
                      />
                    ) : (
                      <PropertyCard
                        key={prop.id}
                        property={prop}
                        isSaved={savedIds.includes(prop.id)}
                        onToggleSave={toggleSave}
                        onSelect={setActiveProperty}
                        variant="compact"
                        designOption={designOption}
                        lang={lang}
                      />
                    )
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Option 3 places Governorate Spotlight right after Stats matching Reference */}
        {designOption === 'option3' && (
          <Option3GovernorateSpotlight
            lang={lang}
            onSelectGovernorate={handleGovernorateSelect}
          />
        )}

        {/* Option 4 Marketplace Overview & Top Communities */}
        {designOption === 'option4' && (
          <>
            <Option4MarketSnapshot
              lang={lang}
              stats={stats}
              onQuickFilter={handleQuickFilter}
              onScrollTo={scrollToSection}
            />
            <Option4TopCommunities
              onSelectArea={(area) => {
                setAiMatchIds(null);
                setAiSummary('');
                setSelectedAgentId(null);
                setFilters({ ...INITIAL_FILTERS, locations: [area] });
                setHasActiveSearch(true);
                scrollToResults();
              }}
              onSelectGovernorate={handleGovernorateSelect}
            />
          </>
        )}

        {designOption === 'option5' ? (
          <Option5Body
            lang={lang}
            featuredProperties={properties.filter((p) => p.isFeatured)}
            recentProperties={recentProperties}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onSelectProperty={setActiveProperty}
            onSelectProject={setActiveProject}
            onSelectGovernorate={handleGovernorateSelect}
            onSelectAgent={handleAgentSelect}
          />
        ) : (
          <>
        {/* 4. Browse by Property Type */}
        <section className="bg-white py-10 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                  {isAr ? 'تصفح حسب نوع العقار' : 'Browse by property type'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr ? 'ابدأ بما تبحث عنه' : 'Start with what you are looking for'}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
              {PROPERTY_TYPES.map((item) => {
                const count = properties.filter(
                  (p) => p.propertyType === item.type
                ).length;
                const active = hasActiveSearch && filters.propertyType === item.type;

                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => handleTypeSelect(item.type)}
                    className={`group flex cursor-pointer flex-col items-start justify-between rounded-2xl border p-4 text-start transition-all duration-150 sm:p-5 ${
                      active
                        ? 'border-[#311d61] bg-[#e9ddff]/40'
                        : 'border-[#e5e7eb] bg-[#f8f9fa] hover:-translate-y-0.5 hover:border-[#483579]/40 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9ddff] text-[#311d61] transition-colors group-hover:bg-[#311d61] group-hover:text-white sm:h-11 sm:w-11">
                      {TYPE_ICONS[item.type]}
                    </span>
                    <div className="mt-4 sm:mt-5">
                      <p className="font-heading text-sm font-semibold text-[#191c1d]">
                        {isAr ? item.arLabel : item.label}
                      </p>
                      <p className="tabular-nums mt-0.5 text-xs text-[#494550]">
                        {count > 0 ? `${count} featured` : 'Explore listings'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Featured Properties (3-Column) */}
        <section
          id="featured-properties"
          className="bg-white py-10 sm:py-16"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl lg:text-4xl">
                  {isAr ? 'العقارات المميزة' : 'Featured properties'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:mt-2 sm:text-base">
                  {isAr
                    ? 'عقارات مختارة بعناية من محفظتنا'
                    : 'Hand-picked listings from our portfolio'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-start sm:gap-3">
                <div className="no-scrollbar inline-flex max-w-full overflow-x-auto rounded-xl border border-[#e5e7eb] bg-white p-1">
                  {[
                    { id: 'all' as const, label: 'All' },
                    { id: 'rent' as const, label: 'To rent' },
                    { id: 'sale' as const, label: 'For sale' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setFeaturedTab(tab.id)}
                      className={`min-h-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap sm:min-h-0 sm:px-3.5 ${
                        featuredTab === tab.id
                          ? 'bg-[#311d61] text-white'
                          : 'text-[#494550] hover:text-[#311d61]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllFeatured((v) => !v)}
                  className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[#e5e7eb] bg-white px-3.5 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] whitespace-nowrap sm:px-4"
                >
                  <span>{showAllFeatured ? 'Show fewer' : 'View all'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div
              className={
                showAllFeatured
                  ? 'mt-7 grid grid-cols-1 gap-5 md:mt-10 md:grid-cols-2 md:gap-7 lg:grid-cols-3'
                  : 'no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-2 md:gap-7 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3'
              }
            >
              {featuredProperties.map((property) => (
                <div
                  key={property.id}
                  className={
                    showAllFeatured
                      ? ''
                      : 'w-[84vw] max-w-[340px] flex-none snap-start md:w-auto md:max-w-none'
                  }
                >
                  <PropertyCard
                    property={property}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={toggleSave}
                    onSelect={setActiveProperty}
                    variant="featured"
                    designOption={designOption}
                    lang={lang}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How Manzil Works (Integrated in Hero Banner on Option 4) */}
        {designOption === 'option3' ? (
          <Option3HowItWorksAccordion
            lang={lang}
            onOpenSaved={() => setSavedOpen(true)}
            onScrollTo={scrollToSection}
            onOpenMortgage={() => {
              setMortgageInitialPrice(185000);
              setMortgageOpen(true);
            }}
          />
        ) : designOption === 'option4' ? (
          <Option4PartnerAgencies onOpenAgencies={() => setAgenciesOpen(true)} />
        ) : (
          <section className="bg-white py-10 sm:py-16">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div
                className={
                  designOption === 'option2'
                    ? 'rounded-3xl border border-[#e5e7eb] bg-[#f3f4f5] p-4 sm:p-10 lg:p-12'
                    : ''
                }
              >
                <div
                  className={
                    designOption === 'option2'
                      ? 'flex flex-wrap items-end justify-between gap-4'
                      : 'mx-auto max-w-2xl text-center'
                  }
                >
                  <div>
                    <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                      {isAr ? 'كيف يعمل منزل' : 'How Manzil works'}
                    </h2>
                    <p className="mt-2 text-sm text-[#494550] sm:text-base">
                      {isAr
                        ? 'من البحث إلى استلام المفاتيح في ثلاث خطوات بسيطة'
                        : 'From search to keys in three simple steps'}
                    </p>
                  </div>

                  {designOption === 'option2' && (
                    <button
                      type="button"
                      onClick={() => scrollToSection('featured-properties')}
                      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-4 text-xs font-semibold text-[#191c1d] hover:border-[#311d61] hover:text-[#311d61]"
                    >
                      <span>Explore All</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="no-scrollbar -mx-4 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-10 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
                  {[
                    {
                      num: '01',
                      icon: <Search className="h-6 w-6" />,
                      title: 'Search & filter',
                      desc: 'Use smart filters or describe what you want and let Manzil AI find the match.',
                      cta: 'Start Search',
                      featured: false,
                      onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
                    },
                    {
                      num: '02',
                      icon: <Heart className="h-6 w-6" />,
                      title: 'Shortlist & compare',
                      desc: 'Save favourites, view photos and maps, and check verified details.',
                      cta: 'View Saved',
                      featured: true,
                      onClick: () => setSavedOpen(true),
                    },
                    {
                      num: '03',
                      icon: <MessageSquare className="h-6 w-6" />,
                      title: 'Talk to the agent',
                      desc: 'Send an enquiry or WhatsApp the listing agent directly, no middlemen.',
                      cta: 'Meet Agents',
                      featured: false,
                      onClick: () => scrollToSection('agents'),
                    },
                  ].map((step) => (
                    <div
                      key={step.num}
                      className={`flex w-[80vw] max-w-[310px] flex-none snap-start flex-col justify-between rounded-2xl border border-[#e5e7eb] p-5 sm:p-7 md:w-auto md:max-w-none ${
                        designOption === 'option2' ? 'bg-white' : 'bg-[#f8f9fa]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#311d61] text-white sm:h-12 sm:w-12">
                            {step.icon}
                          </span>
                          <span className="tabular-nums font-heading text-3xl font-bold text-[#483579]/25">
                            {step.num}
                          </span>
                        </div>
                        <h3 className="mt-5 font-heading text-lg font-semibold text-[#191c1d] sm:mt-6">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#494550]">
                          {step.desc}
                        </p>
                      </div>

                      {designOption === 'option2' && (
                        <button
                          type="button"
                          onClick={step.onClick}
                          className={`mt-6 inline-flex h-10 w-fit cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-semibold transition-colors ${
                            step.featured
                              ? 'bg-[#311d61] text-white hover:bg-[#483579]'
                              : 'border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61] hover:text-[#311d61]'
                          }`}
                        >
                          <span>{step.cta}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 7. Recently Added */}
        <section className="bg-[#f8f9fa] py-10 sm:py-18">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#191c1d] sm:text-3xl">
                  {isAr ? 'أضيف حديثاً' : 'Recently added'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'جديد في السوق هذا الأسبوع'
                    : 'Fresh on the market this week'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!showAllRecent && (
                  <div className="hidden items-center gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollRail(recentRailRef, 'left')}
                      aria-label="Scroll recently added left"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail(recentRailRef, 'right')}
                      aria-label="Scroll recently added right"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setShowAllRecent((v) => !v)}
                  className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:ms-2 sm:min-h-0 sm:text-sm"
                >
                  <span>{showAllRecent ? 'Carousel view' : 'View all'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {showAllRecent ? (
              <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
                {recentProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={toggleSave}
                    onSelect={setActiveProperty}
                    variant="compact"
                    designOption={designOption}
                    lang={lang}
                  />
                ))}
              </div>
            ) : (
              <div
                ref={recentRailRef}
                className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-8 sm:gap-6 sm:px-0"
              >
                {recentProperties.map((property) => (
                  <div
                    key={property.id}
                    className="w-[84vw] max-w-[340px] flex-none snap-start sm:w-[48%] sm:max-w-none lg:w-[32%]"
                  >
                    <PropertyCard
                      property={property}
                      isSaved={savedIds.includes(property.id)}
                      onToggleSave={toggleSave}
                      onSelect={setActiveProperty}
                      variant="compact"
                      designOption={designOption}
                      lang={lang}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 8. New Projects */}
        <section id="new-projects" className="bg-white py-10 sm:py-18">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#191c1d] sm:text-3xl">
                  {isAr ? 'مشاريع جديدة' : 'New projects'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'مشاريع قيد الإنشاء ومطلقة حديثاً'
                    : 'Off-plan and newly launched developments'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(PROJECTS[0])}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:min-h-0 sm:text-sm"
              >
                <span>View all</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-6 sm:mt-8">
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  onClick={() => setActiveProject(project)}
                  className="group grid cursor-pointer overflow-hidden rounded-3xl border border-[#e5e7eb] bg-[#f8f9fa] transition-all duration-200 hover:border-[#483579]/35 hover:shadow-lg lg:grid-cols-12"
                >
                  <div className="relative min-h-[210px] overflow-hidden bg-[#311d61] sm:min-h-[260px] lg:col-span-6">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#311d61]/75 via-[#311d61]/20 to-transparent" />
                    <span className="absolute start-4 top-4 rounded-lg bg-white/95 px-3 py-1 text-xs font-bold text-[#311d61] shadow-sm sm:start-5 sm:top-5">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#483579]">
                        {project.developer}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold text-[#191c1d] sm:text-3xl">
                        {project.name}
                      </h3>
                      <p className="mt-2 flex items-center gap-1.5 text-sm text-[#494550]">
                        <MapPin className="h-4 w-4 shrink-0 text-[#483579]" />
                        <span>{project.location}</span>
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#494550] sm:mt-4">
                        {project.description}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#494550] sm:mt-4">
                        {project.unitTypes.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-col gap-4 border-t border-[#e5e7eb] pt-5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pt-6">
                      <div>
                        <p className="text-xs text-[#494550]">Price from</p>
                        <p className="tabular-nums font-heading text-xl font-bold text-[#311d61] sm:text-2xl">
                          {project.priceFrom.toLocaleString('en-US')} BHD
                        </p>
                      </div>

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#494550]">
                          <Calendar className="h-4 w-4 text-[#483579]" />
                          Handover {project.handover}
                        </span>
                        <span className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#311d61] px-5 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#483579] sm:w-auto">
                          <span>Register Interest</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Browse by Governorate (Rendered higher up in Options 3 & 4, here in Option 2) */}
        {designOption !== 'option3' && designOption !== 'option4' && (
          <section id="governorates" className="bg-[#f3f4f5] py-10 sm:py-18">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                  {isAr ? 'تصفح حسب المحافظة' : 'Browse by governorate'}
                </h2>
                <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                  {isAr
                    ? 'استكشف العقارات حسب المحافظة'
                    : 'Explore listings by governorate'}
                </p>
              </div>

              <div className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
                {GOVERNORATES.map((gov) => (
                  <button
                    key={gov.key}
                    type="button"
                    onClick={() => handleGovernorateSelect(gov.key)}
                    className="group flex h-full w-[78vw] max-w-[300px] flex-none snap-start cursor-pointer flex-col justify-between rounded-2xl border border-[#e5e7eb] bg-white p-5 text-start transition-all duration-150 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:shadow-md sm:w-auto sm:max-w-none sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#311d61] text-white">
                          <Building2 className="h-5 w-5" />
                        </span>
                        <span className="tabular-nums text-xs font-semibold text-[#483579]">
                          {gov.areas.length} areas
                        </span>
                      </div>

                      <h3 className="mt-4 font-heading text-lg font-semibold text-[#191c1d] transition-colors group-hover:text-[#311d61]">
                        {gov.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#494550]">
                        {gov.areas.join(' · ')}
                      </p>
                    </div>

                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#311d61]">
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 10. Meet Our Agents */}
        <section id="agents" className="bg-white py-10 sm:py-18">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h2 className="font-heading text-2xl font-semibold tracking-[-0.025em] text-[#191c1d] sm:text-3xl">
                    {isAr ? 'تعرف على وكلائنا' : 'Meet our agents'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#494550] sm:text-base">
                    Connect directly with Bahrain property specialists
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {!showAllAgents && (
                    <div className="hidden items-center gap-2 sm:flex">
                      <button
                        type="button"
                        onClick={() => scrollRail(agentsRailRef, 'left')}
                        aria-label="Scroll agents left"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollRail(agentsRailRef, 'right')}
                        aria-label="Scroll agents right"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#191c1d] hover:border-[#311d61]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowAllAgents((v) => !v)}
                    className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:ms-2 sm:min-h-0 sm:text-sm"
                  >
                    <span>{showAllAgents ? 'Carousel view' : 'See all'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div
                ref={agentsRailRef}
                className={
                  showAllAgents
                    ? 'mt-6 grid grid-cols-1 gap-4 min-[400px]:grid-cols-2 sm:mt-8 sm:gap-5 lg:grid-cols-4'
                    : 'no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-8 sm:gap-5 sm:px-0'
                }
              >
                {AGENTS.map((agent) => {
                  const count = properties.filter((p) => p.agent.id === agent.id).length;
                  return (
                    <div
                      key={agent.id}
                      onClick={() => handleAgentSelect(agent.id)}
                      className={`group flex cursor-pointer flex-col items-center rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:bg-white hover:shadow-md ${
                        showAllAgents
                          ? 'p-4 sm:p-6'
                          : 'w-[68vw] max-w-[235px] flex-none snap-start p-5 sm:w-56 sm:max-w-none sm:p-6'
                      }`}
                    >
                      <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#e5e7eb] bg-white p-0.5 transition-colors group-hover:border-[#483579] sm:h-24 sm:w-24">
                        {agent.photoUrl ? (
                          <img
                            src={agent.photoUrl}
                            alt={agent.name}
                            loading="lazy"
                            className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#311d61] font-heading text-lg font-bold text-white">
                            {agent.name
                              .split(' ')
                              .map((w) => w[0])
                              .join('')
                              .slice(0, 2)}
                          </div>
                        )}
                      </div>

                      <h3 className="mt-3.5 font-heading text-sm font-semibold leading-snug text-[#191c1d] sm:mt-4">
                        {agent.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#494550]">
                        {agent.designation}
                      </p>

                      <div className="mt-2 flex h-5 items-center justify-center">
                        {agent.isSuperagent ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#483579]">
                            <Award className="h-3 w-3" />
                            SuperAgent
                          </span>
                        ) : (
                          <span className="tabular-nums text-[11px] text-[#494550]">
                            {count > 0 ? `${count} active listings` : 'Verified specialist'}
                          </span>
                        )}
                      </div>

                      <div
                        className="mt-4 flex w-full items-center justify-center gap-1.5 border-t border-[#e5e7eb] pt-3.5 sm:gap-2 sm:pt-4"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={`tel:${agent.phone}`}
                          aria-label={`Call ${agent.name}`}
                          className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#e5e7eb] bg-white text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] sm:h-8"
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
                          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white transition-opacity hover:opacity-90 sm:h-8 sm:w-8"
                        >
                          <WhatsAppIcon className="h-[18px] w-[18px] sm:h-4 sm:w-4" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

        {/* 11. List Your Property CTA Banner / Option 4 AI Banner & Directory */}
        {designOption === 'option4' ? (
          <>
            <Option4ManzilAiBanner
              aiQuery={aiQuery}
              onAiQueryChange={setAiQuery}
              onExecuteAiSearch={handleExecuteAiSearch}
            />
            <Option4ExploreDirectory
              onSelectArea={(area) => {
                setAiMatchIds(null);
                setAiSummary('');
                setSelectedAgentId(null);
                setFilters({ ...INITIAL_FILTERS, locations: [area] });
                setHasActiveSearch(true);
                scrollToResults();
              }}
              onSelectType={handleTypeSelect}
            />
            <section className="bg-[#311d61] py-6 text-white">
              <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:flex-wrap sm:items-center sm:px-8">
                <p className="font-heading text-base font-semibold sm:text-lg">
                  {isAr
                    ? 'هل لديك عقار للبيع أو الإيجار في البحرين؟'
                    : 'Have a property to rent or sell? We can help.'}
                </p>
                <button
                  type="button"
                  onClick={() => setListPropertyOpen(true)}
                  className="min-h-[44px] w-full cursor-pointer rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#311d61] transition-colors hover:bg-[#ffdea4] hover:text-[#261900] sm:min-h-0 sm:w-auto"
                >
                  {isAr ? 'أدرج عقارك معنا' : 'List your property with us'}
                </button>
              </div>
            </section>
          </>
        ) : (
          <section className="bg-white py-8 sm:py-12">
            <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
              <div className="relative overflow-hidden rounded-3xl bg-[#311d61] px-5 py-11 text-center sm:px-12 sm:py-20">
                <img
                  src="/assets/manzil/prop-zy3umzqxvfndg7dy.webp"
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-luminosity"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#311d61]/90 via-[#483579]/80 to-[#311d61]/95"
                  aria-hidden="true"
                />

                <div className="relative z-10 mx-auto max-w-2xl">
                  <h2 className="text-balance font-heading text-2xl font-semibold tracking-[-0.025em] text-white sm:text-4xl lg:text-5xl">
                    {isAr
                      ? 'هل لديك عقار للبيع أو الإيجار؟'
                      : 'Have a property to rent or sell?'}
                  </h2>
                  <p className="mx-auto mt-3.5 max-w-lg text-sm leading-relaxed text-white/85 sm:mt-4 sm:text-base">
                    {isAr
                      ? 'أعلن مع منزل وتواصل مع مشترين ومستأجرين موثوقين في البحرين.'
                      : 'List with Manzil and reach verified buyers and tenants.'}
                  </p>

                  <button
                    type="button"
                    onClick={() => setListPropertyOpen(true)}
                    className="mt-7 inline-flex h-12 cursor-pointer items-center gap-3 rounded-full bg-white ps-6 pe-2 text-sm font-bold text-[#311d61] shadow-lg transition-transform duration-150 hover:scale-[1.02] sm:mt-8"
                  >
                    <span>{isAr ? 'أدرج عقارك' : 'List your property'}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#311d61] text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}
          </>
        )}
      </main>

      {/* 12. Footer */}
      <footer className="border-t border-[#e5e7eb] bg-white pt-10 pb-8 sm:pt-14">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="grid gap-0 md:grid-cols-12 md:gap-10">
              <div className="border-b border-[#e5e7eb] pb-6 md:col-span-4 md:border-0 md:pb-0">
                <div className="flex items-center">
                  <ManzilLogo variant="blue" className="h-12" alt="Manzil" />
                </div>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#494550]">
                  Browse hundreds of villas and apartments for sale and rent across the Kingdom of Bahrain.
                </p>
                <a
                  href="mailto:info@manzil.aaloa.com"
                  className="mt-4 inline-block text-sm font-semibold text-[#311d61] hover:underline"
                >
                  info@manzil.aaloa.com
                </a>
              </div>

              <div className="border-b border-[#e5e7eb] md:col-span-2 md:border-0">
                <button
                  type="button"
                  onClick={() => toggleFooterMenu('buyRent')}
                  aria-expanded={openFooterMenus.buyRent}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-start md:pointer-events-none md:py-0"
                >
                  <span className="font-heading text-sm font-bold text-[#191c1d]">
                    Buy &amp; Rent
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f3f4f5] text-[#311d61] md:hidden">
                    {openFooterMenus.buyRent ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                <ul
                  className={`space-y-1 text-sm text-[#494550] md:space-y-2.5 ${
                    openFooterMenus.buyRent ? 'block pb-5' : 'hidden'
                  } md:mt-4 md:block md:pb-0`}
                >
                  <li>
                    <button
                      type="button"
                      onClick={() => handleQuickFilter('sale')}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      Buy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleQuickFilter('rent')}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      Rent
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleQuickFilter('commercial')}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      Commercial
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('new-projects')}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      New Projects
                    </button>
                  </li>
                </ul>
              </div>

              <div className="border-b border-[#e5e7eb] md:col-span-2 md:border-0">
                <button
                  type="button"
                  onClick={() => toggleFooterMenu('manzil')}
                  aria-expanded={openFooterMenus.manzil}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-start md:pointer-events-none md:py-0"
                >
                  <span className="font-heading text-sm font-bold text-[#191c1d]">
                    Manzil
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f3f4f5] text-[#311d61] md:hidden">
                    {openFooterMenus.manzil ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                <ul
                  className={`space-y-1 text-sm text-[#494550] md:space-y-2.5 ${
                    openFooterMenus.manzil ? 'block pb-5' : 'hidden'
                  } md:mt-4 md:block md:pb-0`}
                >
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection('agents')}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      Our Agents
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setMortgageInitialPrice(185000);
                        setMortgageOpen(true);
                      }}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      Mortgage Calculator
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setSavedOpen(true)}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      Saved Properties
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setAboutOpen(true)}
                      className="cursor-pointer py-1.5 hover:text-[#311d61] md:py-0"
                    >
                      About Us
                    </button>
                  </li>
                </ul>
              </div>

              <div className="border-b border-[#e5e7eb] md:col-span-4 md:border-0">
                <button
                  type="button"
                  onClick={() => toggleFooterMenu('newsletter')}
                  aria-expanded={openFooterMenus.newsletter}
                  className="flex w-full cursor-pointer items-center justify-between py-4 text-start md:pointer-events-none md:py-0"
                >
                  <span className="font-heading text-sm font-bold text-[#191c1d]">
                    Newsletter
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f3f4f5] text-[#311d61] md:hidden">
                    {openFooterMenus.newsletter ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
                <div
                  className={`${
                    openFooterMenus.newsletter ? 'block pb-5' : 'hidden'
                  } md:mt-2 md:block md:pb-0`}
                >
                  <p className="text-sm text-[#494550]">
                    Get new listings in your inbox.
                  </p>
                  {newsletterSubscribed ? (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-4 py-3 text-xs font-semibold text-[#311d61]">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Subscribed — weekly Bahrain listings will arrive in your inbox.</span>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (!newsletterEmail.trim()) return;
                        setNewsletterSubscribed(true);
                        setNewsletterEmail('');
                      }}
                      className="mt-4 flex flex-col gap-2 sm:flex-row"
                    >
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder="Your email"
                        className="h-11 min-w-0 flex-1 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 text-sm outline-none focus:border-[#483579] focus:bg-white"
                      />
                      <button
                        type="submit"
                        className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#483579]"
                      >
                        Subscribe
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e7eb] pt-6 pb-2 text-xs text-[#494550] sm:pb-0">
              <p>© 2026 Manzil. All rights reserved.</p>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 font-semibold text-[#191c1d] hover:text-[#311d61] sm:min-h-0"
              >
                <span>Back to top</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#311d61] text-white sm:h-7 sm:w-7">
                  <ArrowUp className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>
        </footer>

      {/* Bottom Floating Option 2 / Option 3 / Option 4 Switcher Bar */}
      <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 pointer-events-none sm:px-4">
        <div
          role="tablist"
          aria-label="Homepage layout option"
          className="no-scrollbar pointer-events-auto inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[#e5e7eb] bg-white/95 p-1 shadow-[0_12px_32px_rgba(49,29,97,0.18)] backdrop-blur-md"
        >
          {([
            { id: 'option2', label: 'Option 2' },
            { id: 'option3', label: 'Option 3' },
            { id: 'option4', label: 'Option 4' },
            { id: 'option5', label: 'Option 5' },
          ] as const).map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={designOption === opt.id}
              onClick={() => switchDesign(opt.id)}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap sm:px-4 sm:text-xs ${
                designOption === opt.id
                  ? 'bg-[#311d61] text-white'
                  : 'text-[#494550] hover:text-[#311d61]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Modals */}
      <PropertyDetailModal
        property={activeProperty}
        isSaved={activeProperty ? savedIds.includes(activeProperty.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setActiveProperty(null)}
        onOpenMortgage={(price) => {
          setMortgageInitialPrice(price);
          setMortgageOpen(true);
        }}
      />

      <SavedPropertiesModal
        open={savedOpen}
        properties={savedProperties}
        onClose={() => setSavedOpen(false)}
        onSelectProperty={setActiveProperty}
        onRemoveSaved={toggleSave}
      />

      <MortgageCalculatorModal
        open={mortgageOpen}
        initialPrice={mortgageInitialPrice}
        onClose={() => setMortgageOpen(false)}
      />

      <ListPropertyModal
        open={listPropertyOpen}
        onClose={() => setListPropertyOpen(false)}
        onSubmitListing={handlePublishProperty}
      />

      <AgenciesModal
        open={agenciesOpen}
        onClose={() => setAgenciesOpen(false)}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />

      <MobileSearchModal
        open={mobileSearchOpen}
        lang={lang}
        properties={properties}
        filters={filters}
        onUpdateFilters={setFilters}
        onExecuteSearch={handleExecuteSearch}
        onClose={() => setMobileSearchOpen(false)}
      />

      {aboutOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
          onClick={() => setAboutOpen(false)}
        >
          <div
            className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-4">
              <div className="flex items-center gap-2.5">
                <ManzilLogo variant="blue" className="h-8" alt="Manzil" />
                <h2 className="font-heading text-lg font-bold text-[#191c1d]">
                  About Manzil
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                aria-label="Close about modal"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#494550]">
              Manzil connects buyers, tenants, and investors directly with verified properties and trusted real estate specialists across all five Governorates of the Kingdom of Bahrain.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#f3f4f5] p-4 text-center">
              <div>
                <p className="tabular-nums font-heading text-2xl font-bold text-[#311d61]">
                  {stats.listings}
                </p>
                <p className="text-xs text-[#494550]">Live listings</p>
              </div>
              <div>
                <p className="tabular-nums font-heading text-2xl font-bold text-[#311d61]">
                  {stats.areas}
                </p>
                <p className="text-xs text-[#494550]">Bahrain areas covered</p>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#494550]">
              Enquiries:{' '}
              <a
                href="mailto:info@manzil.aaloa.com"
                className="font-semibold text-[#311d61]"
              >
                info@manzil.aaloa.com
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
