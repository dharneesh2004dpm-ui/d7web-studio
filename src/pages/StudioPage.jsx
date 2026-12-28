import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const StudioLensScene = lazy(() => import('../components/three/StudioLensScene'));

const GALLERY = [
  { id: 0, title: 'Royal Wedding Portrait', place: 'Heritage Suite', cat: 'Weddings', src: '/images/photos/studio-wedding.jpg', fallback: '/images/studio-hero.jpg', span: 'md:col-span-2 aspect-[16/10]', objPos: '50% 4%' },
  { id: 1, title: 'Traditional Bridal', place: 'Portrait Series', cat: 'Bridal', src: '/images/photos/studio-bridal.jpg', fallback: '/images/studio-hero.jpg', span: 'aspect-[3/4]', objPos: '50% 10%' },
  { id: 2, title: 'Monochrome Portrait', place: 'Daylight Studio', cat: 'Portraits', src: '/images/photos/studio-portrait.jpg', fallback: '/images/studio-hero.jpg', span: 'aspect-[3/4]', objPos: '50% 15%' },
  { id: 3, title: 'Floral Mandap Stage', place: 'Event Archive', cat: 'Events', src: '/images/photos/studio-event.jpg', fallback: '/images/studio-hero.jpg', span: 'md:col-span-2 aspect-[16/10]', objPos: '50% 50%' },
  { id: 4, title: 'Product Editorial', place: 'Tabletop', cat: 'Commercial', src: '/images/store-hero.jpg', fallback: '/images/studio-hero.jpg', span: 'aspect-[4/3]', objPos: '50% 50%' },
  { id: 5, title: 'Festive Family Portrait', place: 'At Home', cat: 'Family', src: '/images/photos/studio-family.jpg', fallback: '/images/studio-hero.jpg', span: 'md:col-span-2 aspect-[4/3]', objPos: '50% 48%' },
];

const PACKAGES = [
  { name: 'Studio & Portrait', fee: '₹500 – ₹4,500', note: 'Passport, family & editorial portrait sessions in our daylight studio.' },
  { name: 'Event Coverage', fee: 'From ₹15,000', note: 'Single-day candid & traditional coverage, delivered in 7 days.' },
  { name: 'Wedding Films & Stills', fee: 'From ₹45,000', note: 'Two-day dual photographer team, curated gallery & linen album.' },
];

const DEMO_NOTES = [
  { author: 'Aarthi & Pranav', scope: 'Wedding Series', note: 'Every frame feels unposed, timeless, and calm — nothing over-filtered.' },
  { author: 'Studio Loom', scope: 'Commercial Editorial', note: 'Clean tabletop lighting delivered fast and ready for print catalogues.' },
];

const FAQS = [
  { q: 'How soon do we receive final edited photographs?', a: 'Portrait sessions are delivered in 3 days, events in 7 days, and full wedding archives within 21 days.' },
  { q: 'Do you travel for destination weddings?', a: 'Yes. We accept wedding and editorial commissions worldwide.' },
  { q: 'Are raw images or printed linen albums included?', a: 'High-resolution web & print JPEGs are included in all packages; archival linen albums are included in Wedding tiers.' },
];

export default function StudioPage() {
  const heroRef = useRef(null);
  const touchStartX = useRef(null);

  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding Films & Stills');
  const [date, setDate] = useState('');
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
    const st = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.5,
      onUpdate: (self) => setScrollProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  // Keyboard navigation for lightbox (ArrowLeft, ArrowRight, Esc)
  useEffect(() => {
    if (lightboxIdx === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % GALLERY.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

  // Swipe handlers for touch lightbox
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) setLightboxIdx((i) => (i + 1) % GALLERY.length);
    else setLightboxIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Enter a valid 10-digit phone.');
    if (!date) return setError('Select a preferred date.');
    setError('');
    const url = buildWhatsAppUrl(
      `Hello D7 Studio, checking date availability.\nName: ${name.trim()}\nPhone: ${phone.trim()}\nShoot: ${eventType}\nDate: ${date}`
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const activePhoto = lightboxIdx !== null ? GALLERY[lightboxIdx] : null;
  const fStop = ['f/11', 'f/8', 'f/5.6', 'f/4', 'f/2.8', 'f/2', 'f/1.4'][
    Math.min(6, Math.round(scrollProgress * 6))
  ];

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* ULTRA-MINIMAL THIN MONOCHROME GALLERY HEADER */}
      <header className="border-b border-[#E5E5E5] bg-[#FFFFFF]">
        <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <span className="font-studio-serif text-sm tracking-[0.26em] whitespace-nowrap uppercase">
            D7 Studio
          </span>
          <nav className="flex items-center gap-6 text-[11px] tracking-[0.18em] text-[#666666] uppercase">
            <a href="#contact-sheet" className="hover:text-[#0A0A0A]">Archive</a>
            <a href="#packages" className="hidden hover:text-[#0A0A0A] sm:inline">Packages</a>
            <a href="#availability" className="text-[#0A0A0A] underline underline-offset-4">Inquire</a>
          </nav>
        </div>
      </header>

      {/* CENTERED MUSEUM DARKROOM HERO — 3D Camera Lens (NOT text-left/3D-right!) */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="relative flex min-h-[78vh] flex-col items-center justify-between overflow-hidden bg-[#0A0A0A] px-4 py-8 text-white sm:px-8 sm:py-10"
      >
        {/* Subtle vertical 35mm film-frame edge sprocket markers */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 bottom-0 left-3 hidden flex-col justify-around py-6 lg:flex">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="h-4 w-2.5 border border-white/30" />
          ))}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute top-0 right-3 bottom-0 hidden flex-col justify-around py-6 lg:flex">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="h-4 w-2.5 border border-white/30" />
          ))}
        </div>

        {/* Top hairline film-frame metadata */}
        <div className="flex w-full max-w-5xl items-center justify-between border-b border-white/15 pb-3 font-mono text-[10px] tracking-[0.2em] text-white/60 uppercase">
          <span>35MM · FRAME 01</span>
          <span className="tabular-nums">APERTURE {fStop}</span>
        </div>

        {/* Centered 3D Camera Lens whose iris opens on scroll to reveal a real color photo */}
        <div className="relative my-4 h-[290px] w-full max-w-xl sm:h-[360px] lg:h-[400px]">
          {webglState.canRender ? (
            <WebGLBoundary
              fallback={
                <SafeImage
                  src="/images/studio-hero.jpg"
                  fallback="/images/photos/studio-bridal.jpg"
                  alt="D7 Studio camera & prints"
                  className="h-full w-full object-cover"
                />
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs tracking-[0.2em] text-white/60 uppercase">
                    Focusing optics…
                  </div>
                }
              >
                <StudioLensScene scrollProgress={scrollProgress} active={heroVisible} />
              </Suspense>
            </WebGLBoundary>
          ) : (
            <SafeImage
              src="/images/studio-hero.jpg"
              fallback="/images/photos/studio-bridal.jpg"
              alt="Minimalist photography studio"
              loading="eager"
              className="h-full w-full border border-white/20 object-cover"
            />
          )}
        </div>

        {/* Bottom centered museum plaque caption */}
        <div className="w-full max-w-2xl border-t border-white/15 pt-5 text-center">
          <h1 className="font-studio-serif text-3xl leading-[1.1] font-normal tracking-[-0.01em] text-white sm:text-5xl">
            Quiet, archival photography.
          </h1>
          <p className="mx-auto mt-2 max-w-md font-mono text-[10px] tracking-[0.2em] text-white/65 uppercase">
            Scroll to open iris · Click any archive frame below
          </p>
        </div>
      </section>

      {/* QUIET CONTACT-SHEET INTRO */}
      <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0A0A0A] pb-6 md:flex-row md:items-end">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#555555] uppercase">
            Selected Contact Sheet · 01 — 06
          </p>
          <p className="max-w-sm text-xs leading-relaxed text-[#555555]">
            Strict monochrome gallery frame — photographs carry the only color.
          </p>
        </div>
      </section>

      {/* EDGE-TO-EDGE ASYMMETRIC 6-PHOTO GALLERY */}
      <section id="contact-sheet" className="scroll-mt-12 mx-auto max-w-[1440px] px-2 pb-16 sm:px-4 sm:pb-24">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 sm:gap-3">
          {GALLERY.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`group relative cursor-pointer overflow-hidden border border-[#E5E5E5] bg-[#F5F5F5] text-left ${item.span}`}
            >
              <SafeImage
                src={item.src}
                fallback={item.fallback}
                alt={item.title}
                style={{ objectPosition: item.objPos }}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-4 py-3 text-[11px] tracking-[0.14em] text-white uppercase opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <span>{item.title}</span>
                <span className="font-mono text-white/80">0{idx + 1}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* LIGHTBOX MODAL (Arrow keys, Esc, Touch Swipe) */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A]/96 p-4 text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={() => setLightboxIdx(null)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-3 font-mono text-[11px] tracking-[0.16em] uppercase" onClick={(e) => e.stopPropagation()}>
            <span>{activePhoto.cat} · {activePhoto.title}</span>
            <button type="button" onClick={() => setLightboxIdx(null)} className="cursor-pointer underline underline-offset-4">
              Close [Esc]
            </button>
          </div>
          <div className="relative flex max-h-[75vh] w-full max-w-5xl items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <SafeImage src={activePhoto.src} fallback={activePhoto.fallback} alt={activePhoto.title} className="max-h-[75vh] w-auto max-w-full object-contain" />
          </div>
          <div className="mt-4 flex items-center gap-8 font-mono text-xs tracking-[0.18em] uppercase" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLightboxIdx((lightboxIdx - 1 + GALLERY.length) % GALLERY.length)} className="cursor-pointer hover:underline">
              ← Prev
            </button>
            <span className="text-white/60 tabular-nums">
              {lightboxIdx + 1} / {GALLERY.length}
            </span>
            <button type="button" onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY.length)} className="cursor-pointer hover:underline">
              Next →
            </button>
          </div>
        </div>
      )}

      {/* MONOCHROME PACKAGES TABLE */}
      <section id="packages" className="scroll-mt-12 border-t border-[#E5E5E5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#666666] uppercase">Commissions</p>
          <h2 className="font-studio-serif mt-2 text-3xl sm:text-4xl">Packages</h2>
          <div className="mt-8 divide-y divide-[#E5E5E5] border-t border-b border-[#0A0A0A]">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-studio-serif text-xl">{pkg.name}</h3>
                  <p className="mt-1 text-xs text-[#666666]">{pkg.note}</p>
                </div>
                <span className="shrink-0 font-mono text-sm font-medium tabular-nums">{pkg.fee}</span>
              </div>
            ))}
          </div>

          {/* Client Notes (labeled Demo Content) */}
          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#E5E5E5] pt-8 sm:grid-cols-2">
            {DEMO_NOTES.map((item) => (
              <blockquote key={item.author}>
                <p className="font-studio-serif text-base leading-relaxed text-[#1A1A1A] italic">
                  “{item.note}”
                </p>
                <footer className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#666666] uppercase">
                  {item.author} · {item.scope} · Demo
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* MONOCHROME FAQ */}
      <section className="border-t border-[#E5E5E5] py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="font-mono text-[11px] tracking-[0.22em] text-[#666666] uppercase">FAQ</p>
          <div className="mt-4 divide-y divide-[#E5E5E5] border-t border-b border-[#0A0A0A]">
            {FAQS.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={f.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-studio-serif text-base">{f.q}</span>
                    <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && <p className="pb-4 text-xs leading-relaxed text-[#555555]">{f.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MINIMAL CHECK DATE AVAILABILITY */}
      <section id="availability" className="scroll-mt-12 bg-[#0A0A0A] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] tracking-[0.22em] text-white/60 uppercase">Bookings</p>
            <h2 className="font-studio-serif mt-2 text-3xl">Check Date Availability</h2>
            <p className="mt-3 text-xs leading-relaxed text-white/70">
              Available for weddings &amp; commissions · Replies within 2 hours on WhatsApp.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 lg:col-span-7" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input type="text" value={name} onChange={(e) => { setName(e.target.value); if (error) setError(''); }} placeholder="Full Name" aria-label="Full Name" className="w-full border-0 border-b border-white/30 bg-transparent py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none" />
              <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }} placeholder="Phone Number" aria-label="Phone Number" className="w-full border-0 border-b border-white/30 bg-transparent py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none" />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <select value={eventType} onChange={(e) => setEventType(e.target.value)} aria-label="Event Type" className="w-full border-0 border-b border-white/30 bg-[#0A0A0A] py-2.5 text-sm text-white focus:border-white focus:outline-none">
                {PACKAGES.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
              </select>
              <input type="date" value={date} onChange={(e) => { setDate(e.target.value); if (error) setError(''); }} aria-label="Preferred Date" className="w-full border-0 border-b border-white/30 bg-transparent py-2.5 text-sm text-white focus:border-white focus:outline-none" />
            </div>
            {error && <p role="alert" className="text-xs text-white/90 underline">{error}</p>}
            <button type="submit" className="cursor-pointer bg-white px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#0A0A0A] uppercase hover:bg-[#E5E5E5]">
              Check Date on WhatsApp
            </button>
            {submittedUrl && (
              <p role="status" className="text-xs text-white/80">
                Ready: <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="underline">Open WhatsApp →</a>
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-white/15 bg-[#0A0A0A] px-4 py-6 text-center font-mono text-[10px] tracking-[0.16em] text-white/60 uppercase">
        D7 Studio · Archival Photography · +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)} · Demo Showcase
      </footer>
    </div>
  );
}
