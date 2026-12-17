import { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Download, Search, X } from 'lucide-react';
import {
  FAQ_ITEMS,
  VENUES,
  WEDDING_PACKAGES,
  WEDDING_TRADITIONS,
} from '../data/weddingData';
import type {
  FaqItem,
  InquiryRecord,
  ShortlistItem,
} from '../types/wedding';
import { downloadInquirySummary } from '../utils/format';
import { RealIndiaEstateMap } from './RealIndiaEstateMap';

export interface InquiryPrefill {
  weddingDate?: string;
  guests?: string;
  tradition?: string;
  preferredVenue?: string;
  selectedPackage?: string;
  selectedOffer?: string;
  notes?: string;
  stamp: number;
}

interface MapFaqInquiryProps {
  prefill: InquiryPrefill | null;
  shortlist: ShortlistItem[];
  onRemoveShortlist: (id: string) => void;
  estimateSummary: string | null;
  onClearEstimate: () => void;
  onSubmitInquiry: (record: InquiryRecord) => void;
  savedCount: number;
  onOpenSavedInquiries: () => void;
}

const FAQ_CATS: (FaqItem['category'] | 'All')[] = [
  'All',
  'Planning',
  'Venues & Rules',
  'Dining',
  'Stays & Travel',
];

export function MapFaqInquiry({
  prefill,
  shortlist,
  onRemoveShortlist,
  estimateSummary,
  onClearEstimate,
  onSubmitInquiry,
  savedCount,
  onOpenSavedInquiries,
}: MapFaqInquiryProps) {
  // FAQ state
  const [faqCat, setFaqCat] = useState<FaqItem['category'] | 'All'>('All');
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  // Inquiry form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [city, setCity] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [nights, setNights] = useState('2 Nights / 3 Days');
  const [guests, setGuests] = useState('150–400 guests');
  const [tradition, setTradition] = useState(WEDDING_TRADITIONS[0].name);
  const [preferredVenue, setPreferredVenue] = useState('');
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectedOffer, setSelectedOffer] = useState('');
  const [budgetRange, setBudgetRange] = useState('₹60 Lakh – ₹1.2 Crore');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.weddingDate !== undefined) setWeddingDate(prefill.weddingDate);
    if (prefill.guests) setGuests(prefill.guests);
    if (prefill.tradition) setTradition(prefill.tradition);
    if (prefill.preferredVenue) setPreferredVenue(prefill.preferredVenue);
    if (prefill.selectedPackage) setSelectedPackage(prefill.selectedPackage);
    if (prefill.selectedOffer) setSelectedOffer(prefill.selectedOffer);
    if (prefill.notes) {
      setNotes((prev) => (prev.includes(prefill.notes!) ? prev : prev ? `${prev}\n${prefill.notes}` : prefill.notes!));
    }
    setSubmittedRecord(null);
  }, [prefill]);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      const catOk = faqCat === 'All' || item.category === faqCat;
      const qOk =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [faqCat, faqQuery]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = Math.floor(1000 + Math.random() * 9000);
    const record: InquiryRecord = {
      refId: `RVC-2026-${code}`,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      weddingDate,
      nights,
      guests,
      tradition,
      preferredVenue,
      selectedPackage,
      selectedOffer,
      budgetRange,
      notes: notes.trim(),
      shortlist: [...shortlist],
      estimateSummary: estimateSummary ?? undefined,
    };

    onSubmitInquiry(record);
    setSubmittedRecord(record);
  };

  return (
    <>
      {/* Interactive Real Indian Google Map & Connectivity */}
      <section id="estate-map" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              Live Geographic Map &amp; Estate Masterplan · South Goa, India
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Explore Our 64-Acre Cliffside Campus
            </h2>
            <p className="mt-3 text-base text-slate-700 leading-relaxed">
              Navigate real satellite coastal terrain at Cabo de Rama Coast, South Goa. Click any
              hotel, wedding venue, or Goa transit hub to inspect buggy timings and travel access.
            </p>
          </div>

          <RealIndiaEstateMap heightClass="h-[440px]" />
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section id="faq" className="py-20 lg:py-24 bg-[#F8F9FB] border-y border-[#E2E6EC]">
        <div className="max-w-[1000px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-medium text-[#83611F] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
              Essential Planning Answers
            </h2>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar bg-white border border-[#E2E6EC] p-1">
              {FAQ_CATS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFaqCat(cat)}
                  className={`px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    faqCat === cat ? 'bg-[#0B1F3A] text-white' : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <label className="relative block sm:w-60">
              <span className="sr-only">Search FAQs</span>
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder="Search Jain, curfew, rain..."
                className="w-full h-10 pl-9 pr-3 bg-white border border-[#CBD2DC] text-xs text-[#0B1F3A]"
              />
            </label>
          </div>

          <div className="mt-6 bg-white border border-[#E2E6EC] divide-y divide-[#E2E6EC]">
            {filteredFaqs.length === 0 ? (
              <p className="p-8 text-center text-sm text-slate-600">
                No questions matched “{faqQuery}”. Ask us directly in the proposal form below.
              </p>
            ) : (
              filteredFaqs.map((item) => {
                const open = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(open ? null : item.id)}
                      aria-expanded={open}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[#F8F9FB] transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="text-[11px] font-medium text-[#83611F] block mb-0.5">
                          {item.category}
                        </span>
                        <span className="text-sm md:text-base font-semibold text-[#0B1F3A]">
                          {item.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-600 shrink-0 transition-transform duration-200 ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <div className="px-6 pb-5 text-sm text-slate-700 leading-relaxed max-w-3xl">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* Request a Proposal / Full Wedding Inquiry Form */}
      <section id="inquiry" className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[#83611F] mb-2">
                Request a Bespoke Proposal
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#0B1F3A] leading-[1.1]">
                Begin Planning Your Wedding
              </h2>
              <p className="mt-4 text-sm md:text-base text-slate-700 leading-relaxed">
                Share your preferred dates and vision. Our Director of Romance, Ananya Deshmukh, and
                her specialists will respond within 24 hours with venue availability, a tailored
                floorplan, and a customized quotation in INR.
              </p>

              <div className="mt-8 pt-6 border-t border-[#E2E6EC] space-y-4 text-sm">
                <div>
                  <p className="text-xs text-slate-600">Direct Wedding Desk (India)</p>
                  <p className="font-semibold text-[#0B1F3A] tabular-nums mt-0.5">
                    +91 832 674 8800 (Ext. 2868)
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">WhatsApp Concierge (9 AM – 9 PM IST)</p>
                  <p className="font-semibold text-[#0B1F3A] tabular-nums mt-0.5">
                    +91 98220 44190
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Official Email</p>
                  <p className="font-semibold text-[#0B1F3A] mt-0.5">weddings@rajvanshcliff.in</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600">Estate Address</p>
                  <p className="text-slate-700 mt-0.5 leading-relaxed">
                    Rajvansh Cliff Hotels &amp; Resorts
                    <br />
                    Cabo de Rama Coast, Canacona, South Goa 403702, India
                  </p>
                </div>
              </div>

              {savedCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenSavedInquiries}
                  className="mt-6 text-xs font-semibold text-[#83611F] border-b border-[#83611F] hover:text-[#0B1F3A] hover:border-[#0B1F3A] pb-0.5 cursor-pointer tabular-nums"
                >
                  View Previous Inquiries ({savedCount})
                </button>
              )}
            </div>

            <div className="lg:col-span-8 bg-[#F8F9FB] border border-[#E2E6EC] p-7 md:p-10">
              {submittedRecord ? (
                <div className="py-6">
                  <div className="w-11 h-11 bg-[#0B1F3A] text-[#DEC082] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold text-[#83611F] tabular-nums">
                    Proposal Request Received · Ref {submittedRecord.refId}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#0B1F3A]">
                    Dhanyavaad, {submittedRecord.fullName}
                  </h3>
                  <p className="mt-3 text-sm text-slate-700 leading-relaxed max-w-xl">
                    Your wedding inquiry has been registered with our South Goa romance desk. A
                    copy of your details has been saved locally in this browser, and our team will
                    reach out to <strong>{submittedRecord.email}</strong> and{' '}
                    <strong className="tabular-nums">{submittedRecord.phone}</strong> within 24 hours.
                  </p>

                  <dl className="mt-6 pt-5 border-t border-[#E2E6EC] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <dt className="text-slate-600">Date</dt>
                      <dd className="font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                        {submittedRecord.weddingDate || 'Flexible'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-600">Guests</dt>
                      <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                        {submittedRecord.guests}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-600">Tradition</dt>
                      <dd className="font-semibold text-[#0B1F3A] mt-0.5">
                        {submittedRecord.tradition}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-600">Shortlist Attached</dt>
                      <dd className="font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                        {submittedRecord.shortlist.length} items
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => downloadInquirySummary(submittedRecord)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122E54] cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Summary (.txt)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-5 py-2.5 border border-[#CBD2DC] bg-white text-[#0B1F3A] text-xs font-semibold hover:border-[#0B1F3A] cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                  {/* Attached shortlist or budget estimate */}
                  {(shortlist.length > 0 || estimateSummary) && (
                    <div className="p-4 bg-white border border-[#E2E6EC] space-y-2.5">
                      <p className="text-xs font-semibold text-[#0B1F3A]">
                        Attached to Your Proposal
                      </p>
                      {estimateSummary && (
                        <div className="flex items-center justify-between gap-3 text-xs bg-[#F2F4F7] px-3 py-2">
                          <span className="text-slate-800">{estimateSummary}</span>
                          <button
                            type="button"
                            onClick={onClearEstimate}
                            aria-label="Remove attached budget estimate"
                            className="text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                      {shortlist.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {shortlist.map((item) => (
                            <span
                              key={item.id}
                              className="inline-flex items-center gap-1.5 text-xs bg-[#F2F4F7] border border-[#E2E6EC] px-2.5 py-1 text-[#0B1F3A]"
                            >
                              <span>
                                {item.kind}: {item.name}
                              </span>
                              <button
                                type="button"
                                onClick={() => onRemoveShortlist(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Full Name / Couple Name *
                      </span>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Arjun & Priya Sharma"
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      />
                      {errors.fullName && (
                        <span className="text-xs text-red-700 mt-1 block">{errors.fullName}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      />
                      {errors.email && (
                        <span className="text-xs text-red-700 mt-1 block">{errors.email}</span>
                      )}
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Phone / WhatsApp Number *
                      </span>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A] tabular-nums"
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-700 mt-1 block">{errors.phone}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        City of Residence
                      </span>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g., Mumbai, Delhi, Bengaluru, London"
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Preferred Start Date
                      </span>
                      <input
                        type="date"
                        min="2026-12-20"
                        value={weddingDate}
                        onChange={(e) => setWeddingDate(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A] tabular-nums"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Duration
                      </span>
                      <select
                        value={nights}
                        onChange={(e) => setNights(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      >
                        <option>1 Night / 2 Days</option>
                        <option>2 Nights / 3 Days</option>
                        <option>3 Nights / 4 Days</option>
                        <option>4+ Nights Estate Buyout</option>
                        <option>Single-Day / Pre-Wedding Shoot</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Estimated Guests
                      </span>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      >
                        <option>Up to 50 guests</option>
                        <option>50–150 guests</option>
                        <option>150–400 guests</option>
                        <option>400–1,000 guests</option>
                        <option>1,000–8,000 guests</option>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Primary Ceremony Style
                      </span>
                      <select
                        value={tradition}
                        onChange={(e) => setTradition(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      >
                        {WEDDING_TRADITIONS.map((t) => (
                          <option key={t.id} value={t.name}>{t.name}</option>
                        ))}
                        <option value="Multi-Cultural / Fusion Wedding">Multi-Cultural / Fusion Wedding</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Preferred Venue
                      </span>
                      <select
                        value={preferredVenue}
                        onChange={(e) => setPreferredVenue(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      >
                        <option value="">Recommend best match</option>
                        {VENUES.map((v) => (
                          <option key={v.id} value={v.name}>{v.name}</option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Package of Interest
                      </span>
                      <select
                        value={selectedPackage}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      >
                        <option value="">Bespoke Custom Proposal</option>
                        {WEDDING_PACKAGES.map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </label>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                        Estimated Overall Budget (INR)
                      </span>
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className="w-full h-11 px-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                      >
                        <option>Under ₹30 Lakh</option>
                        <option>₹30 Lakh – ₹60 Lakh</option>
                        <option>₹60 Lakh – ₹1.2 Crore</option>
                        <option>₹1.2 Crore – ₹2.5 Crore</option>
                        <option>₹2.5 Crore+ (Estate Buyout)</option>
                      </select>
                    </label>
                  </div>

                  {selectedOffer && (
                    <div className="flex items-center justify-between gap-2 px-3 py-2 bg-white border border-[#C5A059] text-xs text-[#0B1F3A]">
                      <span>
                        Applied privilege: <strong>{selectedOffer}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedOffer('')}
                        className="text-slate-500 hover:text-[#0B1F3A] cursor-pointer"
                        aria-label="Remove applied offer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <label className="block">
                    <span className="block text-xs font-medium text-[#0B1F3A] mb-1">
                      Dietary Needs, Functions &amp; Special Requests
                    </span>
                    <textarea
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Tell us about Jain/Halal requirements, desired dates flexibility, room splits, or site-visit plans..."
                      className="w-full p-3 bg-white border border-[#CBD2DC] text-sm text-[#0B1F3A]"
                    />
                  </label>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-600">
                      Zero obligation. Response guaranteed within 24 hours.
                    </p>
                    <button
                      type="submit"
                      className="px-7 py-3 bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#122E54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Submit Proposal Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
