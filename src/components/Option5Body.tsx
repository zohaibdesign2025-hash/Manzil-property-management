import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  Mail,
  MapPin,
  Maximize2,
  MessageSquare,
  Phone,
  Search,
} from 'lucide-react';
import {
  AGENTS,
  GOVERNORATES,
  PROJECTS,
  Project,
  Property,
} from '../data/manzilData';
import { WhatsAppIcon } from './PropertyCard';

interface Option5PropertyCardProps {
  property: Property;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onSelect: (property: Property) => void;
  lang?: 'en' | 'ar';
}

export const Option5PropertyCard: React.FC<Option5PropertyCardProps> = ({
  property,
  isSaved,
  onToggleSave,
  onSelect,
  lang = 'en',
}) => {
  const isRent = property.propertyFor === 'rent';
  const formattedPrice = property.price.toLocaleString('en-US');
  const showTypePrefix =
    property.propertyType === 'Villa' ||
    property.propertyType === 'Penthouse' ||
    property.propertyType === 'Duplex' ||
    property.propertyType === 'Townhouse' ||
    property.propertyType === 'Office' ||
    property.propertyType === 'Land';

  const eyebrow = showTypePrefix
    ? `${property.propertyType.toUpperCase()} · ${property.furnished.toUpperCase()}`
    : property.furnished.toUpperCase();

  return (
    <article
      onClick={() => onSelect(property)}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_2px_10px_rgba(25,28,29,0.04)] transition-all duration-150 hover:border-[#483579]/35 hover:shadow-md"
    >
      {/* Card Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#edeeef]">
        <img
          src={property.thumbnail}
          alt={property.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Top-left Status Pills */}
        <div className="absolute start-3 top-3 flex max-w-[calc(100%-3.5rem)] flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#191c1d] shadow-xs backdrop-blur-xs">
            {isRent
              ? lang === 'ar'
                ? 'للإيجار'
                : 'To rent'
              : lang === 'ar'
              ? 'للبيع'
              : 'For sale'}
          </span>
          {property.agent?.isSuperagent && (
            <span className="rounded-md bg-[#ede9fe] px-2.5 py-0.5 text-[11px] font-semibold text-[#4c1d95] shadow-xs">
              SuperAgent
            </span>
          )}
          {property.isFeatured && (
            <span className="rounded-md bg-[#fde68a] px-2.5 py-0.5 text-[11px] font-semibold text-[#78350f] shadow-xs">
              Featured
            </span>
          )}
        </div>

        {/* Top-right Save Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(property.id);
          }}
          aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
          className="absolute end-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-transform duration-150 hover:scale-105 sm:h-8 sm:w-8"
        >
          <Heart
            className={`h-4 w-4 sm:h-3.5 sm:w-3.5 ${
              isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
            }`}
          />
        </button>

        {/* Bottom-right Photo Count */}
        <span className="tabular-nums absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#191c1d] shadow-xs">
          <Camera className="h-3 w-3 text-[#494550]" />
          {property.imagesCount}
        </span>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-[18px]">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
          {eyebrow}
        </p>

        <h3 className="mt-1 font-heading text-[13.5px] font-bold leading-snug text-[#191c1d] transition-colors group-hover:text-[#311d61]">
          {property.title}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#494550]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#494550]" />
            <span>{property.community}</span>
          </span>
          {property.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#f3e8ff] px-2 py-0.5 text-[11px] font-medium text-[#5b21b6]">
              <BadgeCheck className="h-3 w-3" />
              <span>Verified</span>
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="tabular-nums font-heading text-[16px] font-bold text-[#311d61]">
            {formattedPrice} BHD
            {isRent && (
              <span className="text-xs font-normal text-[#6b7280]"> /month</span>
            )}
          </p>
          {property.rentType === 'inclusive' && (
            <span className="rounded-md bg-[#f3e8ff] px-2.5 py-0.5 text-[11px] font-medium text-[#6d28d9]">
              inclusive
            </span>
          )}
        </div>

        <div className="mt-auto pt-3.5">
          <div className="tabular-nums flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#f1f2f4] pt-3 text-xs text-[#494550]">
            <span className="inline-flex items-center gap-1">
              <BedDouble className="h-3.5 w-3.5 text-[#6b7280]" />
              {property.bedroom === 0 ? 'Studio' : `${property.bedroom} beds`}
            </span>
            <span className="inline-flex items-center gap-1">
              <Bath className="h-3.5 w-3.5 text-[#6b7280]" />
              {property.bathroom} baths
            </span>
            <span className="inline-flex items-center gap-1">
              <Maximize2 className="h-3.5 w-3.5 text-[#6b7280]" />
              {property.size} m²
            </span>
          </div>

          <div
            className="mt-3 flex items-center gap-2 pt-1"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={`tel:${property.agent.phone}`}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#f3f4f5] sm:h-8"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call</span>
            </a>
            <a
              href={`mailto:info@manzil.aaloa.com?subject=${encodeURIComponent(
                `Enquiry: ${property.title} (${property.referenceNumber})`
              )}&body=${encodeURIComponent(
                `Hello ${property.agent.name},\n\nI am interested in "${property.title}" (${property.referenceNumber}) in ${property.community}.\n\nPlease share more details.`
              )}`}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-white text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] hover:bg-[#f3f4f5] sm:h-8"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
            <a
              href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
                `Hello ${property.agent.name}, I am interested in "${property.title}" (${property.referenceNumber}) on Manzil.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp agent for ${property.title}`}
              title="WhatsApp"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white transition-opacity hover:opacity-90 sm:h-8 sm:w-8"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] sm:h-4 sm:w-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};

interface Option5BodyProps {
  lang: 'en' | 'ar';
  featuredProperties: Property[];
  recentProperties: Property[];
  savedIds: number[];
  onToggleSave: (id: number) => void;
  onSelectProperty: (property: Property) => void;
  onSelectProject: (project: Project) => void;
  onSelectGovernorate: (govKey: string) => void;
  onSelectAgent: (agentId: number) => void;
}

export const Option5Body: React.FC<Option5BodyProps> = ({
  lang,
  featuredProperties,
  recentProperties,
  savedIds,
  onToggleSave,
  onSelectProperty,
  onSelectProject,
  onSelectGovernorate,
  onSelectAgent,
}) => {
  const isAr = lang === 'ar';
  const [showAllFeatured, setShowAllFeatured] = useState(false);
  const [showAllRecent, setShowAllRecent] = useState(false);
  const [showAllAgents, setShowAllAgents] = useState(false);

  const featuredRailRef = useRef<HTMLDivElement>(null);
  const recentRailRef = useRef<HTMLDivElement>(null);
  const agentsRailRef = useRef<HTMLDivElement>(null);

  const scrollRail = (
    ref: React.RefObject<HTMLDivElement | null>,
    dir: 'left' | 'right'
  ) => {
    if (!ref.current) return;
    ref.current.scrollBy({
      left: dir === 'left' ? -380 : 380,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* 1. Featured properties */}
      <section id="featured-properties" className="bg-white py-11 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#191c1d] sm:text-[28px]">
                {isAr ? 'العقارات المميزة' : 'Featured properties'}
              </h2>
              <p className="mt-1 text-sm text-[#6b7280]">
                {isAr
                  ? 'عقارات مختارة بعناية من محفظتنا'
                  : 'Hand-picked listings from our portfolio'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllFeatured((v) => !v)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:min-h-0 sm:text-sm"
            >
              <span>{showAllFeatured ? 'Show carousel' : 'View all'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative mt-7">
            {!showAllFeatured && (
              <>
                <button
                  type="button"
                  onClick={() => scrollRail(featuredRailRef, 'left')}
                  aria-label="Scroll featured properties left"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#494550] shadow-md transition-colors hover:border-[#311d61] hover:text-[#311d61] md:flex md:absolute md:-start-4 md:top-1/2 md:z-10 md:-translate-y-1/2"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(featuredRailRef, 'right')}
                  aria-label="Scroll featured properties right"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#494550] shadow-md transition-colors hover:border-[#311d61] hover:text-[#311d61] md:flex md:absolute md:-end-4 md:top-1/2 md:z-10 md:-translate-y-1/2"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {showAllFeatured ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {featuredProperties.map((property) => (
                  <Option5PropertyCard
                    key={property.id}
                    property={property}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={onToggleSave}
                    onSelect={onSelectProperty}
                    lang={lang}
                  />
                ))}
              </div>
            ) : (
              <div
                ref={featuredRailRef}
                className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-5 md:px-0"
              >
                {featuredProperties.map((property) => (
                  <div
                    key={property.id}
                    className="w-[84vw] max-w-[340px] flex-none snap-start md:w-[calc((100%-20px)/2)] md:max-w-none lg:w-[calc((100%-40px)/3)]"
                  >
                    <Option5PropertyCard
                      property={property}
                      isSaved={savedIds.includes(property.id)}
                      onToggleSave={onToggleSave}
                      onSelect={onSelectProperty}
                      lang={lang}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. How Manzil works */}
      <section className="bg-[#f7f7f9] py-12 sm:py-16">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="text-center">
            <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#191c1d] sm:text-[26px]">
              {isAr ? 'كيف يعمل منزل' : 'How Manzil works'}
            </h2>
            <p className="mt-1.5 text-sm text-[#6b7280]">
              {isAr
                ? 'من البحث إلى استلام المفاتيح في ثلاث خطوات بسيطة'
                : 'From search to keys in three simple steps'}
            </p>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-8">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:block md:absolute md:inset-x-[17%] md:top-7 md:h-px md:bg-[#e5e7eb]"
            />

            {[
              {
                num: '1',
                icon: <Search className="h-5 w-5" />,
                title: 'Search & filter',
                desc: 'Use smart filters or describe what you want and let Manzil AI find the match.',
              },
              {
                num: '2',
                icon: <Heart className="h-5 w-5" />,
                title: 'Shortlist & compare',
                desc: 'Save favourites, view photos and maps, and check verified details.',
              },
              {
                num: '3',
                icon: <MessageSquare className="h-5 w-5" />,
                title: 'Talk to the agent',
                desc: 'Send an enquiry or WhatsApp the listing agent directly, no middlemen.',
              },
            ].map((step) => (
              <div key={step.num} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#3b2171] text-white shadow-sm">
                  {step.icon}
                  <span className="tabular-nums absolute -top-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#f5c451] text-[11px] font-bold text-[#191c1d] shadow-xs">
                    {step.num}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-[15px] font-bold text-[#191c1d]">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-[270px] text-xs leading-relaxed text-[#6b7280]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Recently added */}
      <section className="bg-white py-11 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#191c1d] sm:text-[28px]">
                {isAr ? 'أضيف حديثاً' : 'Recently added'}
              </h2>
              <p className="mt-1 text-sm text-[#6b7280]">
                {isAr ? 'جديد في السوق هذا الأسبوع' : 'Fresh on the market this week'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllRecent((v) => !v)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:min-h-0 sm:text-sm"
            >
              <span>{showAllRecent ? 'Show carousel' : 'View all'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative mt-7">
            {!showAllRecent && (
              <>
                <button
                  type="button"
                  onClick={() => scrollRail(recentRailRef, 'left')}
                  aria-label="Scroll recently added left"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#494550] shadow-md transition-colors hover:border-[#311d61] hover:text-[#311d61] md:flex md:absolute md:-start-4 md:top-1/2 md:z-10 md:-translate-y-1/2"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(recentRailRef, 'right')}
                  aria-label="Scroll recently added right"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#494550] shadow-md transition-colors hover:border-[#311d61] hover:text-[#311d61] md:flex md:absolute md:-end-4 md:top-1/2 md:z-10 md:-translate-y-1/2"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            {showAllRecent ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {recentProperties.map((property) => (
                  <Option5PropertyCard
                    key={property.id}
                    property={property}
                    isSaved={savedIds.includes(property.id)}
                    onToggleSave={onToggleSave}
                    onSelect={onSelectProperty}
                    lang={lang}
                  />
                ))}
              </div>
            ) : (
              <div
                ref={recentRailRef}
                className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:gap-5 md:px-0"
              >
                {recentProperties.map((property) => (
                  <div
                    key={property.id}
                    className="w-[84vw] max-w-[340px] flex-none snap-start md:w-[calc((100%-20px)/2)] md:max-w-none lg:w-[calc((100%-40px)/3)]"
                  >
                    <Option5PropertyCard
                      property={property}
                      isSaved={savedIds.includes(property.id)}
                      onToggleSave={onToggleSave}
                      onSelect={onSelectProperty}
                      lang={lang}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. New projects */}
      <section id="new-projects" className="bg-[#f7f7f9] py-11 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#191c1d] sm:text-[28px]">
                {isAr ? 'مشاريع جديدة' : 'New projects'}
              </h2>
              <p className="mt-1 text-sm text-[#6b7280]">
                {isAr
                  ? 'مشاريع قيد الإنشاء ومطلقة حديثاً'
                  : 'Off-plan and newly launched developments'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectProject(PROJECTS[0])}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:min-h-0 sm:text-sm"
            >
              <span>View all</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_2px_10px_rgba(25,28,29,0.04)] transition-all duration-150 hover:border-[#483579]/35 hover:shadow-md"
              >
                <div className="relative flex h-44 items-center justify-center bg-[#e5e7eb] text-sm font-medium text-[#9ca3af] sm:h-48">
                  <span className="absolute start-3 top-3 rounded-md bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#191c1d] shadow-xs">
                    {project.status}
                  </span>
                  <span aria-hidden="true">—</span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6b7280]">
                    {project.developer}
                  </p>
                  <h3 className="mt-1 font-heading text-[16px] font-bold text-[#191c1d] transition-colors group-hover:text-[#311d61]">
                    {project.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#6b7280]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[#6b7280]" />
                    <span>{project.location}</span>
                  </p>

                  <p className="mt-3 text-xs text-[#6b7280]">
                    Price from{' '}
                    <span className="tabular-nums font-heading text-[14.5px] font-bold text-[#311d61]">
                      {project.priceFrom.toLocaleString('en-US')} BHD
                    </span>
                  </p>

                  <div className="mt-3.5 border-t border-[#f1f2f4] pt-3 text-xs text-[#6b7280]">
                    <p className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#6b7280]" />
                      <span>Handover {project.handover}</span>
                    </p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-[#6b7280]">
                      {project.unitTypes.join(', ')}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Browse by governorate */}
      <section id="governorates" className="bg-white py-11 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#191c1d] sm:text-[28px]">
              {isAr ? 'تصفح حسب المحافظة' : 'Browse by governorate'}
            </h2>
            <p className="mt-1 text-sm text-[#6b7280]">
              {isAr ? 'استكشف العقارات حسب المحافظة' : 'Explore listings by governorate'}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GOVERNORATES.map((gov) => (
              <button
                key={gov.key}
                type="button"
                onClick={() => onSelectGovernorate(gov.key)}
                className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white p-5 text-start shadow-[0_2px_10px_rgba(25,28,29,0.03)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:shadow-md"
              >
                {/* Decorative top-right lavender corner badge */}
                <span className="tabular-nums pointer-events-none absolute end-0 top-0 rounded-bl-[42px] bg-[#f4f0ff] ps-4 pe-3.5 pt-2.5 pb-3 text-[11px] font-semibold text-[#5b21b6]">
                  {gov.areas.length} areas
                </span>

                <div className="pe-14">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3b2171] text-white">
                    <Building2 className="h-5 w-5" />
                  </span>

                  <h3 className="mt-4 font-heading text-[15px] font-bold text-[#191c1d] transition-colors group-hover:text-[#311d61]">
                    {gov.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6b7280]">
                    {gov.areas.join(' · ')}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#311d61]">
                  <span>Explore</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Meet our agents */}
      <section id="agents" className="bg-[#f7f7f9] py-11 sm:py-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-[#191c1d] sm:text-[26px]">
              {isAr ? 'تعرف على وكلائنا' : 'Meet our agents'}
            </h2>
            <button
              type="button"
              onClick={() => setShowAllAgents((v) => !v)}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 text-xs font-semibold text-[#311d61] hover:underline whitespace-nowrap sm:min-h-0 sm:text-sm"
            >
              <span>{showAllAgents ? 'Show carousel' : 'See all'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative mt-7">
            {!showAllAgents && (
              <>
                <button
                  type="button"
                  onClick={() => scrollRail(agentsRailRef, 'left')}
                  aria-label="Scroll agents left"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#494550] shadow-md transition-colors hover:border-[#311d61] hover:text-[#311d61] md:flex md:absolute md:-start-4 md:top-1/2 md:z-10 md:-translate-y-1/2"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRail(agentsRailRef, 'right')}
                  aria-label="Scroll agents right"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-white text-[#494550] shadow-md transition-colors hover:border-[#311d61] hover:text-[#311d61] md:flex md:absolute md:-end-4 md:top-1/2 md:z-10 md:-translate-y-1/2"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </>
            )}

            <div
              ref={agentsRailRef}
              className={
                showAllAgents
                  ? 'grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
                  : 'no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0'
              }
            >
              {AGENTS.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => onSelectAgent(agent.id)}
                  className={`group flex cursor-pointer flex-col items-center rounded-2xl border border-[#e5e7eb] bg-white p-4 text-center shadow-[0_2px_8px_rgba(25,28,29,0.03)] transition-all duration-150 hover:border-[#483579]/40 hover:shadow-md ${
                    showAllAgents
                      ? ''
                      : 'w-[162px] flex-none snap-start sm:w-[176px] lg:w-[calc((100%-80px)/6)]'
                  }`}
                >
                  <div className="h-18 w-18 overflow-hidden rounded-full border border-[#e5e7eb] bg-[#ebecef]">
                    {agent.photoUrl ? (
                      <img
                        src={agent.photoUrl}
                        alt={agent.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full bg-[#ebecef]" aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="mt-3 w-full truncate font-heading text-xs font-bold text-[#191c1d]">
                    {agent.name}
                  </h3>
                  <p className="mt-0.5 w-full truncate text-[11px] text-[#6b7280]">
                    {agent.designation}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
