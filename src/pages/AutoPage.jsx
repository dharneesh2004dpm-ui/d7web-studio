import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';

gsap.registerPlugin(ScrollTrigger);

const AutoWheelScene = lazy(() => import('../components/three/AutoWheelScene'));

const SHOWCASE_SERVICES = [
  {
    code: 'SRV-01',
    name: 'Bike Periodic Service',
    shortLabel: 'Bike Service · ₹799+',
    price: 'From ₹799',
    time: '3–4 hrs',
    desc: 'Engine oil, chain lube, brake adjustment, air filter clean, and pressure wash.',
    src: '/images/photos/auto-bike.jpg',
    fallback: '/images/auto-hero.jpg',
  },
  {
    code: 'SRV-02',
    name: 'Car Periodic Maintenance',
    shortLabel: 'Car Service · ₹2,999+',
    price: 'From ₹2,999',
    time: 'Same day',
    desc: 'Synthetic oil & filters, coolant flush check, brake pad inspection, and vacuum.',
    src: '/images/photos/auto-car-maint.jpg',
    fallback: '/images/auto-hero.jpg',
  },
  {
    code: 'SRV-03',
    name: 'Interior & Exterior Detailing',
    shortLabel: 'Detailing · ₹699+',
    price: 'From ₹699',
    time: '2–3 hrs',
    desc: 'pH-neutral snow foam wash, underbody rinse, alloy polish, and matte cabin care.',
    src: '/images/photos/auto-detailing.jpg',
    fallback: '/images/auto-hero.jpg',
  },
  {
    code: 'SRV-04',
    name: 'AC & Cabin Diagnostics',
    shortLabel: 'AC Checkup · ₹999',
    price: '₹999',
    time: '90 mins',
    desc: 'Pressure testing, cooling coil check, cabin filter clean, and transparent gas quote.',
    src: '/images/photos/auto-ac.jpg',
    fallback: '/images/auto-hero.jpg',
  },
];

const JOB_CARD_STEPS = [
  {
    code: '01',
    title: 'Arrival Inspection',
    spec: '18-point visual, fluid & brake wear check logged on your job card.',
    threshold: 'BAY IN',
  },
  {
    code: '02',
    title: 'Written WhatsApp Estimate',
    spec: 'Line-item parts and labour cost sent for approval before any wrench turns.',
    threshold: 'APPROVAL',
  },
  {
    code: '03',
    title: 'OEM-Spec Service',
    spec: 'Manufacturer-grade oils, genuine filters, and torqued fasteners.',
    threshold: 'SERVICE',
  },
  {
    code: '04',
    title: 'Road Test & Handover',
    spec: 'Final brake & AC verification, foam rinse, and old parts returned on request.',
    threshold: 'READY',
  },
];

const ASSEMBLY_PARTS = [
  { id: '01', label: 'Tire', threshold: 0.14 },
  { id: '02', label: 'Alloy Rim', threshold: 0.32 },
  { id: '03', label: 'Caliper', threshold: 0.5 },
  { id: '04', label: 'Vented Rotor', threshold: 0.68 },
  { id: '05', label: 'Hub & Studs', threshold: 0.85 },
];

const STATS = [
  { value: '18-Pt', label: 'Arrival Checklist' },
  { value: 'OEM', label: 'Spec Fluids & Parts' },
  { value: '100%', label: 'Pre-Approved Quotes' },
  { value: 'Same-Day', label: 'Express Bike & Car Bays' },
];

function probeWebGL() {
  if (typeof window === 'undefined') {
    return { canRender: false };
  }
  const force3D = new URLSearchParams(window.location.search).get('preview3d') === '1';
  const reducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const saveData = Boolean(navigator.connection?.saveData);
  const memory = navigator.deviceMemory ?? null;
  const cores = navigator.hardwareConcurrency ?? null;
  let webgl2 = false;
  let webgl = false;
  try {
    const c = document.createElement('canvas');
    webgl2 = Boolean(window.WebGL2RenderingContext && c.getContext('webgl2'));
    webgl = Boolean(
      window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl'))
    );
  } catch {
    webgl2 = false;
    webgl = false;
  }

  const weakDevice =
    saveData ||
    (typeof memory === 'number' && memory <= 1) ||
    (typeof cores === 'number' && cores <= 1);
  const canRender = (force3D || (!reducedMotion && !weakDevice)) && (webgl2 || webgl);

  return { canRender, reducedMotion, saveData, memory, cores, webgl2, webgl };
}

function HeroStaticPoster() {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <SafeImage
        src="/images/photos/auto-car-maint.jpg"
        fallback="/images/auto-hero.jpg"
        alt="Precision red V8 engine mechanical assembly"
        loading="eager"
        className="h-full w-full object-cover object-center opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#12161B] via-[#12161B]/35 to-[#12161B]/65"
      />
    </div>
  );
}

export default function AutoPage() {
  const heroStageRef = useRef(null);
  const pageRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const [probe, setProbe] = useState({ canRender: false });
  const [heroInView, setHeroInView] = useState(true);
  const [explodePct, setExplodePct] = useState(0);
  const [webglFailed, setWebglFailed] = useState(false);

  // Interactive Job-Card checklist state
  const [checkedSteps, setCheckedSteps] = useState({ '01': true, '02': true });

  // Booking form state
  const [vehicleType, setVehicleType] = useState('Car');
  const [serviceChoice, setServiceChoice] = useState(SHOWCASE_SERVICES[1].name);
  const [modelName, setModelName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDay, setPreferredDay] = useState('Tomorrow Morning');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    setProbe(probeWebGL());
  }, []);

  const show3D = probe.canRender && !webglFailed;

  // Pause 3D render loop cleanly when hero is scrolled off-screen
  useEffect(() => {
    const el = heroStageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // GSAP ScrollTrigger: scrub wheel explode + snappy reveal lower garage sections
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (show3D && heroStageRef.current) {
        ScrollTrigger.create({
          trigger: heroStageRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            const nextPct = Math.round(self.progress * 100);
            setExplodePct((prev) => (prev === nextPct ? prev : nextPct));
          },
        });
      }

      gsap.utils.toArray('.auto-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 96%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [show3D]);

  const toggleJobStep = (code) => {
    setCheckedSteps((prev) => ({ ...prev, [code]: !prev[code] }));
  };

  const completedCount = JOB_CARD_STEPS.filter((s) => checkedSteps[s.code]).length;
  const gaugeProgress = (completedCount / JOB_CARD_STEPS.length) * 100;

  const handleSelectService = (name) => {
    setServiceChoice(name);
    document.getElementById('slot-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!modelName.trim()) return setError('Please enter vehicle model.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit phone number.');
    setError('');
    const url = buildWhatsAppUrl(
      `Hello D7 Auto, I would like to book a service slot.\nVehicle: ${vehicleType}\nService: ${serviceChoice}\nModel: ${modelName.trim()}\nPhone: ${phone.trim()}\nPreferred Day: ${preferredDay}`
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const formattedPhone = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(2, 7)} ${WHATSAPP_NUMBER.slice(7)}`;
  const dialArcLength = 106.8;
  const dialDashOffset = dialArcLength * (1 - explodePct / 100);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F2F3F5] text-[#1B2026]">
      {/* ============================================================
          HERO STAGE: 185vh pinned explode stage when WebGL is active,
          or clean single-screen 86vh studio hero for static fallback.
         ============================================================ */}
      <section
        ref={heroStageRef}
        id="assembly"
        data-webgl-active={String(show3D)}
        data-webgl2={String(Boolean(probe.webgl2))}
        data-webgl={String(Boolean(probe.webgl))}
        data-reduced-motion={String(Boolean(probe.reducedMotion))}
        data-cores={String(probe.cores ?? 'na')}
        data-memory={String(probe.memory ?? 'na')}
        data-save-data={String(Boolean(probe.saveData))}
        className={`relative bg-[#090C10] text-[#F5F6F8] ${show3D ? 'h-[185vh]' : 'min-h-[84vh]'}`}
      >
        <div
          className={`auto-brushed-metal flex w-full flex-col justify-between overflow-hidden ${
            show3D
              ? 'sticky top-9 h-[calc(100vh-2.25rem)]'
              : 'relative min-h-[84vh]'
          }`}
        >
          <div aria-hidden="true" className="auto-grid-overlay pointer-events-none absolute inset-0" />

          {/* Floating Glass Pill Navigation (Gunmetal Workshop Edition with specular top rim edge) */}
          <div className="relative z-30 flex justify-center px-4 pt-4 sm:pt-5">
            <nav
              aria-label="D7 Auto navigation"
              className="flex w-full max-w-2xl items-center justify-between gap-2 rounded-full border border-white/12 border-t-white/28 bg-[#12161C]/75 px-3 py-1.5 shadow-[0_8px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:px-5 sm:py-2"
            >
              <a href="#assembly" className="flex shrink-0 items-center gap-2 whitespace-nowrap">
                <span className="inline-block h-2.5 w-2.5 bg-[#A63429]" />
                <span className="font-auto-display text-sm font-bold tracking-[0.06em] uppercase sm:text-base">
                  D7 Auto
                </span>
              </a>

              <div className="hidden items-center gap-5 text-[11px] font-medium tracking-[0.14em] text-[#D1D8E2] uppercase sm:flex">
                <a href="#bay" className="transition-colors hover:text-white">Bay</a>
                <a href="#services" className="transition-colors hover:text-white">Services</a>
                <a href="#job-card" className="transition-colors hover:text-white">Job Card</a>
              </div>

              <a
                href="#slot-form"
                className="shrink-0 rounded-full bg-[#A63429] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap text-white uppercase transition-colors hover:bg-[#8A2920] sm:px-4"
              >
                Book Slot
              </a>
            </nav>
          </div>

          {/* GIANT HTML HEADLINE ABOVE THE 3D WHEEL (always crisp & unobstructed!) */}
          {show3D && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[76px] z-20 flex flex-col items-center px-2 text-center select-none sm:top-[82px]"
            >
              <span className="font-auto-display bg-gradient-to-b from-white/85 via-white/60 to-white/25 bg-clip-text text-[12.5vw] leading-[0.86] font-bold tracking-[0.06em] text-transparent uppercase sm:text-[6.8vw]">
                PRECISION
              </span>
              <span className="font-auto-display mt-1.5 bg-gradient-to-r from-[#C94A3E]/60 via-[#F0786B] to-[#C94A3E]/60 bg-clip-text text-[4vw] leading-none font-bold tracking-[0.3em] text-transparent uppercase sm:text-[1.75vw]">
                BRAKE &amp; DRIVE
              </span>
            </div>
          )}

          {/* 3D WEBGL WHEEL & BRAKE ASSEMBLY OR CLEAN STATIC STUDIO FALLBACK */}
          <div className="pointer-events-none absolute inset-0 z-10 sm:pointer-events-auto">
            {show3D ? (
              <WebGLBoundary
                fallback={
                  <HeroStaticPoster />
                }
              >
                <Suspense fallback={<HeroStaticPoster />}>
                  <AutoWheelScene
                    scrollProgressRef={scrollProgressRef}
                    active={heroInView}
                    onError={() => setWebglFailed(true)}
                  />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <HeroStaticPoster />
            )}
          </div>

          {/* Bottom Foreground HTML HUD — Tagline, CTAs, Live Explode Gauge */}
          <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col justify-between gap-4 px-4 pb-6 sm:flex-row sm:items-end sm:px-6 sm:pb-8 lg:px-8">
            <div className="max-w-md">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#F0B2AB] uppercase sm:text-[11px]">
                BAY 01 · MULTI-BRAND GARAGE
              </p>
              <h1 className="font-auto-display mt-1.5 text-3xl leading-[1.04] font-bold tracking-tight text-white sm:text-5xl">
                Honest Service.
                <br />
                Clear Estimates.
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="#slot-form"
                  className="rounded-[4px] bg-[#A63429] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#8A2920]"
                >
                  Book Service Slot
                </a>
                <a
                  href="#services"
                  className="rounded-[4px] border border-white/30 bg-[#1B2026]/70 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors hover:border-white"
                >
                  View Tariff
                </a>
              </div>
            </div>

            {show3D ? (
              <div className="flex items-center gap-4 rounded-[4px] border border-white/12 border-t-white/28 bg-[#0E1217]/82 px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md">
                <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                  <svg width="44" height="44" viewBox="0 0 44 44" className="-rotate-90">
                    <circle
                      cx="22"
                      cy="22"
                      r="17"
                      fill="none"
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth="3"
                    />
                    <circle
                      cx="22"
                      cy="22"
                      r="17"
                      fill="none"
                      stroke="#C94A3E"
                      strokeWidth="3"
                      strokeDasharray={dialArcLength}
                      strokeDashoffset={dialDashOffset}
                    />
                  </svg>
                  <span className="font-mono absolute text-[10px] font-semibold text-white tabular-nums">
                    {String(explodePct).padStart(2, '0')}
                  </span>
                </div>

                <div>
                  <p className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#CBD3DD] uppercase">
                    {explodePct < 8 ? 'Scroll to explode' : explodePct > 90 ? 'Full assembly' : 'Exploding axle'}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                    {ASSEMBLY_PARTS.map((part) => {
                      const active = explodePct / 100 >= part.threshold;
                      return (
                        <span
                          key={part.id}
                          className={`font-mono text-[10px] transition-colors ${
                            active ? 'font-semibold text-[#F4B5AD]' : 'text-white/60'
                          }`}
                        >
                          {part.id} {part.label}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-[4px] border border-white/15 bg-[#151A21]/85 px-4 py-3 backdrop-blur-md">
                <p className="font-mono text-[10px] tracking-[0.16em] text-[#F0B2AB] uppercase">
                  Workshop Hours
                </p>
                <p className="mt-0.5 font-mono text-xs font-medium text-white">
                  Mon – Sat · 8:30 AM – 7:30 PM
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          SLIM WORKSHOP STATS STRIP
         ============================================================ */}
      <div className="border-b border-[#D2D6DC] bg-[#1B2026] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-4 sm:divide-y-0">
          {STATS.map((item) => (
            <div key={item.label} className="px-4 py-5 text-center sm:px-6">
              <p className="font-auto-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#AEB8C5] uppercase">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================
          LARGE ROUNDED WORKSHOP SHOWCASE PANEL
         ============================================================ */}
      <section id="bay" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="auto-reveal overflow-hidden rounded-[14px] border border-[#CED3DA] bg-white">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="relative h-[260px] overflow-hidden bg-[#1B2026] sm:h-[340px] lg:col-span-7 lg:h-auto lg:min-h-[360px]">
              <SafeImage
                src="/images/auto-hero.jpg"
                fallback="/images/photos/auto-car-maint.jpg"
                alt="Clean multi-brand service workshop bay"
                className="h-full w-full object-cover"
              />
              <span className="font-mono absolute top-4 left-4 rounded-[3px] border border-white/25 bg-[#1B2026]/85 px-2.5 py-1 text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                BAY 01 · DIAGNOSTICS &amp; MECHANICAL
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
              <div>
                <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#A63429] uppercase">
                  Workshop Standard
                </p>
                <h2 className="font-auto-display mt-2 text-3xl leading-[1.08] font-bold tracking-tight text-[#1B2026]">
                  Every bolt torqued to spec. Every rupee approved first.
                </h2>
                <p className="mt-4 text-sm leading-[1.7] text-[#52606D]">
                  Whether it is a daily commuter motorcycle or a premium sedan,
                  our floor runs on documented job cards — no surprise bills,
                  no unnecessary part swaps, and old parts returned on request.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E6EC] pt-5">
                <div className="font-mono text-[11px] text-[#52606D]">
                  <p>MON–SAT · 8:30 AM – 7:30 PM</p>
                  <p className="mt-0.5 text-[#1B2026]">{formattedPhone}</p>
                </div>
                <a
                  href="#slot-form"
                  className="rounded-[4px] bg-[#1B2026] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#A63429]"
                >
                  Reserve Bay →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          PHOTO-BACKED 2x2 SERVICE & DETAILING TARIFF
          (Symmetrical fixed image heights on desktop!)
         ============================================================ */}
      <section id="services" className="scroll-mt-20 mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div className="auto-reveal mb-9 flex flex-col justify-between gap-2 border-b border-[#1B2026] pb-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#A63429] uppercase">
              Workshop Tariff
            </p>
            <h2 className="font-auto-display mt-1 text-3xl font-bold tracking-tight text-[#1B2026] sm:text-4xl">
              Services &amp; Starting Rates
            </h2>
          </div>
          <p className="font-mono text-[11px] text-[#52606D] uppercase">
            Parts billed at MRP · Written quote first
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {SHOWCASE_SERVICES.map((s) => (
            <article
              key={s.code}
              className="auto-reveal group grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#CFD4DC] bg-white transition-colors hover:border-[#1B2026] sm:h-[224px] sm:grid-cols-12"
            >
              <div className="relative h-[200px] overflow-hidden bg-[#E5E7EB] sm:col-span-5 sm:h-full">
                <SafeImage
                  src={s.src}
                  fallback={s.fallback}
                  alt={s.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="font-mono absolute top-2.5 left-2.5 rounded-[3px] bg-[#1B2026]/85 px-2 py-0.5 text-[10px] tracking-[0.12em] text-white">
                  {s.code}
                </span>
              </div>

              <div className="flex flex-col justify-between p-5 sm:col-span-7">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-auto-display text-lg leading-snug font-bold text-[#1B2026]">
                      {s.name}
                    </h3>
                    <span className="shrink-0 text-sm font-bold text-[#A63429] tabular-nums">
                      {s.price}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#52606D]">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#ECEFF3] pt-3">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#64748B] uppercase">
                    Est. {s.time}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectService(s.name)}
                    className="cursor-pointer text-xs font-semibold tracking-wider text-[#1B2026] uppercase underline underline-offset-4 transition-colors hover:text-[#A63429]"
                  >
                    Select →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================================
          INTERACTIVE JOB-CARD CHECKLIST + GAUGE PROGRESS BAR
         ============================================================ */}
      <section
        id="job-card"
        className="scroll-mt-20 border-y border-[#CFD4DC] bg-[#E8EAEE] py-16 sm:py-20"
      >
        <div className="auto-reveal mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[6px] border border-[#CFD4DC] border-t-4 border-t-[#1B2026] bg-white">
            {/* Job-Card Top Strip */}
            <div className="flex flex-col justify-between gap-4 border-b border-[#CFD4DC] bg-[#F7F8FA] px-5 py-4 sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#A63429] uppercase">
                  WORK ORDER · FORM D7-JC04
                </p>
                <h2 className="font-auto-display mt-0.5 text-2xl font-bold text-[#1B2026]">
                  Interactive Service Job Card
                </h2>
              </div>

              <div className="w-full sm:w-52">
                <div className="flex justify-between font-mono text-[10px] tracking-[0.12em] text-[#52606D] uppercase">
                  <span>Bay Progress</span>
                  <span className="font-semibold text-[#1B2026] tabular-nums">
                    {completedCount}/4 · {Math.round(gaugeProgress)}%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#DCE0E6]">
                  <div
                    className="h-full bg-[#A63429] transition-all duration-300"
                    style={{ width: `${gaugeProgress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Interactive Checklist Rows */}
            <div className="auto-job-card-paper divide-y divide-[#E2E6EC]">
              {JOB_CARD_STEPS.map((item) => {
                const isDone = Boolean(checkedSteps[item.code]);
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => toggleJobStep(item.code)}
                    aria-pressed={isDone}
                    className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F9FAFB] sm:px-7"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[3px] border font-mono text-[10px] font-bold transition-colors ${
                          isDone
                            ? 'border-[#A63429] bg-[#A63429] text-white'
                            : 'border-[#9AA5B1] bg-white text-transparent'
                        }`}
                      >
                        ✓
                      </span>
                      <div>
                        <p className="font-auto-display text-base font-bold text-[#1B2026]">
                          <span className="mr-2 font-mono text-xs text-[#A63429]">
                            {item.code}
                          </span>
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#52606D]">
                          {item.spec}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`hidden shrink-0 rounded-[3px] border px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase sm:inline-block ${
                        isDone
                          ? 'border-[#A63429] bg-[#A63429]/10 text-[#A63429]'
                          : 'border-[#CBD2D9] text-[#64748B]'
                      }`}
                    >
                      {isDone ? 'CHECKED' : item.threshold}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          GARAGE DROP-OFF BOOKING SLIP (WHATSAPP FORM)
         ============================================================ */}
      <section id="slot-form" className="scroll-mt-20 mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="auto-reveal rounded-[6px] border border-[#CFD4DC] border-t-4 border-t-[#A63429] bg-white p-6 sm:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E2E6EC] pb-4">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.2em] text-[#A63429] uppercase">
                WhatsApp Booking Slip
              </p>
              <h2 className="font-auto-display mt-1 text-2xl font-bold text-[#1B2026] sm:text-3xl">
                Schedule Pickup or Workshop Slot
              </h2>
            </div>
            <span className="font-mono text-[11px] text-[#64748B]">REF: D7-SLOT</span>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="flex items-center justify-between gap-3">
              <div className="flex gap-2">
                {['Car', 'Bike'].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setVehicleType(t)}
                    className={`cursor-pointer rounded-[4px] border px-5 py-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                      vehicleType === t
                        ? 'border-[#1B2026] bg-[#1B2026] text-white'
                        : 'border-[#CBD2D9] text-[#52606D] hover:border-[#1B2026]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-[0.1em] whitespace-nowrap text-[#64748B] uppercase">
                Pickup Avail.
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="auto-model" className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52606D] uppercase">
                  Vehicle Model
                </label>
                <input
                  id="auto-model"
                  type="text"
                  value={modelName}
                  onChange={(e) => {
                    setModelName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder={vehicleType === 'Car' ? 'e.g., Honda City 2021' : 'e.g., Royal Enfield Classic 350'}
                  className="mt-1.5 w-full rounded-[4px] border border-[#CBD2D9] px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="auto-phone" className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52606D] uppercase">
                  Phone Number
                </label>
                <input
                  id="auto-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="98765 43210"
                  className="mt-1.5 w-full rounded-[4px] border border-[#CBD2D9] px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="auto-service" className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52606D] uppercase">
                  Service Type
                </label>
                <select
                  id="auto-service"
                  value={serviceChoice}
                  onChange={(e) => setServiceChoice(e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-[#CBD2D9] bg-white px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none"
                >
                  {SHOWCASE_SERVICES.map((s) => (
                    <option key={s.code} value={s.name}>
                      {s.shortLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="auto-day" className="block font-mono text-[10px] font-semibold tracking-[0.14em] text-[#52606D] uppercase">
                  Preferred Day
                </label>
                <select
                  id="auto-day"
                  value={preferredDay}
                  onChange={(e) => setPreferredDay(e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-[#CBD2D9] bg-white px-3 py-2.5 text-sm focus:border-[#1B2026] focus:outline-none"
                >
                  <option value="Today Afternoon">Today Afternoon</option>
                  <option value="Tomorrow Morning">Tomorrow Morning</option>
                  <option value="Tomorrow Afternoon">Tomorrow Afternoon</option>
                  <option value="This Weekend">This Weekend</option>
                </select>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-semibold text-[#A63429]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-[4px] bg-[#A63429] py-3.5 text-xs font-bold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#8A2920]"
            >
              Confirm Slot on WhatsApp →
            </button>

            {submittedUrl && (
              <p role="status" className="border-l-2 border-[#A63429] pl-3 text-xs text-[#1B2026]">
                Booking slip prepared.{' '}
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#A63429] underline underline-offset-4"
                >
                  Open WhatsApp →
                </a>
              </p>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-[#2A313A] bg-[#1B2026] px-4 py-8 text-[#CBD2D9]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center font-mono text-[11px] sm:flex-row sm:text-left">
          <p className="font-auto-display text-sm font-bold tracking-[0.08em] text-white uppercase">
            D7 Auto <span className="ml-2 font-mono text-[10px] font-normal text-[#98A4B3]">Multi-Brand Service Workshop</span>
          </p>
          <p>Main Road · Mon–Sat, 8:30 AM – 7:30 PM · {formattedPhone}</p>
        </div>
      </footer>
    </div>
  );
}
