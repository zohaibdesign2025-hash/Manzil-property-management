import React, { useState } from 'react';
import {
  X,
  MapPin,
  BedDouble,
  Bath,
  Maximize2,
  Phone,
  MessageCircle,
  BadgeCheck,
  Award,
  Heart,
  Calculator,
  CheckCircle2,
  Building2,
  Calendar,
} from 'lucide-react';
import {
  Property,
  AGENCIES,
  ALL_LOCATIONS,
  GOVERNORATES,
  Project,
} from '../data/manzilData';

/* -------------------------------------------------------------------------- */
/* Property Detail Modal                                                      */
/* -------------------------------------------------------------------------- */
export const PropertyDetailModal: React.FC<{
  property: Property | null;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onClose: () => void;
  onOpenMortgage: (price: number) => void;
}> = ({ property, isSaved, onToggleSave, onClose, onOpenMortgage }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  if (!property) return null;

  const isRent = property.propertyFor === 'rent';

  const handleEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 overflow-hidden bg-[#edeeef] sm:h-80">
          <img
            src={property.thumbnail}
            alt={property.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

          <div className="absolute end-3 top-3 flex items-center gap-2 sm:end-4 sm:top-4">
            <button
              type="button"
              onClick={() => onToggleSave(property.id)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#191c1d] shadow-md"
              aria-label="Save property"
            >
              <Heart
                className={`h-4 w-4 ${
                  isSaved ? 'fill-[#483579] text-[#483579]' : 'text-[#494550]'
                }`}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#191c1d] shadow-md"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute inset-x-4 bottom-4 text-white sm:inset-x-6 sm:bottom-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded bg-[#311d61] px-2.5 py-1 text-white">
                {isRent ? 'To rent' : 'For sale'}
              </span>
              {property.verified && (
                <span className="inline-flex items-center gap-1 text-[#ffdea4]">
                  <BadgeCheck className="h-4 w-4" />
                  Verified
                </span>
              )}
              <span className="text-white/80">Ref: {property.referenceNumber}</span>
            </div>
            <h2 className="mt-2 font-heading text-lg font-bold sm:text-2xl">
              {property.title}
            </h2>
          </div>
        </div>

        <div className="grid gap-5 p-4 sm:grid-cols-12 sm:gap-6 sm:p-8">
          <div className="min-w-0 space-y-5 sm:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] pb-4">
              <div className="min-w-0">
                <p className="tabular-nums font-heading text-2xl font-bold text-[#311d61] sm:text-3xl">
                  {property.price.toLocaleString('en-US')} BHD
                  {isRent && (
                    <span className="text-sm font-medium text-[#494550]"> /month</span>
                  )}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-[#494550] sm:text-sm">
                  <MapPin className="h-4 w-4 shrink-0 text-[#483579]" />
                  <span>{property.community}, {property.governorate} Governorate</span>
                </p>
              </div>
              {!isRent && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenMortgage(property.price);
                  }}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#e5e7eb] px-3 py-2 text-xs font-semibold text-[#311d61] hover:bg-[#f3f4f5] sm:min-h-0"
                >
                  <Calculator className="h-3.5 w-3.5" />
                  Estimate mortgage
                </button>
              )}
            </div>

            <div className="tabular-nums grid grid-cols-3 gap-3 rounded-2xl bg-[#f3f4f5] p-4 text-center">
              <div>
                <BedDouble className="mx-auto h-5 w-5 text-[#483579]" />
                <p className="mt-1 text-sm font-bold text-[#191c1d]">
                  {property.bedroom === 0 ? 'Studio' : `${property.bedroom} Beds`}
                </p>
              </div>
              <div>
                <Bath className="mx-auto h-5 w-5 text-[#483579]" />
                <p className="mt-1 text-sm font-bold text-[#191c1d]">
                  {property.bathroom} Baths
                </p>
              </div>
              <div>
                <Maximize2 className="mx-auto h-5 w-5 text-[#483579]" />
                <p className="mt-1 text-sm font-bold text-[#191c1d]">
                  {property.size} m²
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-[#191c1d]">Key Specifications</h3>
              <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-[#e5e7eb] p-3">
                  <dt className="text-xs text-[#494550]">Property Type</dt>
                  <dd className="mt-0.5 font-semibold text-[#191c1d]">
                    {property.propertyType}
                  </dd>
                </div>
                <div className="rounded-xl border border-[#e5e7eb] p-3">
                  <dt className="text-xs text-[#494550]">Furnishing</dt>
                  <dd className="mt-0.5 font-semibold text-[#191c1d]">
                    {property.furnished}
                  </dd>
                </div>
                {property.rentType && (
                  <div className="rounded-xl border border-[#e5e7eb] p-3">
                    <dt className="text-xs text-[#494550]">Utilities</dt>
                    <dd className="mt-0.5 font-semibold capitalize text-[#191c1d]">
                      {property.rentType}
                    </dd>
                  </div>
                )}
                <div className="rounded-xl border border-[#e5e7eb] p-3">
                  <dt className="text-xs text-[#494550]">Photos</dt>
                  <dd className="mt-0.5 font-semibold text-[#191c1d]">
                    {property.imagesCount} verified photos
                  </dd>
                </div>
              </dl>
            </div>

            {property.highlights.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-[#191c1d]">Highlights</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#494550]">
                  {property.highlights.join(' · ')}
                </p>
              </div>
            )}
          </div>

          {/* Agent & Direct Enquiry Column */}
          <div className="min-w-0 rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:col-span-5 sm:p-5">
            <div className="flex items-center gap-3 border-b border-[#e5e7eb] pb-4">
              {property.agent.photoUrl ? (
                <img
                  src={property.agent.photoUrl}
                  alt={property.agent.name}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#311d61] font-heading text-sm font-bold text-white">
                  {property.agent.name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold leading-snug text-[#191c1d]">
                  {property.agent.name}
                </p>
                <p className="text-xs text-[#494550]">
                  {property.agent.designation}
                </p>
                {property.agent.isSuperagent && (
                  <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#483579]">
                    <Award className="h-3 w-3" /> SuperAgent
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={`tel:${property.agent.phone}`}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-[#311d61] bg-white text-xs font-semibold text-[#311d61] hover:bg-[#f3f4f5] sm:h-10"
              >
                <Phone className="h-3.5 w-3.5" />
                Call
              </a>
              <a
                href={`https://wa.me/${property.agent.whatsapp}?text=${encodeURIComponent(
                  `Hello ${property.agent.name}, I would like more details about "${property.title}" (${property.referenceNumber}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-[#25d366] text-xs font-semibold text-white hover:opacity-90 sm:h-10"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </a>
            </div>

            {sent ? (
              <div className="mt-5 rounded-xl bg-white p-4 text-center">
                <CheckCircle2 className="mx-auto h-7 w-7 text-[#311d61]" />
                <p className="mt-2 text-sm font-bold text-[#191c1d]">
                  Enquiry sent to {property.agent.name}
                </p>
                <p className="mt-1 text-xs text-[#494550]">
                  Expect a direct callback or WhatsApp reply shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnquiry} className="mt-5 space-y-2.5">
                <p className="text-xs font-semibold text-[#191c1d]">
                  Send a direct enquiry
                </p>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="h-10 w-full rounded-xl border border-[#e5e7eb] bg-white px-3 text-xs outline-none focus:border-[#483579]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone or WhatsApp (+973...)"
                  className="h-10 w-full rounded-xl border border-[#e5e7eb] bg-white px-3 text-xs outline-none focus:border-[#483579]"
                />
                <textarea
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Interested in scheduling a viewing..."
                  className="w-full rounded-xl border border-[#e5e7eb] bg-white p-3 text-xs outline-none focus:border-[#483579]"
                />
                <button
                  type="submit"
                  className="h-10 w-full cursor-pointer rounded-xl bg-[#311d61] text-xs font-semibold text-white transition-colors hover:bg-[#483579]"
                >
                  Request Viewing
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Saved Properties Drawer                                                    */
/* -------------------------------------------------------------------------- */
export const SavedPropertiesModal: React.FC<{
  open: boolean;
  properties: Property[];
  onClose: () => void;
  onSelectProperty: (p: Property) => void;
  onRemoveSaved: (id: number) => void;
}> = ({ open, properties, onClose, onSelectProperty, onRemoveSaved }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white p-4 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e5e7eb] pb-4">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#191c1d]">
              Saved Properties
            </h2>
            <p className="text-xs text-[#494550]">
              Shortlist & compare your favourite Bahrain homes
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved properties"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
          {properties.length === 0 ? (
            <div className="rounded-2xl border border-[#e5e7eb] bg-[#f8f9fa] p-6 text-center sm:p-8">
              <Heart className="mx-auto h-8 w-8 text-[#483579]" />
              <p className="mt-3 text-sm font-semibold text-[#191c1d]">
                No saved properties yet
              </p>
              <p className="mt-1 text-xs text-[#494550]">
                Tap the heart icon on any listing to shortlist and compare it here.
              </p>
            </div>
          ) : (
            properties.map((p) => (
              <div
                key={p.id}
                onClick={() => {
                  onClose();
                  onSelectProperty(p);
                }}
                className="flex cursor-pointer gap-3 rounded-2xl border border-[#e5e7eb] p-3 transition-colors hover:bg-[#f8f9fa]"
              >
                <img
                  src={p.thumbnail}
                  alt={p.title}
                  className="h-20 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold leading-snug text-[#191c1d]">
                    {p.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#494550]">
                    {p.community} · {p.bedroom} beds · {p.size} m²
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="tabular-nums font-heading text-sm font-bold text-[#311d61]">
                      {p.price.toLocaleString('en-US')} BHD
                      {p.propertyFor === 'rent' ? '/mo' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveSaved(p.id);
                      }}
                      className="min-h-[32px] cursor-pointer px-2 text-xs font-medium text-[#494550] hover:text-[#311d61]"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Mortgage Calculator Modal                                                  */
/* -------------------------------------------------------------------------- */
export const MortgageCalculatorModal: React.FC<{
  open: boolean;
  initialPrice?: number;
  onClose: () => void;
}> = ({ open, initialPrice = 185000, onClose }) => {
  const [price, setPrice] = useState(initialPrice);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);

  React.useEffect(() => {
    setPrice(initialPrice);
  }, [initialPrice]);

  if (!open) return null;

  const downAmount = (price * downPct) / 100;
  const principal = Math.max(0, price - downAmount);
  const monthlyRate = rate / 100 / 12;
  const totalMonths = years * 12;
  const monthlyPayment =
    monthlyRate === 0
      ? principal / totalMonths
      : (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalMonths))) /
        (Math.pow(1 + monthlyRate, totalMonths) - 1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#e5e7eb] pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e9ddff] text-[#311d61]">
              <Calculator className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 className="font-heading text-base font-bold text-[#191c1d] sm:text-lg">
                Mortgage Calculator
              </h2>
              <p className="text-xs text-[#494550]">
                Estimate monthly Bahrain property financing (BHD)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close mortgage calculator"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-[#311d61] p-5 text-white">
          <p className="text-xs font-medium text-white/75">
            Estimated monthly payment
          </p>
          <p className="tabular-nums mt-1 font-heading text-3xl font-bold">
            {Math.round(monthlyPayment).toLocaleString('en-US')} BHD
            <span className="text-sm font-normal text-white/75"> /month</span>
          </p>
          <p className="tabular-nums mt-2 text-xs text-[#ffdea4]">
            Loan amount: {Math.round(principal).toLocaleString('en-US')} BHD · Down payment:{' '}
            {Math.round(downAmount).toLocaleString('en-US')} BHD
          </p>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-semibold">
              <span>Property Price (BHD)</span>
              <span className="tabular-nums text-[#311d61]">
                {price.toLocaleString('en-US')} BHD
              </span>
            </div>
            <input
              type="range"
              min={40000}
              max={600000}
              step={5000}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="mt-2 w-full accent-[#311d61]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-[#494550]">
                Down Payment (%)
              </label>
              <input
                type="number"
                min={5}
                max={80}
                value={downPct}
                onChange={(e) => setDownPct(Number(e.target.value))}
                className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm font-semibold outline-none focus:border-[#483579]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#494550]">
                Interest Rate (%)
              </label>
              <input
                type="number"
                step={0.1}
                min={1}
                max={12}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm font-semibold outline-none focus:border-[#483579]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#494550]">
                Term (Years)
              </label>
              <input
                type="number"
                min={5}
                max={30}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm font-semibold outline-none focus:border-[#483579]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* List Your Property Modal (adds directly to live listings)                  */
/* -------------------------------------------------------------------------- */
export const ListPropertyModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSubmitListing: (newProp: Property) => void;
}> = ({ open, onClose, onSubmitListing }) => {
  const [title, setTitle] = useState('');
  const [propertyFor, setPropertyFor] = useState<'rent' | 'sale'>('rent');
  const [propertyType, setPropertyType] = useState<'Apartment' | 'Villa' | 'Townhouse' | 'Penthouse' | 'Office' | 'Land'>('Apartment');
  const [community, setCommunity] = useState('Seef');
  const [bedroom, setBedroom] = useState(2);
  const [bathroom, setBathroom] = useState(2);
  const [size, setSize] = useState(140);
  const [price, setPrice] = useState(650);
  const [furnished, setFurnished] = useState<'Furnished' | 'Semi-furnished' | 'Unfurnished'>('Furnished');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const gov =
    GOVERNORATES.find((g) => g.areas.includes(community))?.key || 'Capital';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newProp: Property = {
      id: Date.now(),
      referenceNumber: `MZ/${Math.floor(400 + Math.random() * 500)}`,
      title: title.trim().toUpperCase(),
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      propertyFor,
      propertyCategory: propertyType === 'Office' || propertyType === 'Land' ? 'Commercial' : 'Residential',
      propertyType,
      community,
      governorate: gov,
      furnished,
      rentType: propertyFor === 'rent' ? 'inclusive' : undefined,
      bedroom,
      bathroom,
      size,
      price,
      isFeatured: false,
      isRecent: true,
      verified: true,
      thumbnail:
        propertyType === 'Villa'
          ? '/assets/manzil/prop-txmw900rtod86t5w.webp'
          : '/assets/manzil/prop-p7omqnhmewvivqc5.webp',
      imagesCount: 6,
      agent: {
        id: 7,
        name: ownerName.trim() || 'Aisha Al-Dosari',
        designation: 'Property Owner / Consultant',
        phone: ownerPhone.trim() || '+97317004000',
        whatsapp: (ownerPhone.trim() || '97317004000').replace(/\D/g, ''),
        photoUrl: null,
        isSuperagent: false,
      },
      highlights: [community, furnished, 'Direct listing'],
    };
    onSubmitListing(newProp);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#e5e7eb] pb-4">
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-bold text-[#191c1d]">
              List with Manzil
            </h2>
            <p className="text-xs text-[#494550]">
              Reach verified buyers and tenants across Bahrain
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close list property modal"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#311d61]" />
            <h3 className="mt-4 font-heading text-xl font-bold text-[#191c1d]">
              Property submitted to Manzil
            </h3>
            <p className="mt-2 text-sm text-[#494550]">
              Your listing is now live in Recently Added and our live listings count has updated.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setTitle('');
                onClose();
              }}
              className="mt-6 cursor-pointer rounded-full bg-[#311d61] px-6 py-2.5 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#f3f4f5] p-1">
              {(['rent', 'sale'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setPropertyFor(mode);
                    setPrice(mode === 'rent' ? 650 : 120000);
                  }}
                  className={`cursor-pointer rounded-lg py-2 text-xs font-semibold capitalize transition-colors ${
                    propertyFor === mode
                      ? 'bg-[#311d61] text-white'
                      : 'text-[#494550]'
                  }`}
                >
                  For {mode}
                </button>
              ))}
            </div>

            <div>
              <label className="text-xs font-semibold text-[#191c1d]">
                Listing Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Spacious 2 Bed Sea View Apartment in Seef"
                className="mt-1 h-11 w-full rounded-xl border border-[#e5e7eb] px-3.5 text-sm outline-none focus:border-[#483579]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">
                  Property Type
                </label>
                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value as typeof propertyType)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#483579]"
                >
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Townhouse">Townhouse</option>
                  <option value="Penthouse">Penthouse</option>
                  <option value="Office">Office</option>
                  <option value="Land">Land</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">
                  Area / Community
                </label>
                <select
                  value={community}
                  onChange={(e) => setCommunity(e.target.value)}
                  className="mt-1 h-11 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#483579]"
                >
                  {ALL_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">Beds</label>
                <input
                  type="number"
                  min={0}
                  max={12}
                  value={bedroom}
                  onChange={(e) => setBedroom(Number(e.target.value))}
                  className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#483579]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">Baths</label>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={bathroom}
                  onChange={(e) => setBathroom(Number(e.target.value))}
                  className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#483579]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">Size (m²)</label>
                <input
                  type="number"
                  min={20}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#483579]"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">
                  Price (BHD)
                </label>
                <input
                  type="number"
                  min={100}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="tabular-nums mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-sm outline-none focus:border-[#483579]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">
                  Furnishing
                </label>
                <select
                  value={furnished}
                  onChange={(e) => setFurnished(e.target.value as typeof furnished)}
                  className="mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-xs outline-none"
                >
                  <option value="Furnished">Furnished</option>
                  <option value="Semi-furnished">Semi-furnished</option>
                  <option value="Unfurnished">Unfurnished</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Full name"
                  className="mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-xs outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-[#191c1d]">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={ownerPhone}
                  onChange={(e) => setOwnerPhone(e.target.value)}
                  placeholder="+973..."
                  className="mt-1 h-10 w-full rounded-xl border border-[#e5e7eb] px-3 text-xs outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="h-11 w-full cursor-pointer rounded-xl bg-[#311d61] text-sm font-semibold text-white transition-colors hover:bg-[#483579]"
            >
              Publish Property Listing
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* Agencies Directory Modal                                                   */
/* -------------------------------------------------------------------------- */
export const AgenciesModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:rounded-3xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#e5e7eb] pb-4">
          <div className="min-w-0">
            <h2 className="font-heading text-lg font-bold text-[#191c1d]">
              Partner Agencies in Bahrain
            </h2>
            <p className="text-xs text-[#494550]">
              {AGENCIES.length} verified real estate agencies on Manzil
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close agencies directory"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {AGENCIES.map((agency) => (
            <div
              key={agency.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e5e7eb] p-4 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ddff] text-[#311d61]">
                  <Building2 className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-sm font-bold text-[#191c1d]">
                    {agency.name}
                  </h3>
                  <p className="text-xs text-[#494550]">{agency.specialty}</p>
                  <p className="mt-1 text-xs font-medium text-[#483579]">
                    {agency.areas}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between gap-3 sm:justify-end sm:self-center">
                <span className="tabular-nums text-xs font-semibold text-[#494550]">
                  {agency.listingsCount} listings
                </span>
                <a
                  href={`tel:${agency.phone}`}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#311d61] px-4 text-xs font-semibold text-white hover:bg-[#483579] sm:h-9 sm:px-3.5"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* New Project Detail / Register Interest Modal                               */
/* -------------------------------------------------------------------------- */
export const ProjectModal: React.FC<{
  project: Project | null;
  onClose: () => void;
}> = ({ project, onClose }) => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 bg-[#311d61] sm:h-56">
          <img
            src={project.image}
            alt={project.name}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#311d61]/90 via-[#311d61]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project modal"
            className="absolute end-3 top-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#191c1d] sm:end-4 sm:top-4 sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="absolute inset-x-4 bottom-4 text-white sm:inset-x-6 sm:bottom-5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#ffdea4]">
              {project.developer} · {project.status}
            </p>
            <h2 className="mt-1 font-heading text-xl font-bold sm:text-2xl">{project.name}</h2>
          </div>
        </div>

        <div className="p-4 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] pb-4 sm:gap-4">
            <div className="flex items-center gap-2 text-sm text-[#494550]">
              <MapPin className="h-4 w-4 shrink-0 text-[#483579]" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#311d61]">
              <Calendar className="h-4 w-4 shrink-0" />
              <span>Handover {project.handover}</span>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#494550]">
            {project.description}
          </p>

          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#494550]">
              Available Unit Configurations
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#191c1d]">
              {project.unitTypes.join(' · ')}
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-1 rounded-2xl bg-[#f3f4f5] p-4 sm:flex-row sm:items-baseline sm:justify-between">
            <span className="text-xs font-medium text-[#494550]">Starting Price</span>
            <span className="tabular-nums font-heading text-xl font-bold text-[#311d61]">
              From {project.priceFrom.toLocaleString('en-US')} BHD
            </span>
          </div>

          {sent ? (
            <div className="mt-5 rounded-xl border border-[#e5e7eb] bg-[#f8f9fa] p-4 text-center text-sm font-semibold text-[#311d61]">
              Brochure & payment plan request received for {project.name}.
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.trim()) return;
                setSent(true);
              }}
              className="mt-5 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for floor plans & payment schedule"
                className="h-11 flex-1 rounded-xl border border-[#e5e7eb] px-3.5 text-sm outline-none focus:border-[#483579]"
              />
              <button
                type="submit"
                className="h-11 shrink-0 cursor-pointer rounded-xl bg-[#311d61] px-5 text-sm font-semibold text-white hover:bg-[#483579]"
              >
                Request Brochure
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
