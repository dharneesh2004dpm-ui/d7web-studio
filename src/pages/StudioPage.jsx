import { useEffect, useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const GALLERY = [
  { id: 0, title: 'Royal Wedding Portrait', place: 'Heritage Suite', cat: 'Weddings', src: '/images/photos/studio-wedding.jpg', fallback: '/images/studio-hero.jpg', span: 'md:col-span-2 aspect-[16/10]', objPos: '50% 4%' },
  { id: 1, title: 'South Indian Bridal', place: 'Portrait Series', cat: 'Bridal', src: '/images/photos/studio-bridal.jpg', fallback: '/images/studio-hero.jpg', span: 'aspect-[3/4]', objPos: '50% 10%' },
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

export default function StudioPage() {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('Wedding Films & Stills');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % GALLERY.length);
      if (e.key === 'ArrowLeft') setLightboxIdx((i) => (i - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx]);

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

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A]">
      {/* ULTRA-MINIMAL THIN GALLERY HEADER */}
      <header className="border-b border-[#E5E5E5]">
        <div className="mx-auto flex h-12 max-w-[1440px] items-center justify-between px-4 sm:px-8">
          <span className="font-studio-serif text-sm tracking-[0.26em] whitespace-nowrap uppercase">
            D7 Studio
          </span>
          <nav className="flex items-center gap-6 text-[11px] tracking-[0.18em] text-[#666666] uppercase">
            <a href="#contact-sheet" className="hover:text-[#0A0A0A]">Work</a>
            <a href="#packages" className="hidden hover:text-[#0A0A0A] sm:inline">Packages</a>
            <a href="#availability" className="text-[#0A0A0A] underline underline-offset-4">Inquire</a>
          </nav>
        </div>
      </header>

      {/* QUIET EDITORIAL STATEMENT */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h1 className="font-studio-serif max-w-2xl text-4xl leading-[1.08] font-normal tracking-[-0.02em] sm:text-6xl">
            Quiet, archival photography.
          </h1>
          <p className="max-w-xs text-xs leading-[1.8] tracking-wide text-[#666666]">
            Weddings, portraits &amp; editorial commissions available worldwide.
            Click any frame to open the lightbox.
          </p>
        </div>
      </section>

      {/* EDGE-TO-EDGE ASYMMETRIC CONTACT-SHEET GALLERY */}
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
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 py-3 text-[11px] tracking-[0.14em] text-white uppercase opacity-95 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                <span>{item.title}</span>
                <span className="text-white/80">{item.place}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* LIGHTBOX PREVIEW MODAL */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A]/95 p-4 text-white"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={() => setLightboxIdx(null)}
        >
          <div className="flex w-full max-w-5xl items-center justify-between pb-3 text-xs tracking-[0.16em] uppercase" onClick={(e) => e.stopPropagation()}>
            <span>{activePhoto.cat} · {activePhoto.title} ({activePhoto.place})</span>
            <button type="button" onClick={() => setLightboxIdx(null)} className="cursor-pointer underline underline-offset-4">Close [Esc]</button>
          </div>
          <div className="relative flex max-h-[75vh] w-full max-w-5xl items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <SafeImage src={activePhoto.src} fallback={activePhoto.fallback} alt={activePhoto.title} className="max-h-[75vh] w-auto max-w-full object-contain" />
          </div>
          <div className="mt-4 flex items-center gap-8 text-xs tracking-[0.18em] uppercase" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLightboxIdx((lightboxIdx - 1 + GALLERY.length) % GALLERY.length)} className="cursor-pointer hover:underline">← Prev</button>
            <span className="text-white/60 tabular-nums">{lightboxIdx + 1} / {GALLERY.length}</span>
            <button type="button" onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY.length)} className="cursor-pointer hover:underline">Next →</button>
          </div>
        </div>
      )}

      {/* CLEAN EDITORIAL PACKAGES */}
      <section id="packages" className="scroll-mt-12 border-t border-[#E5E5E5] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-[11px] tracking-[0.22em] text-[#666666] uppercase">Commissions</p>
          <h2 className="font-studio-serif mt-2 text-3xl sm:text-4xl">Packages</h2>
          <div className="mt-8 divide-y divide-[#E5E5E5] border-t border-b border-[#0A0A0A]">
            {PACKAGES.map((pkg) => (
              <div key={pkg.name} className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-baseline">
                <div>
                  <h3 className="font-studio-serif text-xl">{pkg.name}</h3>
                  <p className="mt-1 text-xs text-[#666666]">{pkg.note}</p>
                </div>
                <span className="shrink-0 text-sm font-medium tabular-nums">{pkg.fee}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAL CHECK DATE AVAILABILITY */}
      <section id="availability" className="scroll-mt-12 border-t border-[#E5E5E5] bg-[#0A0A0A] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] tracking-[0.22em] text-white/60 uppercase">Bookings</p>
            <h2 className="font-studio-serif mt-2 text-3xl">Check Date Availability</h2>
            <p className="mt-3 text-xs leading-relaxed text-white/70">Available for weddings &amp; commissions · Replies within 2 hours on WhatsApp.</p>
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
            {error && <p role="alert" className="text-xs text-rose-300">{error}</p>}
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
    </div>
  );
}
