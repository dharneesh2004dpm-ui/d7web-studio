import { useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const SHOWCASE_SERVICES = [
  {
    name: 'Bike Periodic Service',
    price: 'From ₹799',
    desc: 'Engine oil, chain lube, brake adjustment, air filter clean, and pressure wash.',
    src: '/images/photos/auto-bike.jpg',
    fallback: '/images/auto-hero.jpg',
  },
  {
    name: 'Car Periodic Maintenance',
    price: 'From ₹2,999',
    desc: 'Synthetic oil & filters, coolant flush check, brake pad inspection, and vacuum.',
    src: '/images/photos/auto-car-maint.jpg',
    fallback: '/images/auto-hero.jpg',
  },
  {
    name: 'Interior & Exterior Detailing',
    price: 'From ₹699',
    desc: 'pH-neutral snow foam wash, underbody rinse, alloy polish, and matte cabin care.',
    src: '/images/photos/auto-detailing.jpg',
    fallback: '/images/auto-hero.jpg',
  },
  {
    name: 'AC & Cabin Diagnostics',
    price: '₹999',
    desc: 'Pressure testing, cooling coil check, cabin filter clean, and transparent gas quote.',
    src: '/images/photos/auto-ac.jpg',
    fallback: '/images/auto-hero.jpg',
  },
];

const CHECKLIST = [
  { step: '01', title: 'Inspect', note: '18-point visual & diagnostic check on arrival.' },
  { step: '02', title: 'Written Quote', note: 'Exact parts & labour shared on WhatsApp before work.' },
  { step: '03', title: 'Service', note: 'OEM-spec fluids & parts fitted by experienced techs.' },
  { step: '04', title: 'Handover', note: 'Road test, wash, and returned old parts on request.' },
];

export default function AutoPage() {
  const [vehicleType, setVehicleType] = useState('Car');
  const [modelName, setModelName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState('Tomorrow Morning');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!modelName.trim()) return setError('Please enter vehicle model.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter valid 10-digit phone.');
    setError('');
    const url = buildWhatsAppUrl(
      `Hello D7 Auto, I would like to book a service slot.\nVehicle: ${vehicleType}\nModel: ${modelName.trim()}\nPhone: ${phone.trim()}\nPreferred Day: ${preferredDay}`
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#F2F3F5] text-[#1B2026]">
      {/* CRISP INDUSTRIAL DARK-BAR HEADER */}
      <header className="bg-[#1B2026] text-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2.5 w-2.5 bg-[#A63429]" />
            <span className="font-auto-display text-lg font-bold tracking-tight whitespace-nowrap uppercase">
              D7 Auto
            </span>
          </div>
          <nav className="flex items-center gap-5 text-xs font-medium tracking-[0.12em] uppercase">
            <a href="#services" className="hidden text-[#CBD5E1] hover:text-white sm:inline">Services</a>
            <a href="#process" className="hidden text-[#CBD5E1] hover:text-white sm:inline">Checklist</a>
            <a href="#slot-form" className="rounded-[2px] bg-[#A63429] px-3.5 py-1.5 text-white hover:bg-[#8A2920]">
              Book Slot
            </a>
          </nav>
        </div>
      </header>

      {/* WIDE HORIZONTAL WORKSHOP HERO + OVERLAID QUICK CTA CARD */}
      <section className="relative flex min-h-[60vh] items-center overflow-hidden bg-[#1B2026] py-14 sm:min-h-[66vh]">
        <SafeImage
          src="/images/auto-hero.jpg"
          fallback="/images/photos/auto-car-maint.jpg"
          alt="D7 Auto clean multi-brand workshop bay"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#1B2026]/90 via-[#1B2026]/60 to-[#1B2026]/25" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="text-white lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#E6A49E] uppercase">
              Multi-Brand Car &amp; Bike Service Center
            </p>
            <h1 className="font-auto-display mt-3 text-4xl leading-[1.04] font-bold tracking-tight sm:text-6xl">
              Honest Service.
              <br />
              Clear Estimates.
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#D8DEE6] sm:text-base">
              Japanese, European &amp; Indian cars and motorcycles serviced with
              written WhatsApp approval before every repair.
            </p>
          </div>

          {/* Overlaid Quick CTA Card */}
          <div className="border-t-4 border-[#A63429] bg-white p-6 lg:col-span-4 lg:col-start-9">
            <h2 className="font-auto-display text-xl font-bold text-[#1B2026]">Book Service Slot</h2>
            <p className="mt-1 text-xs text-[#52606D]">Doorstep pickup &amp; drop available on request.</p>
            <div className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4 text-xs text-[#334155]">
              <p><strong>Hours:</strong> Mon – Sat, 8:30 AM – 7:30 PM</p>
              <p><strong>Location:</strong> Main Road · Open Daily</p>
            </div>
            <a
              href="#slot-form"
              className="mt-5 block w-full bg-[#1B2026] py-3 text-center text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#A63429]"
            >
              Reserve Pickup →
            </a>
          </div>
        </div>
      </section>

      {/* PHOTO-BACKED 2x2 SERVICE SHOWCASE */}
      <section id="services" className="scroll-mt-12 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A63429] uppercase">Workshop Services</p>
          <h2 className="font-auto-display mt-1 text-3xl font-bold text-[#1B2026] sm:text-4xl">
            Service &amp; Detailing Tariff
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SHOWCASE_SERVICES.map((s) => (
            <article key={s.name} className="group grid grid-cols-1 overflow-hidden border border-[#D4D8DD] bg-white sm:grid-cols-12">
              <div className="aspect-[16/10] overflow-hidden bg-[#E5E7EB] sm:col-span-5 sm:aspect-auto">
                <SafeImage
                  src={s.src}
                  fallback={s.fallback}
                  alt={s.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-between p-5 sm:col-span-7">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-auto-display text-lg font-bold text-[#1B2026]">{s.name}</h3>
                    <span className="shrink-0 text-sm font-bold text-[#A63429] tabular-nums">{s.price}</span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#52606D]">{s.desc}</p>
                </div>
                <a href="#slot-form" className="mt-4 text-xs font-semibold tracking-wider text-[#1B2026] uppercase underline underline-offset-4 hover:text-[#A63429]">
                  Book Slot →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TRANSPARENT STEP-BY-STEP CHECKLIST */}
      <section id="process" className="scroll-mt-12 border-y border-[#D4D8DD] bg-[#1B2026] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CHECKLIST.map((item) => (
              <div key={item.step} className="border-t-2 border-[#A63429] pt-4">
                <span className="text-xs font-semibold tracking-[0.16em] text-[#E6A49E] tabular-nums">{item.step}</span>
                <h3 className="font-auto-display mt-2 text-xl font-bold">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#CBD5E1]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PICKUP / SLOT BOOKING FORM */}
      <section id="slot-form" className="scroll-mt-12 mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="border border-[#D4D8DD] bg-white p-6 sm:p-9">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#A63429] uppercase">WhatsApp Booking</p>
          <h2 className="font-auto-display mt-1 text-2xl font-bold text-[#1B2026] sm:text-3xl">Schedule Pickup or Drop-off</h2>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="flex gap-2">
              {['Car', 'Bike'].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setVehicleType(t)}
                  className={`cursor-pointer border px-6 py-2 text-xs font-bold tracking-wider uppercase ${
                    vehicleType === t ? 'border-[#1B2026] bg-[#1B2026] text-white' : 'border-[#CBD5E1] text-[#475569]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input type="text" value={modelName} onChange={(e) => { setModelName(e.target.value); if (error) setError(''); }} placeholder={vehicleType === 'Car' ? 'Model (e.g., Honda City)' : 'Model (e.g., Royal Enfield)'} aria-label="Model Name" className="w-full border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none" />
              <input type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }} placeholder="Phone Number" aria-label="Phone Number" className="w-full border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none" />
            </div>
            <select value={preferredDay} onChange={(e) => setPreferredDay(e.target.value)} aria-label="Preferred Day" className="w-full border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none">
              <option value="Today Afternoon">Today Afternoon</option>
              <option value="Tomorrow Morning">Tomorrow Morning</option>
              <option value="Tomorrow Afternoon">Tomorrow Afternoon</option>
              <option value="This Weekend">This Weekend</option>
            </select>
            {error && <p role="alert" className="text-xs font-semibold text-[#991B1B]">{error}</p>}
            <button type="submit" className="w-full cursor-pointer bg-[#A63429] py-3 text-xs font-bold tracking-[0.16em] text-white uppercase hover:bg-[#8A2920]">
              Confirm Slot on WhatsApp
            </button>
            {submittedUrl && (
              <p role="status" className="text-xs text-[#1B2026]">
                Booking ready: <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-[#A63429] underline">Open WhatsApp →</a>
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-[#D4D8DD] bg-white px-4 py-6 text-center text-xs text-[#52606D]">
        D7 Auto · Multi-Brand Service Workshop
      </footer>
    </div>
  );
}
