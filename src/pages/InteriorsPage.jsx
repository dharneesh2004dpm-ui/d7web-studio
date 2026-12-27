import { useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const ESTIMATES = [
  { room: 'Modular Kitchen', detail: 'Marine ply, quartz counter, Hettich soft-close', fee: 'From ₹2.5L' },
  { room: 'Master Wardrobe', detail: 'Floor-to-ceiling teak laminate & loft storage', fee: 'From ₹1.1L' },
  { room: 'Living & Dining', detail: 'TV panelling, solid wood dining accents, lighting', fee: 'From ₹1.4L' },
  { room: 'Turnkey 2BHK Home', detail: 'Complete fit-out, ceiling & wall finishes', fee: 'From ₹8.5L' },
  { room: 'Commercial Office', detail: 'Acoustic workstations, partitions & reception', fee: 'From ₹18L' },
];

export default function InteriorsPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [scope, setScope] = useState('Turnkey 2BHK Home');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit phone number.');
    setError('');
    const url = buildWhatsAppUrl(
      `Hello D7 Interiors, I would like to schedule a free site visit.\nName: ${name.trim()}\nPhone: ${phone.trim()}\nScope: ${scope}`
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="font-interiors-sans min-h-screen bg-[#F2ECE4] text-[#1E1C1A]">
      {/* FULL-VIEWPORT ARCHITECTURAL HERO WITH TRANSPARENT OVERLAY NAV */}
      <section className="relative min-h-[86vh] w-full overflow-hidden bg-[#1E1C1A]">
        <SafeImage
          src="/images/interiors-hero.jpg"
          fallback="/images/photos/interiors-bedroom.jpg"
          alt="Luxury travertine and teak wood living room by D7 Interiors"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-[#1E1C1A]/65 via-[#1E1C1A]/25 to-[#1E1C1A]/88" />

        {/* Transparent Overlay Navigation */}
        <header className="relative z-10 mx-auto flex h-20 max-w-7xl items-center justify-between px-4 text-[#F2ECE4] sm:px-6 lg:px-8">
          <span className="font-interiors-serif text-xl tracking-[0.04em] whitespace-nowrap sm:text-2xl">
            D7 Interiors
          </span>
          <nav className="flex items-center gap-5 text-xs tracking-[0.18em] uppercase sm:gap-8">
            <a href="#monograph" className="hover:text-[#D9C7A9]">Projects</a>
            <a href="#estimates" className="hidden hover:text-[#D9C7A9] sm:inline">Estimates</a>
            <a href="#visit" className="border-b border-[#D9C7A9] pb-0.5 text-[#F2ECE4]">Site Visit</a>
          </nav>
        </header>

        {/* Bottom-centered Architectural Digest Title */}
        <div className="absolute right-6 bottom-14 left-6 z-10 mx-auto max-w-3xl text-center text-[#F2ECE4]">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#E6D8C2] uppercase">
            Architecture &amp; Interiors Studio
          </p>
          <h1 className="font-interiors-serif mt-4 text-4xl leading-[1.08] font-normal sm:text-6xl lg:text-7xl">
            Calm spaces shaped by light &amp; honest materials.
          </h1>
          <a
            href="#monograph"
            className="mt-8 inline-block border-b border-[#F2ECE4]/70 pb-1 text-xs tracking-[0.2em] uppercase transition-colors hover:border-[#D9C7A9] hover:text-[#D9C7A9]"
          >
            View Selected Monograph ↓
          </a>
        </div>
      </section>

      {/* ZIG-ZAG GIANT PROJECT SHOWCASES (6 distinct real interior photos) */}
      <main id="monograph" className="scroll-mt-12 mx-auto max-w-7xl space-y-20 px-4 py-20 sm:space-y-28 sm:px-6 sm:py-28 lg:px-8">
        {/* 01 Huge Full-Width Feature */}
        <article>
          <div className="overflow-hidden border border-[#D9CFC2]">
            <SafeImage
              src="/images/interiors-hero.jpg"
              fallback="/images/photos/interiors-bedroom.jpg"
              alt="Modern 2BHK Apartment Living Room"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[#1E1C1A] pt-4 sm:flex-row sm:items-baseline">
            <h2 className="font-interiors-serif text-2xl sm:text-3xl">01 · Modern Residence Living Room</h2>
            <p className="text-xs tracking-[0.14em] text-[#8B6F47] uppercase">1,150 sq.ft · Turnkey ₹8.5L – ₹11L</p>
          </div>
        </article>

        {/* 02 Tall Two-Column Pair (Bedroom + Dining) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <article>
            <div className="overflow-hidden border border-[#D9CFC2]">
              <SafeImage
                src="/images/photos/interiors-bedroom.jpg"
                fallback="/images/interiors-hero.jpg"
                alt="Minimalist Master Bedroom Suite"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="mt-4 border-t border-[#D9CFC2] pt-3">
              <h3 className="font-interiors-serif text-xl">02 · Master Bedroom Suite</h3>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#665E54] uppercase">Limewash plaster · Fluted teak · Sand linen</p>
            </div>
          </article>

          <article className="md:mt-16">
            <div className="overflow-hidden border border-[#D9CFC2]">
              <SafeImage
                src="/images/photos/interiors-dining.jpg"
                fallback="/images/interiors-hero.jpg"
                alt="Solid Wood Dining Room"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="mt-4 border-t border-[#D9CFC2] pt-3">
              <h3 className="font-interiors-serif text-xl">03 · Courtyard Dining Room</h3>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#665E54] uppercase">Solid teak table · Woven seating · Warm pendant</p>
            </div>
          </article>
        </div>

        {/* 04 Huge Kitchen Feature */}
        <article>
          <div className="overflow-hidden border border-[#D9CFC2]">
            <SafeImage
              src="/images/photos/interiors-kitchen.jpg"
              fallback="/images/interiors-hero.jpg"
              alt="Contemporary Modular Kitchen"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
          <div className="mt-5 flex flex-col justify-between gap-2 border-t border-[#1E1C1A] pt-4 sm:flex-row sm:items-baseline">
            <h2 className="font-interiors-serif text-2xl sm:text-3xl">04 · Contemporary Modular Kitchen</h2>
            <p className="text-xs tracking-[0.14em] text-[#8B6F47] uppercase">220 sq.ft · ₹3.2L – ₹4.5L</p>
          </div>
        </article>

        {/* 05 + 06 Two-Column Pair (Office + Wardrobe) */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <article>
            <div className="overflow-hidden border border-[#D9CFC2]">
              <SafeImage
                src="/images/photos/interiors-office.jpg"
                fallback="/images/interiors-hero.jpg"
                alt="Boutique Office Space Interior"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 border-t border-[#D9CFC2] pt-3">
              <h3 className="font-interiors-serif text-xl">05 · Boutique Office Suite</h3>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#665E54] uppercase">2,400 sq.ft · ₹18L – ₹24L</p>
            </div>
          </article>

          <article>
            <div className="overflow-hidden border border-[#D9CFC2]">
              <SafeImage
                src="/images/photos/interiors-wardrobe.jpg"
                fallback="/images/photos/interiors-bedroom.jpg"
                alt="Custom Bespoke Wooden Wardrobe"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="mt-4 border-t border-[#D9CFC2] pt-3">
              <h3 className="font-interiors-serif text-xl">06 · Bespoke Wardrobe System</h3>
              <p className="mt-1 text-xs tracking-[0.12em] text-[#665E54] uppercase">Floor-to-ceiling joinery · Recessed brass pulls</p>
            </div>
          </article>
        </div>
      </main>

      {/* ROOM-WISE ESTIMATE BREAKDOWN */}
      <section id="estimates" className="scroll-mt-12 border-t border-[#D9CFC2] bg-[#E8E0D5] py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#8B6F47] uppercase">Guide Tariff</p>
          <h2 className="font-interiors-serif mt-2 text-3xl sm:text-4xl">Room-wise Estimates</h2>
          <div className="mt-8 divide-y divide-[#CFC5B6] border-t border-b border-[#1E1C1A]">
            {ESTIMATES.map((e) => (
              <div key={e.room} className="flex flex-col justify-between gap-1 py-5 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-interiors-serif text-xl">{e.room}</h3>
                  <p className="text-xs text-[#665E54]">{e.detail}</p>
                </div>
                <span className="text-sm font-semibold text-[#8B6F47] tabular-nums">{e.fee}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAL SITE VISIT BOOKING */}
      <section id="visit" className="scroll-mt-12 border-t border-[#D9CFC2] py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8B6F47] uppercase">Private Consultation</p>
            <h2 className="font-interiors-serif mt-2 text-3xl">Book a free site visit</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#665E54]">
              Our architect visits your property with wood veneer and quartz swatches
              for a tailored, line-item quotation.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7" noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <input type="text" value={name} onChange={(e) => { setName(e.target.value); if (error) setError(''); }} placeholder="Full Name" aria-label="Full Name" className="w-full border-0 border-b border-[#B8AD9E] bg-transparent py-2.5 text-sm focus:border-[#1E1C1A] focus:outline-none" />
              <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }} placeholder="Phone Number" aria-label="Phone Number" className="w-full border-0 border-b border-[#B8AD9E] bg-transparent py-2.5 text-sm focus:border-[#1E1C1A] focus:outline-none" />
            </div>
            <select value={scope} onChange={(e) => setScope(e.target.value)} aria-label="Project Scope" className="w-full border-0 border-b border-[#B8AD9E] bg-transparent py-2.5 text-sm focus:border-[#1E1C1A] focus:outline-none">
              {ESTIMATES.map((e) => <option key={e.room} value={e.room}>{e.room} ({e.fee})</option>)}
            </select>
            {error && <p role="alert" className="text-xs text-[#991B1B]">{error}</p>}
            <button type="submit" className="cursor-pointer bg-[#1E1C1A] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#F2ECE4] uppercase hover:bg-[#36322E]">
              Request Site Visit on WhatsApp
            </button>
            {submittedUrl && (
              <p role="status" className="text-xs text-[#1E1C1A]">
                Ready: <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open WhatsApp →</a>
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-[#D9CFC2] px-4 py-6 text-center text-xs text-[#665E54]">
        D7 Interiors · Architecture &amp; Interiors Studio
      </footer>
    </div>
  );
}
