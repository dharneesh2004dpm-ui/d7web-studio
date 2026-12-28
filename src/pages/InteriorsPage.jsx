import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const InteriorsRoomScene = lazy(() => import('../components/three/InteriorsRoomScene'));

const SWATCHES = [
  {
    name: 'Quarter-Cut Teak',
    code: 'MAT-01',
    color: '#9B7752',
    accent: 'linear-gradient(135deg, #AD8860 0%, #83603E 100%)',
    note: 'Matte oiled finish for wardrobes, fluted walls & dining joinery.',
  },
  {
    name: 'Honed Travertine',
    code: 'MAT-02',
    color: '#DFD5C6',
    accent: 'linear-gradient(135deg, #ECE4D6 0%, #CFC3B0 100%)',
    note: 'Warm unfilled natural stone for coffee tables & vanity counters.',
  },
  {
    name: 'Limewash Plaster',
    code: 'MAT-03',
    color: '#EFE8DC',
    accent: 'linear-gradient(135deg, #F6F1E8 0%, #E1D7C7 100%)',
    note: 'Breathable hand-trowelled mineral walls that soften daylight.',
  },
  {
    name: 'Brushed Brass',
    code: 'MAT-04',
    color: '#A98A55',
    accent: 'linear-gradient(135deg, #C7AA72 0%, #8B6F47 100%)',
    note: 'Unlacquered recessed pulls, reading lamps & subtle edge inlays.',
  },
];

const ESTIMATES = [
  { room: 'Modular Kitchen', detail: 'Marine ply, quartz counter, soft-close hardware', fee: 'From ₹2.5L' },
  { room: 'Master Wardrobe', detail: 'Floor-to-ceiling teak laminate & loft storage', fee: 'From ₹1.1L' },
  { room: 'Living & Dining', detail: 'TV panelling, solid wood dining accents, lighting', fee: 'From ₹1.4L' },
  { room: 'Turnkey 2BHK Home', detail: 'Complete fit-out, ceiling & wall finishes', fee: 'From ₹8.5L' },
  { room: 'Commercial Office', detail: 'Acoustic workstations, partitions & reception', fee: 'From ₹18L' },
];

const DEMO_QUOTES = [
  { name: 'Siddharth & Kavya', scope: '2BHK Residence', quote: 'Every brass pull, shadow line, and veneer joint came together calmly with zero flashy clutter.' },
  { name: 'Rohan Nair', scope: 'Modular Kitchen', quote: 'They brought physical stone and teak samples to our apartment twice before we signed off.' },
  { name: 'Nandini Studio', scope: 'Boutique Office', quote: 'Delivered on schedule with a clear line-item BOQ and zero mid-project surprise charges.' },
];

const FAQS = [
  { q: 'How long does a full 2BHK turnkey interior take?', a: 'Typically 8 to 10 weeks from final material sign-off to deep-cleaned handover.' },
  { q: 'Do you charge for the initial site visit?', a: 'No. Our first walkthrough includes rough measurements, layout discussion, and a material swatch box.' },
  { q: 'What warranty is included on carpentry & hardware?', a: '10-year warranty on BWP marine-plywood carcass work and manufacturer warranty on soft-close hinges.' },
  { q: 'Can we start with just a kitchen or wardrobe?', a: 'Yes, single-room renovations are welcomed alongside full turnkey residences.' },
];

export default function InteriorsPage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);

  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSwatch, setActiveSwatch] = useState(SWATCHES[0]);
  const [openFaq, setOpenFaq] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [scope, setScope] = useState('Turnkey 2BHK Home');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
        onUpdate: (self) => setScrollProgress(self.progress),
      });

      if (!webglState.reducedMotion) {
        gsap.utils.toArray('.interiors-fade').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power2.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            }
          );
        });
      }
    }, pageRef);
    return () => ctx.revert();
  }, [webglState.reducedMotion]);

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
    <div ref={pageRef} className="font-interiors-sans min-h-screen bg-[#F2ECE4] text-[#1E1C1A]">
      {/* FULL-VIEWPORT 3D MINIATURE LIVING ROOM HERO + TRANSPARENT OVERLAY NAV */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="relative h-[90vh] min-h-[580px] w-full overflow-hidden bg-[#1B1815]"
      >
        {/* 3D Miniature Living Room — camera glides in on scroll */}
        <div className="absolute inset-0 z-0">
          {webglState.canRender ? (
            <WebGLBoundary
              fallback={
                <SafeImage
                  src="/images/interiors-hero.jpg"
                  fallback="/images/photos/interiors-bedroom.jpg"
                  alt="Luxury travertine and teak living room by D7 Interiors"
                  className="h-full w-full object-cover"
                />
              }
            >
              <Suspense
                fallback={
                  <SafeImage
                    src="/images/interiors-hero.jpg"
                    fallback="/images/photos/interiors-bedroom.jpg"
                    alt="D7 Interiors living room"
                    className="h-full w-full object-cover opacity-80"
                  />
                }
              >
                <InteriorsRoomScene scrollProgress={scrollProgress} active={heroVisible} />
              </Suspense>
            </WebGLBoundary>
          ) : (
            <SafeImage
              src="/images/interiors-hero.jpg"
              fallback="/images/photos/interiors-bedroom.jpg"
              alt="Luxury travertine and teak wood living room by D7 Interiors"
              loading="eager"
              className="h-full w-full object-cover"
            />
          )}
        </div>

        {/* Soft architectural gradient for crisp transparent nav & caption contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#161310]/74 via-[#161310]/20 to-[#161310]/92"
        />

        {/* Transparent Overlay Navigation */}
        <header className="relative z-20 mx-auto flex h-20 max-w-7xl items-center justify-between px-4 text-[#F2ECE4] sm:px-6 lg:px-8">
          <span className="font-interiors-serif text-xl tracking-[0.04em] whitespace-nowrap sm:text-2xl">
            D7 Interiors
          </span>
          <nav className="flex items-center gap-5 text-[11px] tracking-[0.18em] uppercase sm:gap-8">
            <a href="#materials" className="hidden transition-colors hover:text-[#D9C7A9] sm:inline">Materials</a>
            <a href="#monograph" className="transition-colors hover:text-[#D9C7A9]">Projects</a>
            <a href="#estimates" className="hidden transition-colors hover:text-[#D9C7A9] md:inline">Estimates</a>
            <a href="#visit" className="border-b border-[#D9C7A9] pb-0.5 text-[#F2ECE4]">Site Visit</a>
          </nav>
        </header>

        {/* Bottom-left quiet editorial title + scroll glide cue */}
        <div className="pointer-events-none absolute right-6 bottom-10 left-6 z-20 mx-auto flex max-w-7xl flex-col justify-between gap-4 sm:bottom-14 sm:flex-row sm:items-end">
          <div className="pointer-events-auto max-w-2xl text-[#F2ECE4]">
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#E6D8C2] uppercase">
              Architecture &amp; Interiors Studio
            </p>
            <h1 className="font-interiors-serif mt-3 text-4xl leading-[1.08] font-normal sm:text-6xl">
              Calm spaces shaped by light &amp; <span className="italic">honest materials.</span>
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <a
                href="#monograph"
                className="border-b border-[#F2ECE4]/80 pb-1 text-xs tracking-[0.2em] uppercase transition-colors hover:border-[#D9C7A9] hover:text-[#D9C7A9]"
              >
                Explore 6 Rooms ↓
              </a>
              <a
                href="#visit"
                className="text-xs tracking-[0.18em] text-[#E6D8C2] uppercase transition-colors hover:text-white"
              >
                Book Site Visit →
              </a>
            </div>
          </div>

          <p className="hidden text-[10px] tracking-[0.2em] text-[#E6D8C2]/85 uppercase sm:block">
            Scroll glides inside room
          </p>
        </div>
      </section>

      {/* MATERIAL SWATCHES + FLOOR-PLAN LINE DRAWING */}
      <section id="materials" className="interiors-plan-bg scroll-mt-8 border-b border-[#D6CBBC] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Interactive Material Swatches */}
          <div className="interiors-fade lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#8B6F47] uppercase">
              Material Library
            </p>
            <h2 className="font-interiors-serif mt-2 text-3xl sm:text-4xl">
              Tactile finishes built to age gracefully
            </h2>

            <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {SWATCHES.map((sw) => {
                const isSelected = activeSwatch.code === sw.code;
                return (
                  <button
                    key={sw.code}
                    type="button"
                    onClick={() => setActiveSwatch(sw)}
                    className={`cursor-pointer border p-2 text-left transition-colors ${
                      isSelected ? 'border-[#1E1C1A] bg-[#F8F4EE]' : 'border-[#CFC4B4] bg-[#F2ECE4]/70 hover:border-[#8B6F47]'
                    }`}
                  >
                    <div
                      className="aspect-square w-full border border-black/10"
                      style={{ background: sw.accent }}
                    />
                    <p className="mt-2 font-mono text-[9px] tracking-[0.14em] text-[#8B6F47]">
                      {sw.code}
                    </p>
                    <p className="font-interiors-serif text-xs leading-snug text-[#1E1C1A]">
                      {sw.name}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 border-l-2 border-[#8B6F47] pl-4">
              <p className="font-interiors-serif text-lg text-[#1E1C1A]">{activeSwatch.name}</p>
              <p className="mt-1 text-sm text-[#5C544B]">{activeSwatch.note}</p>
            </div>
          </div>

          {/* Minimalist Architectural Floor-Plan Line Drawing (SVG) */}
          <div className="interiors-fade lg:col-span-6">
            <div className="border border-[#BFB3A2] bg-[#F6F1E9] p-5 sm:p-7">
              <div className="mb-3 flex items-baseline justify-between border-b border-[#D6CBBC] pb-2 font-mono text-[10px] tracking-[0.16em] text-[#6E655A] uppercase">
                <span>Typical 2BHK Spatial Plan</span>
                <span>Scale 1:100</span>
              </div>
              <svg viewBox="0 0 420 230" className="h-auto w-full" role="img" aria-label="Minimal architectural floor plan line drawing">
                <g fill="none" stroke="#1E1C1A" strokeWidth="1.6">
                  <rect x="20" y="20" width="380" height="190" />
                  <line x1="170" y1="20" x2="170" y2="128" />
                  <line x1="170" y1="158" x2="170" y2="210" />
                  <line x1="20" y1="120" x2="128" y2="120" />
                  <line x1="280" y1="20" x2="280" y2="110" />
                  <line x1="280" y1="140" x2="280" y2="210" />
                  <line x1="280" y1="110" x2="400" y2="110" />
                  {/* Door arcs */}
                  <path d="M170,128 A30,30 0 0,1 200,158" stroke="#8B6F47" strokeWidth="1" strokeDasharray="3 3" />
                  <path d="M280,110 A30,30 0 0,0 250,140" stroke="#8B6F47" strokeWidth="1" strokeDasharray="3 3" />
                  {/* Furniture outlines */}
                  <rect x="195" y="42" width="66" height="24" stroke="#8B6F47" strokeWidth="1" />
                  <rect x="208" y="80" width="40" height="20" stroke="#8B6F47" strokeWidth="1" />
                  <rect x="44" y="38" width="56" height="58" stroke="#8B6F47" strokeWidth="1" />
                  <rect x="306" y="38" width="70" height="20" stroke="#8B6F47" strokeWidth="1" />
                </g>
                <g fill="#5C544B" fontFamily="monospace" fontSize="9" letterSpacing="1.2">
                  <text x="58" y="72">MASTER BED</text>
                  <text x="48" y="168">WARDROBE BAY</text>
                  <text x="198" y="156">LIVING</text>
                  <text x="200" y="170">&amp; DINING</text>
                  <text x="310" y="78">KITCHEN</text>
                  <text x="308" y="166">STUDY / OFFICE</text>
                </g>
              </svg>
              <p className="mt-3 text-[11px] text-[#6E655A]">
                Dimensioned layout drawings, lighting elevations, and joinery sections included in every project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ZIG-ZAG GIANT PROJECT SHOWCASES (6 distinct real interior rooms) */}
      <main id="monograph" className="scroll-mt-10 mx-auto max-w-7xl space-y-20 px-4 py-20 sm:space-y-24 sm:px-6 sm:py-24 lg:px-8">
        {/* 01 Huge Full-Width Feature */}
        <article className="interiors-fade">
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

        {/* 02 & 03 Tall Two-Column Pair */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <article className="interiors-fade">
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

          <article className="interiors-fade md:mt-16">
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
        <article className="interiors-fade">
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

        {/* 05 & 06 Two-Column Pair */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <article className="interiors-fade">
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

          <article className="interiors-fade md:mt-12">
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

      {/* CLIENT NOTES (Demo Content labeled) */}
      <section className="border-t border-[#D9CFC2] bg-[#F7F3ED] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-interiors-serif text-3xl">Client Notes</h2>
            <span className="border border-[#B8A994] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#665E54] uppercase">
              Sample Reviews · Demo Content
            </span>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {DEMO_QUOTES.map((q) => (
              <blockquote key={q.name} className="border-t border-[#1E1C1A] pt-5">
                <p className="font-interiors-serif text-lg leading-relaxed text-[#2C2824] italic">
                  “{q.quote}”
                </p>
                <footer className="mt-4 text-xs tracking-[0.12em] text-[#8B6F47] uppercase">
                  {q.name} · {q.scope}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* ROOM-WISE ESTIMATE BREAKDOWN */}
      <section id="estimates" className="scroll-mt-10 border-t border-[#D9CFC2] bg-[#E8E0D5] py-16 sm:py-20">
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

      {/* FAQ + MINIMAL SITE VISIT BOOKING */}
      <section id="visit" className="scroll-mt-10 border-t border-[#D9CFC2] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8B6F47] uppercase">Process FAQ</p>
            <h2 className="font-interiors-serif mt-2 text-3xl">Questions before we begin</h2>
            <div className="mt-6 divide-y divide-[#D6CBBC] border-t border-b border-[#1E1C1A]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="font-interiors-serif text-base text-[#1E1C1A]">{item.q}</span>
                      <ChevronDown className={`h-4 w-4 shrink-0 text-[#8B6F47] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <p className="pb-4 text-sm leading-relaxed text-[#5C544B]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8B6F47] uppercase">Private Consultation</p>
            <h2 className="font-interiors-serif mt-2 text-3xl">Book a free site visit</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#665E54]">
              Our architect visits your property with wood veneer and quartz swatches
              for a tailored, line-item quotation.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <input type="text" value={name} onChange={(e) => { setName(e.target.value); if (error) setError(''); }} placeholder="Full Name" aria-label="Full Name" className="w-full border-0 border-b border-[#B8AD9E] bg-transparent py-2.5 text-sm focus:border-[#1E1C1A] focus:outline-none" />
                <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }} placeholder="Phone Number" aria-label="Phone Number" className="w-full border-0 border-b border-[#B8AD9E] bg-transparent py-2.5 text-sm focus:border-[#1E1C1A] focus:outline-none" />
              </div>
              <select value={scope} onChange={(e) => setScope(e.target.value)} aria-label="Project Scope" className="w-full border-0 border-b border-[#B8AD9E] bg-transparent py-2.5 text-sm focus:border-[#1E1C1A] focus:outline-none">
                {ESTIMATES.map((e) => <option key={e.room} value={e.room}>{e.room} ({e.fee})</option>)}
              </select>
              {error && <p role="alert" className="text-xs text-[#991B1B]">{error}</p>}
              <button type="submit" className="cursor-pointer bg-[#1E1C1A] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#F2ECE4] uppercase transition-colors hover:bg-[#36322E]">
                Request Site Visit on WhatsApp
              </button>
              {submittedUrl && (
                <p role="status" className="text-xs text-[#1E1C1A]">
                  Ready: <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open WhatsApp →</a>
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#1E1C1A] bg-[#EAE2D6] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-interiors-serif text-2xl">D7 Interiors</p>
            <p className="mt-1 text-xs text-[#665E54]">Architecture &amp; Interiors Studio · By Appointment</p>
          </div>
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <a
              href={buildWhatsAppUrl('Hello D7 Interiors, I would like to discuss an interior project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#1E1C1A] underline underline-offset-4 hover:text-[#8B6F47]"
            >
              WhatsApp · +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}
            </a>
            <p className="text-[11px] text-[#665E54]">Demo showcase — sample estimates &amp; client notes</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
