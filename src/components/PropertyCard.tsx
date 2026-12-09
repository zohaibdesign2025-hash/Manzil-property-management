import React from 'react';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Heart,
  Phone,
  Mail,
  Camera,
  BadgeCheck,
  ArrowUpRight,
} from 'lucide-react';
import { Property } from '../data/manzilData';

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5L2 22l5.156-1.359c1.469.797 3.125 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.375-5.156-4.578-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.359 2.422 1.5.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
  </svg>
);

interface PropertyCardProps {
  property: Property;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onSelect: (property: Property) => void;
  variant?: 'featured' | 'compact';
  designOption?: 'option2' | 'option3' | 'option4';
  lang?: 'en' | 'ar';
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  property,
  isSaved,
  onToggleSave,
  onSelect,
  variant = 'featured',
  designOption = 'option2',
  lang = 'en',
}) => {
  const isRent = property.propertyFor === 'rent';
  const formattedPrice = property.price.toLocaleString('en-US');

  if (designOption === 'option3') {
    return (
      <article
        onClick={() => onSelect(property)}
        className="group flex h-full cursor-pointer flex-col"
      >
        {/* Clean Full-Bleed Square/4:3 Architectural Thumbnail with Minimal Save Affordance */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#edeeef]">
          <img
            src={property.thumbnail}
            alt={property.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(property.id);
            }}
            aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
            className="absolute end-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-sm backdrop-blur-sm transition-transform duration-150 hover:scale-105 sm:h-8 sm:w-8"
          >
            <Heart
              className={`h-4 w-4 sm:h-3.5 sm:w-3.5 ${
                isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
              }`}
            />
          </button>
          <span className="absolute bottom-3 start-3 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#311d61] backdrop-blur-sm">
            {isRent
              ? lang === 'ar'
                ? 'للإيجار'
                : 'To rent'
              : lang === 'ar'
              ? 'للبيع'
              : 'For sale'}
          </span>
        </div>

        {/* Compact Specs Line Directly Below Photo (Option 3 Reference Style) */}
        <div className="tabular-nums mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#494550]">
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-3.5 w-3.5 text-[#483579]" />
            {property.bedroom === 0 ? 'Studio' : property.bedroom}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath className="h-3.5 w-3.5 text-[#483579]" />
            {property.bathroom}
          </span>
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3 w-3 text-[#483579]" />
            {property.size} m²
          </span>
          {property.verified && (
            <span className="ms-auto inline-flex items-center gap-1 text-[11px] font-semibold text-[#483579]">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          )}
        </div>

        <h3 className="mt-1.5 font-heading text-[15px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#191c1d] transition-colors group-hover:text-[#311d61]">
          {property.title}
        </h3>
        <p className="mt-0.5 text-xs text-[#494550]">
          {property.community}, {property.governorate}
        </p>

        <div className="mt-auto flex flex-col items-stretch justify-between gap-2.5 pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
          <p className="tabular-nums font-heading text-base font-semibold tracking-[-0.02em] text-[#191c1d] sm:text-lg">
            {formattedPrice} BHD
            {isRent && (
              <span className="text-xs font-normal text-[#494550]">/mo</span>
            )}
          </p>

          <div
            className="flex items-center gap-2 sm:gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={`tel:${property.agent.phone}`}
              aria-label={`Call agent for ${property.title}`}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-full border border-[#e5e7eb] bg-white px-2.5 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] sm:h-8 sm:flex-none sm:text-[11px]"
            >
              <Phone className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
              <span>Call</span>
            </a>
            <a
              href={`mailto:info@manzil.aaloa.com?subject=${encodeURIComponent(
                `Enquiry: ${property.title} (${property.referenceNumber})`
              )}&body=${encodeURIComponent(
                `Hello ${property.agent.name},\n\nI am interested in "${property.title}" (${property.referenceNumber}) in ${property.community}.\n\nPlease share more details.`
              )}`}
              aria-label={`Email agent for ${property.title}`}
              className="inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-full border border-[#e5e7eb] bg-white px-2.5 text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] sm:h-8 sm:flex-none sm:text-[11px]"
            >
              <Mail className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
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
      </article>
    );
  }

  if (designOption === 'option4') {
    return (
      <article
        onClick={() => onSelect(property)}
        className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#483579]/40 hover:shadow-xl"
      >
        <div className="relative aspect-[4/4.6] min-h-[340px] overflow-hidden bg-[#191030] sm:aspect-[4/4.2] sm:min-h-0">
          <img
            src={property.thumbnail}
            alt={property.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160c2e] via-[#160c2e]/35 to-black/15"
            aria-hidden="true"
          />

          <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
            <span className="rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#311d61] backdrop-blur-sm">
              {isRent ? (lang === 'ar' ? 'للإيجار' : 'To rent') : lang === 'ar' ? 'للبيع' : 'For sale'}
              {property.verified ? ' · Verified' : ''}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-transform duration-150 hover:scale-105 sm:h-8 sm:w-8"
            >
              <Heart
                className={`h-4 w-4 sm:h-3.5 sm:w-3.5 ${
                  isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
                }`}
              />
            </button>
          </div>

          <div className="absolute inset-x-4 bottom-4 text-white">
            <span className="inline-block rounded bg-[#e9ddff] px-2 py-0.5 text-[10px] font-bold text-[#311d61]">
              {property.propertyType}
            </span>
            <h3 className="mt-2 font-heading text-[15px] font-semibold leading-[1.3] tracking-[-0.015em] text-white sm:text-base">
              {property.title}
            </h3>
            <p className="mt-0.5 text-xs text-white/80">
              {property.community}, {property.governorate}
            </p>
            <div className="tabular-nums mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-white/85 sm:gap-3">
              <span>{property.bedroom === 0 ? 'Studio' : `${property.bedroom} Beds`}</span>
              <span>·</span>
              <span>{property.bathroom} Baths</span>
              <span>·</span>
              <span>{property.size} m²</span>
            </div>
            <p className="tabular-nums mt-2 font-heading text-lg font-bold text-white sm:mt-2.5 sm:text-xl">
              {formattedPrice} BHD
              {isRent && (
                <span className="text-xs font-medium text-white/75"> /mo</span>
              )}
            </p>
          </div>
        </div>

        <div
          className="flex items-center gap-2 border-t border-[#e5e7eb] bg-white p-3"
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={`tel:${property.agent.phone}`}
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] sm:h-9"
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
            className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] text-xs font-semibold text-[#311d61] transition-colors hover:border-[#311d61] sm:h-9"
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
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white transition-opacity hover:opacity-90 sm:h-9 sm:w-9"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </article>
    );
  }

  // Option 2 Minimalist Architectural Card
  return (
    <article
      onClick={() => onSelect(property)}
      className="group flex h-full cursor-pointer flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#edeeef]">
        <img
          src={property.thumbnail}
          alt={property.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
          aria-hidden="true"
        />

        <div className="absolute inset-x-3.5 top-3.5 flex items-center justify-between gap-2">
          <span className="rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#311d61] shadow-xs backdrop-blur-sm">
            {isRent
              ? lang === 'ar'
                ? 'للإيجار'
                : 'To rent'
              : lang === 'ar'
              ? 'للبيع'
              : 'For sale'}
            {property.agent?.isSuperagent ? ' · SuperAgent' : ''}
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(property.id);
              }}
              aria-label={isSaved ? 'Remove from saved properties' : 'Save property'}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-transform duration-150 hover:scale-105 sm:h-8 sm:w-8"
            >
              <Heart
                className={`h-4 w-4 sm:h-3.5 sm:w-3.5 ${
                  isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
                }`}
              />
            </button>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#191c1d] shadow-xs transition-colors group-hover:bg-[#311d61] group-hover:text-white sm:h-8 sm:w-8">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between text-xs font-medium text-white">
          <span className="inline-flex items-center gap-1 text-white/95">
            {property.verified && (
              <>
                <BadgeCheck className="h-3.5 w-3.5 text-[#ffdea4]" />
                <span>Verified</span>
              </>
            )}
          </span>
          <span className="tabular-nums inline-flex items-center gap-1 rounded-md bg-black/50 px-2 py-0.5 text-[11px] text-white backdrop-blur-sm">
            <Camera className="h-3 w-3" />
            {property.imagesCount}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-3.5 sm:pt-4">
        <div className="flex items-start justify-between gap-2.5">
          <h3 className="min-w-0 flex-1 font-heading text-[14px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#191c1d] transition-colors group-hover:text-[#311d61] sm:text-[14.5px]">
            {property.title}
          </h3>
          <p className="tabular-nums shrink-0 font-heading text-[15px] font-semibold tracking-[-0.015em] text-[#311d61]">
            {formattedPrice} BHD
            {isRent && (
              <span className="text-[11px] font-medium text-[#494550]">/mo</span>
            )}
          </p>
        </div>

        <div className="mt-1.5 mb-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-xs text-[#494550]">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#483579]" />
            <span>{property.community}</span>
          </span>
          <span className="text-[#494550]">
            {property.propertyType} · {property.furnished}
            {property.rentType ? ` · ${property.rentType}` : ''}
          </span>
        </div>

        <div className="tabular-nums mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-t border-[#e5e7eb] pt-3 text-xs font-medium text-[#494550]">
          <span className="inline-flex items-center gap-1">
            <Maximize2 className="h-3.5 w-3.5 text-[#483579]" />
            {property.size} m²
          </span>
          <span className="inline-flex items-center gap-1">
            <BedDouble className="h-3.5 w-3.5 text-[#483579]" />
            {property.bedroom === 0 ? 'Studio' : `${property.bedroom} Bed`}
          </span>
          <span className="inline-flex items-center gap-1">
            <Bath className="h-3.5 w-3.5 text-[#483579]" />
            {property.bathroom} Bath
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
    </article>
  );
};
