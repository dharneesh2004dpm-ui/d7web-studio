import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Play, Pause, RotateCcw } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const GymDumbbellScene = lazy(() => import('../components/three/GymDumbbellScene'));

const ZONES = [
  {
    code: 'ZONE 01',
    name: 'Strength Floor',
    spec: '6 power racks · Calibrated plates · Dumbbells 2–50 kg',
    src: '/images/gym-hero.jpg',
    fallback: '/images/gym-functional.jpg',
  },
  {
    code: 'ZONE 02',
    name: 'Cardio & Endurance',
    spec: 'Curved treadmills · Rowers · Air bikes · HR monitors',
    src: '/images/gym-cardio.jpg',
    fallback: '/images/gym-hero.jpg',
  },
  {
    code: 'ZONE 03',
    name: 'Functional & Turf Bay',
    spec: '18 m sled lane · Kettlebells · Battle ropes · Mobility corner',
    src: '/images/gym-functional.jpg',
    fallback: '/images/gym-hero.jpg',
  },
];

const PLANS = [
  { name: 'Monthly', price: '₹1,500', rate: '₹1,500 / mo', pt: '—', freeze: '—', featured: false },
  { name: 'Quarterly', price: '₹4,000', rate: '₹1,333 / mo', pt: '1 intro session', freeze: '7 days', featured: true },
  { name: 'Yearly', price: '₹12,000', rate: '₹1,000 / mo', pt: '4 intro sessions', freeze: '30 days', featured: false },
];

const COACHES = [
  {
    name: 'Karthik Raja',
    role: 'Head Strength Coach',
    cert: 'ACE Certified · 8 Yrs',
    src: '/images/gym-coach-1.jpg',
    fallback: '/images/gym-hero.jpg',
  },
  {
    name: 'Ananya Menon',
    role: 'Conditioning & Mobility',
    cert: 'NASM-CPT · 6 Yrs',
    src: '/images/photos/gym-coach-2.jpg',
    fallback: '/images/gym-functional.jpg',
  },
];

const DEMO_REVIEWS = [
  {
    name: 'Praveen K.',
    tag: 'Member · 14 Months',
    metric: '+35 kg Deadlift',
    quote: 'No loud hype or waiting for racks at 6:30 AM. Coaches actually fix bar path on week one.',
  },
  {
    name: 'Shruti V.',
    tag: 'Member · 9 Months',
    metric: '−8 kg Body Fat',
    quote: 'The structured strength blocks made consistency simple even with long office hours.',
  },
  {
    name: 'Nikhil D.',
    tag: 'Member · 2 Years',
    metric: '4× / wk Regular',
    quote: 'Solid iron, clean rubber floor, zero crowding. Easily the best focused club around.',
  },
];

const FAQS = [
  {
    q: 'Can I take a trial workout before joining?',
    a: 'Yes. Every new visitor gets one guided trial session with a floor coach and a 15-minute movement check.',
  },
  {
    q: 'What are peak and quiet hours?',
    a: 'Peak hours are 6:00–8:30 AM and 6:30–8:30 PM. Midday (10 AM – 4 PM) is quietest for uninterrupted barbell work.',
  },
  {
    q: 'Are lockers and drinking water included?',
    a: 'Yes, chilled RO water, day lockers, and shower rooms are included on all membership tiers.',
  },
  {
    q: 'Can I pause my plan when travelling?',
    a: 'Quarterly plans include 7 freeze days and Yearly plans include 30 freeze days with prior WhatsApp notice.',
  },
];

const GOALS = ['Strength', 'Fat Loss', 'Conditioning'];

export default function GymPage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);

  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Interactive rest timer widget (fits gym field feel)
  const [timerSec, setTimerSec] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [openFaq, setOpenFaq] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Strength');
  const [slot, setSlot] = useState('Morning (6:00 – 9:00 AM)');

  const trialUrl = buildWhatsAppUrl('Hello D7 Gym, I would like to book a free trial session.');

  // Pause WebGL render loop off-screen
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

  // Live rest timer countdown
  useEffect(() => {
    if (!timerRunning) return undefined;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  // Kinetic dumbbell scroll rotation + snappy athletic reveals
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
        gsap.utils.toArray('.gym-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: 'power3.out',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }
          );
        });
      }
    }, pageRef);
    return () => ctx.revert();
  }, [webglState.reducedMotion]);

  const handleBooking = (e) => {
    e.preventDefault();
    const message = [
      'Hello D7 Gym, I would like to book a free trial.',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Goal: ${goal}`,
      `Preferred Slot: ${slot}`,
    ].join('\n');
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const formattedTimer = `${String(Math.floor(timerSec / 60)).padStart(2, '0')}:${String(timerSec % 60).padStart(2, '0')}`;

  return (
    <div ref={pageRef} className="min-h-screen bg-[#0C0C0D] text-[#F5F5F3]">
      {/* Flush-left bold stencil bar with live hours readout */}
      <header className="relative z-30 border-b-2 border-[#232326] bg-[#0C0C0D]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-gym-display text-2xl font-bold tracking-[0.06em] text-[#F5F5F3] uppercase">
              D7<span className="text-[#D99A4E]">GYM</span>
            </span>
            <span className="hidden border-l border-[#2D2D31] pl-4 font-mono text-[10px] tracking-[0.16em] text-[#9A9AA0] uppercase md:inline">
              OPEN 05:00 – 22:00
            </span>
          </div>

          <nav className="flex items-center gap-5 sm:gap-7">
            <a href="#zones" className="hidden text-[11px] font-semibold tracking-[0.16em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3] sm:inline">
              Zones
            </a>
            <a href="#rates" className="hidden text-[11px] font-semibold tracking-[0.16em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3] sm:inline">
              Rates
            </a>
            <a href="#coaches" className="hidden text-[11px] font-semibold tracking-[0.16em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3] md:inline">
              Coaches
            </a>
            <a href="#faq" className="hidden text-[11px] font-semibold tracking-[0.16em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3] md:inline">
              FAQ
            </a>
            <a
              href="#trial"
              className="bg-[#D99A4E] px-4 py-1.5 font-gym-display text-sm font-semibold tracking-[0.12em] whitespace-nowrap text-[#0C0C0D] uppercase transition-colors hover:bg-[#C6893F]"
            >
              Free Trial
            </a>
          </nav>
        </div>
      </header>

      {/* CONCRETE ARENA HERO — 3D Dumbbell under hard amber rim light */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="gym-concrete-bg relative overflow-hidden border-b-2 border-[#232326]"
      >
        {/* Hard Amber diagonal rim beam */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-[#D99A4E]/15 blur-3xl"
        />

        <div className="relative mx-auto flex min-h-[82vh] max-w-7xl flex-col justify-center gap-6 px-4 py-10 sm:px-6 lg:min-h-[84vh] lg:flex-row lg:items-center lg:justify-between lg:px-8 lg:py-12">
          {/* Diagonal Oversized 3D Dumbbell Layer (desktop overlaps right edge behind readable headline!) */}
          <div className="relative order-first h-[300px] w-full sm:h-[380px] lg:pointer-events-auto lg:absolute lg:top-1/2 lg:right-[3%] lg:z-0 lg:order-none lg:h-[620px] lg:w-[68%] lg:-translate-y-1/2">
            {webglState.canRender ? (
              <WebGLBoundary
                fallback={
                  <SafeImage
                    src="/images/gym-hero.jpg"
                    fallback="/images/gym-functional.jpg"
                    alt="D7 Gym iron dumbbell strength floor"
                    className="h-full w-full border border-[#28282A] object-cover"
                  />
                }
              >
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center border border-[#232326] bg-[#101012] font-mono text-xs tracking-[0.2em] text-[#8E8E93] uppercase">
                      Loading 20 KG Iron…
                    </div>
                  }
                >
                  <GymDumbbellScene scrollProgress={scrollProgress} active={heroVisible} />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <div className="relative h-full w-full overflow-hidden border-2 border-[#28282A]">
                <SafeImage
                  src="/images/gym-hero.jpg"
                  fallback="/images/gym-functional.jpg"
                  alt="D7 Gym strength floor"
                  loading="eager"
                  className="h-full w-full object-cover object-center opacity-85"
                />
                <div className="absolute right-3 bottom-3 bg-[#0C0C0D]/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#D99A4E] uppercase">
                  Static Poster Mode
                </div>
              </div>
            )}

            {/* Subtle scroll-rotation cue */}
            <div className="pointer-events-none absolute right-6 bottom-6 hidden items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-[#8E8E93] uppercase lg:flex">
              <span>Scroll rotates iron</span>
              <span className="h-[2px] w-10 bg-[#2D2D32]">
                <span
                  className="block h-full bg-[#D99A4E]"
                  style={{ width: `${Math.min(100, Math.max(12, scrollProgress * 100))}%` }}
                />
              </span>
            </div>
          </div>

          {/* Left: Oversized condensed headline with subtle legibility scrim over overlapping iron */}
          <div className="relative z-10 max-w-xl rounded-[2px] lg:bg-gradient-to-r lg:from-[#0C0C0D]/88 lg:via-[#0C0C0D]/62 lg:to-transparent lg:py-6 lg:pr-10">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#D99A4E] pl-3">
              <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#D99A4E] uppercase">
                Strength &amp; Conditioning Club
              </span>
            </div>

            <h1 className="font-gym-display mt-4 text-6xl leading-[0.86] font-bold tracking-tight text-[#F5F5F3] uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)] sm:text-7xl lg:text-[6.2rem]">
              Train Hard.
              <br />
              <span className="text-[#D99A4E]">Lift Honest.</span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#D8D8DC] sm:text-base">
              4,500 sq.ft of calibrated iron, power racks, and coached conditioning
              floor space. Built for people who actually train every week.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#trial"
                className="bg-[#D99A4E] px-6 py-3 font-gym-display text-sm font-bold tracking-[0.14em] text-[#0C0C0D] uppercase shadow-[4px_4px_0_#000] transition-colors hover:bg-[#E4A85E]"
              >
                Book Free Trial →
              </a>
              <a
                href="#rates"
                className="border-2 border-[#3C3C42] bg-[#0C0C0D]/80 px-5 py-2.5 font-gym-display text-sm font-semibold tracking-[0.14em] text-[#F5F5F3] uppercase transition-colors hover:border-[#F5F5F3]"
              >
                View Rates
              </a>
            </div>

            {/* Compact hard-edged numeric counter row */}
            <div className="mt-9 grid max-w-sm grid-cols-3 border-t-2 border-[#232326] pt-4">
              <div>
                <p className="font-gym-display text-2xl font-bold text-[#F5F5F3] tabular-nums">6</p>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0A0A4] uppercase">Power Racks</p>
              </div>
              <div className="border-l border-[#232326] pl-4">
                <p className="font-gym-display text-2xl font-bold text-[#D99A4E] tabular-nums">50 KG</p>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0A0A4] uppercase">Max Dumbbell</p>
              </div>
              <div className="border-l border-[#232326] pl-4">
                <p className="font-gym-display text-2xl font-bold text-[#F5F5F3] tabular-nums">17 HRS</p>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#A0A0A4] uppercase">Open Daily</p>
              </div>
            </div>
          </div>

          {/* Far-Right vertical Rest Timer rail (desktop) */}
          <aside className="relative z-10 hidden border-l-2 border-[#232326] bg-[#0C0C0D]/70 pl-4 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-4 lg:py-4">
            <span className="font-mono text-[9px] tracking-[0.22em] text-[#8E8E93] uppercase [writing-mode:vertical-rl]">
              Rest Timer
            </span>
            <span className="font-gym-display text-xl font-bold text-[#D99A4E] tabular-nums">
              {formattedTimer}
            </span>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                aria-label={timerRunning ? 'Pause rest timer' : 'Start rest timer'}
                className="flex h-8 w-8 items-center justify-center border border-[#3C3C42] bg-[#141416] text-[#F5F5F3] transition-colors hover:border-[#D99A4E] hover:text-[#D99A4E]"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSec(60);
                }}
                aria-label="Reset rest timer"
                className="flex h-8 w-8 items-center justify-center border border-[#3C3C42] bg-[#141416] text-[#A0A0A4] transition-colors hover:border-[#F5F5F3] hover:text-[#F5F5F3]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* TRAINING ZONES — Horizontal snap scroll strip */}
      <section id="zones" className="gym-rubber-tile scroll-mt-14 border-b-2 border-[#232326] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="gym-reveal mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#D99A4E] uppercase">The Floor</p>
              <h2 className="font-gym-display mt-1 text-4xl font-bold tracking-wide text-[#F5F5F3] uppercase sm:text-5xl">
                Training Zones
              </h2>
            </div>
            <p className="hidden font-mono text-[11px] tracking-[0.14em] text-[#8E8E93] uppercase sm:block">
              Swipe floor →
            </p>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {ZONES.map((zone) => (
              <article
                key={zone.code}
                className="w-[82vw] shrink-0 snap-start border border-[#2C2C30] bg-[#141416] shadow-[4px_4px_0_#000] md:w-auto"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[#2C2C30]">
                  <SafeImage
                    src={zone.src}
                    fallback={zone.fallback}
                    alt={zone.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-gym-display text-2xl font-semibold tracking-wide text-[#F5F5F3] uppercase">
                      {zone.name}
                    </h3>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#D99A4E]">
                      {zone.code}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#A8A8AE]">{zone.spec}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY — Asymmetric hard-edged 3-photo concrete mosaic */}
      <section className="border-b-2 border-[#232326] bg-[#0C0C0D] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="gym-reveal mb-6 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#D99A4E] uppercase">Inside The Club</p>
              <h2 className="font-gym-display mt-1 text-3xl font-bold tracking-wide uppercase sm:text-4xl">
                Iron, Turf &amp; Conditioning
              </h2>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#8E8E93] uppercase">
              Air-conditioned · Rubber Shock Flooring
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="overflow-hidden border border-[#2C2C30] md:col-span-6">
              <SafeImage
                src="/images/gym-hero.jpg"
                fallback="/images/gym-functional.jpg"
                alt="Strength rack bay"
                className="h-64 w-full object-cover md:h-80"
              />
            </div>
            <div className="overflow-hidden border border-[#2C2C30] md:col-span-3">
              <SafeImage
                src="/images/gym-functional.jpg"
                fallback="/images/gym-hero.jpg"
                alt="Functional turf training"
                className="h-64 w-full object-cover md:h-80"
              />
            </div>
            <div className="overflow-hidden border border-[#2C2C30] md:col-span-3">
              <SafeImage
                src="/images/gym-cardio.jpg"
                fallback="/images/gym-hero.jpg"
                alt="Cardio endurance line"
                className="h-64 w-full object-cover md:h-80"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST — Coaches + Member Results (labeled Demo Content) */}
      <section id="coaches" className="scroll-mt-14 border-b-2 border-[#232326] bg-[#121214] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="gym-reveal mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#D99A4E] uppercase">Coaches &amp; Results</p>
              <h2 className="font-gym-display mt-1 text-4xl font-bold tracking-wide uppercase sm:text-5xl">
                Real Coaching. Real Output.
              </h2>
            </div>
            <span className="border border-[#D99A4E]/40 bg-[#1A1611] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#D99A4E] uppercase">
              Sample Member Numbers · Demo Content
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Coaches */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {COACHES.map((coach) => (
                <article key={coach.name} className="group border border-[#2C2C30] bg-[#0C0C0D]">
                  <div className="aspect-[3/4] overflow-hidden border-b border-[#2C2C30]">
                    <SafeImage
                      src={coach.src}
                      fallback={coach.fallback}
                      alt={coach.name}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-gym-display text-2xl font-semibold tracking-wide text-[#F5F5F3] uppercase">
                      {coach.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#D99A4E]">{coach.role}</p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.1em] text-[#8E8E93] uppercase">
                      {coach.cert}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Member Reviews Column */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {DEMO_REVIEWS.map((rev) => (
                <article
                  key={rev.name}
                  className="border-l-2 border-[#D99A4E] bg-[#0C0C0D] p-5 shadow-[4px_4px_0_#000]"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-gym-display text-xl font-bold tracking-wide text-[#D99A4E] uppercase tabular-nums">
                      {rev.metric}
                    </p>
                    <span className="font-mono text-[10px] tracking-[0.12em] text-[#8E8E93] uppercase">
                      Demo
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#D4D4D8]">“{rev.quote}”</p>
                  <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[#9A9AA0] uppercase">
                    {rev.name} · {rev.tag}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING — Sharp dark tabular comparison matrix */}
      <section id="rates" className="scroll-mt-14 border-b-2 border-[#232326] bg-[#0C0C0D] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="gym-reveal">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#D99A4E] uppercase">Membership</p>
            <h2 className="font-gym-display mt-1 text-4xl font-bold tracking-wide uppercase sm:text-5xl">
              Club Rates
            </h2>
          </div>

          <div className="mt-10 hidden overflow-hidden border-2 border-[#28282A] md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#28282A] bg-[#141416]">
                  <th className="px-6 py-4 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8E8E93] uppercase">Plan</th>
                  <th className="border-l border-[#28282A] px-6 py-4 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8E8E93] uppercase">Total Fee</th>
                  <th className="border-l border-[#28282A] px-6 py-4 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8E8E93] uppercase">Effective Rate</th>
                  <th className="border-l border-[#28282A] px-6 py-4 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8E8E93] uppercase">PT Intro</th>
                  <th className="border-l border-[#28282A] px-6 py-4 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8E8E93] uppercase">Freeze</th>
                  <th className="border-l border-[#28282A] px-6 py-4 text-right font-mono text-[10px] font-semibold tracking-[0.16em] text-[#8E8E93] uppercase">Join</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#28282A]">
                {PLANS.map((plan) => (
                  <tr key={plan.name} className={plan.featured ? 'bg-[#191510]' : 'bg-[#0C0C0D]'}>
                    <td className="px-6 py-5">
                      <span className="font-gym-display text-2xl font-semibold tracking-wide uppercase">{plan.name}</span>
                      {plan.featured && (
                        <span className="ml-3 bg-[#D99A4E] px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] text-[#0C0C0D] uppercase">
                          Popular
                        </span>
                      )}
                    </td>
                    <td className="border-l border-[#28282A] px-6 py-5 font-gym-display text-2xl tabular-nums">{plan.price}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-sm text-[#A0A0A4] tabular-nums">{plan.rate}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-sm text-[#D4D4D8]">{plan.pt}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-sm text-[#D4D4D8]">{plan.freeze}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-right">
                      <a
                        href={buildWhatsAppUrl(`Hello D7 Gym, I want to join the ${plan.name} plan (${plan.price}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-block px-4 py-2 font-gym-display text-xs font-bold tracking-[0.14em] uppercase transition-colors ${
                          plan.featured
                            ? 'bg-[#D99A4E] text-[#0C0C0D] hover:bg-[#E4A85E]'
                            : 'border border-[#46464C] text-[#F5F5F3] hover:border-[#F5F5F3]'
                        }`}
                      >
                        Join →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 divide-y divide-[#28282A] border-2 border-[#28282A] md:hidden">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`p-5 ${plan.featured ? 'bg-[#191510]' : 'bg-[#0C0C0D]'}`}>
                <div className="flex items-baseline justify-between">
                  <span className="font-gym-display text-2xl font-semibold tracking-wide uppercase">
                    {plan.name} {plan.featured && <span className="text-xs text-[#D99A4E]">· Popular</span>}
                  </span>
                  <span className="font-gym-display text-2xl tabular-nums">{plan.price}</span>
                </div>
                <p className="mt-2 text-xs text-[#A0A0A4]">
                  {plan.rate} · PT: {plan.pt} · Freeze: {plan.freeze}
                </p>
                <a
                  href={buildWhatsAppUrl(`Hello D7 Gym, I want to join the ${plan.name} plan (${plan.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4 block w-full py-2.5 text-center font-gym-display text-xs font-bold tracking-[0.14em] uppercase ${
                    plan.featured ? 'bg-[#D99A4E] text-[#0C0C0D]' : 'border border-[#46464C] text-[#F5F5F3]'
                  }`}
                >
                  Join {plan.name} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + TRIAL INTAKE SLIP */}
      <section id="faq" className="gym-rubber-tile scroll-mt-14 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* FAQ Accordion */}
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#D99A4E] uppercase">FAQ</p>
            <h2 className="font-gym-display mt-1 text-4xl font-bold tracking-wide uppercase">
              Before You Walk In
            </h2>

            <div className="mt-7 divide-y divide-[#2C2C30] border-2 border-[#2C2C30] bg-[#0C0C0D]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#141416]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[11px] font-semibold text-[#D99A4E]">
                          0{idx + 1}
                        </span>
                        <span className="font-gym-display text-lg font-medium tracking-wide uppercase">
                          {item.q}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#D99A4E] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#232326] bg-[#121214] px-5 py-4 text-sm leading-relaxed text-[#C4C4C8]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Trial Booking Form */}
          <div id="trial" className="scroll-mt-20 lg:col-span-6">
            <form
              onSubmit={handleBooking}
              className="border-2 border-[#D99A4E]/60 bg-[#0C0C0D] p-6 shadow-[6px_6px_0_#000] sm:p-8"
            >
              <p className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#D99A4E] uppercase">
                Free Guided Session
              </p>
              <h2 className="font-gym-display mt-1 text-4xl font-bold tracking-wide uppercase">
                Book Your Trial Slot
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <label htmlFor="gym-name" className="block font-mono text-[10px] tracking-[0.16em] text-[#9A9AA0] uppercase">
                    Full Name
                  </label>
                  <input
                    id="gym-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full border-2 border-[#2C2C30] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F3] placeholder-[#68686E] focus:border-[#D99A4E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="gym-phone" className="block font-mono text-[10px] tracking-[0.16em] text-[#9A9AA0] uppercase">
                    WhatsApp Number
                  </label>
                  <input
                    id="gym-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full border-2 border-[#2C2C30] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F3] placeholder-[#68686E] focus:border-[#D99A4E] focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block font-mono text-[10px] tracking-[0.16em] text-[#9A9AA0] uppercase">
                    Primary Goal
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {GOALS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGoal(g)}
                        className={`border-2 py-2 font-gym-display text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                          goal === g
                            ? 'border-[#D99A4E] bg-[#D99A4E] text-[#0C0C0D]'
                            : 'border-[#2C2C30] bg-[#141416] text-[#C4C4C8] hover:border-[#5C5C64]'
                        }`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="gym-slot" className="block font-mono text-[10px] tracking-[0.16em] text-[#9A9AA0] uppercase">
                    Preferred Batch
                  </label>
                  <select
                    id="gym-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="mt-1.5 w-full border-2 border-[#2C2C30] bg-[#141416] px-3.5 py-2.5 text-sm text-[#F5F5F3] focus:border-[#D99A4E] focus:outline-none"
                  >
                    <option>Morning (6:00 – 9:00 AM)</option>
                    <option>Midday (10:00 AM – 4:00 PM)</option>
                    <option>Evening (6:00 – 9:00 PM)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D99A4E] py-3.5 font-gym-display text-sm font-bold tracking-[0.16em] text-[#0C0C0D] uppercase transition-colors hover:bg-[#E4A85E]"
                >
                  Confirm Trial On WhatsApp →
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* OVERSIZED HOURS FOOTER */}
      <footer className="border-t-2 border-[#D99A4E] bg-[#080809] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#D99A4E] uppercase">
              Daily Floor Hours
            </p>
            <p className="font-gym-display mt-1 text-5xl font-bold tracking-tight text-[#F5F5F3] uppercase sm:text-6xl">
              05 AM — 10 PM
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 md:items-end">
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-[0.14em] text-[#F5F5F3] underline underline-offset-4 hover:text-[#D99A4E]"
            >
              WhatsApp · +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}
            </a>
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#8E8E93] uppercase">
              D7 Gym · Demo Showcase (Sample Rates &amp; Reviews)
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
