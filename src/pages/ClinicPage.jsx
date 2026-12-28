import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ShieldCheck, Clock, Sparkles, HeartHandshake } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const ClinicToothScene = lazy(() => import('../components/three/ClinicToothScene'));

const TREATMENTS = [
  {
    name: 'General Checkup & Care Plan',
    fee: '₹500',
    duration: '30 mins',
    desc: 'Thorough oral exam, gum health charting, and honest written treatment guidance.',
    src: '/images/photos/clinic-checkup.jpg',
    fallback: '/images/clinic-hero.jpg',
  },
  {
    name: 'Teeth Cleaning & Polishing',
    fee: '₹1,200',
    duration: '45 mins',
    desc: 'Gentle ultrasonic scaling and stain polishing in a calm, quiet treatment suite.',
    src: '/images/photos/clinic-cleaning.jpg',
    fallback: '/images/clinic-hero.jpg',
  },
  {
    name: 'Root Canal & Restoration',
    fee: 'From ₹3,500',
    duration: '60 mins',
    desc: 'Pain-managed endodontic treatment with modern rotary tools and digital imaging.',
    src: '/images/clinic-hero.jpg',
    fallback: '/images/photos/clinic-checkup.jpg',
  },
];

const FEE_LIST = [
  { item: 'Routine Consultation & Digital Charting', fee: '₹500', note: '30 min' },
  { item: 'Ultrasonic Scaling & Gentle Polishing', fee: '₹1,200', note: '45 min' },
  { item: 'Tooth-Coloured Composite Filling', fee: '₹1,100 – ₹1,800', note: 'Per tooth' },
  { item: 'Single-Sitting Root Canal Therapy', fee: 'From ₹3,500', note: 'Rotary system' },
  { item: 'Kids Preventive Fluoride Check', fee: '₹700', note: 'Ages 4–14' },
];

const DOCTORS = [
  {
    name: 'Dr. Meenakshi Iyer',
    qual: 'MDS — Endodontics & Conservative Dentistry',
    exp: '12 years experience · Registered Dental Council',
    bio: 'Known for unhurried consultations and gentle, pain-managed root canal therapy for anxious patients and families.',
    src: '/images/photos/clinic-doc-1.jpg',
    fallback: '/images/clinic-hero.jpg',
  },
  {
    name: 'Dr. Raghav Krishnan',
    qual: 'BDS — General & Preventive Dentistry',
    exp: '8 years experience · Family & Pediatric Care',
    bio: 'Leads routine checkups, ultrasonic cleanings, kids first visits, and long-term preventive oral care plans.',
    src: '/images/photos/clinic-doc-2.jpg',
    fallback: '/images/clinic-hero.jpg',
  },
];

const DEMO_STORIES = [
  {
    patient: 'Divya S.',
    visit: 'Root Canal Care',
    quote: 'I put off seeing a dentist for three years out of fear. Here every step was explained softly before starting.',
  },
  {
    patient: 'Arvind P.',
    visit: 'Family Checkup',
    quote: 'Zero pushy add-ons. They told me honestly which tooth could wait and gave a neat printed fee sheet.',
  },
  {
    patient: 'Meera R.',
    visit: 'Kids Visit',
    quote: 'Spotless, quiet rooms and no harsh clinic smell. My six-year-old walked out smiling.',
  },
];

const FAQS = [
  {
    q: 'Are root canal appointments really gentle?',
    a: 'Yes. We use topical numbing gel before local anaesthesia and modern rotary instruments so most visits feel calm and unhurried.',
  },
  {
    q: 'How do you sterilize instruments?',
    a: 'Every hand instrument goes through ultrasonic cleansing, sealed pouching, and a Class-B autoclave cycle before each patient.',
  },
  {
    q: 'Do you welcome children and first-time visits?',
    a: 'Yes, we schedule slower 30-minute introduction visits for kids so they feel safe sitting in the chair.',
  },
  {
    q: 'Can I confirm fees before treatment starts?',
    a: 'Always. You receive a clear written estimate after the checkup, with no surprise add-ons.',
  },
];

const SLOTS = ['09:30 AM', '11:00 AM', '12:30 PM', '04:00 PM', '05:30 PM', '07:00 PM'];

export default function ClinicPage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);

  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [quickService, setQuickService] = useState(TREATMENTS[0].name);
  const [quickDate, setQuickDate] = useState('');

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(TREATMENTS[0].name);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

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
        scrub: 0.6,
        onUpdate: (self) => setScrollProgress(self.progress),
      });

      if (!webglState.reducedMotion) {
        gsap.utils.toArray('.clinic-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'sine.out',
              scrollTrigger: { trigger: el, start: 'top 90%', once: true },
            }
          );
        });
      }
    }, pageRef);
    return () => ctx.revert();
  }, [webglState.reducedMotion]);

  const jumpToForm = (chosenService, chosenDate) => {
    if (chosenService) setService(chosenService);
    if (chosenDate) setDate(chosenDate);
    setSubmittedUrl('');
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName.trim()) return setError('Please enter patient name.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit phone number.');
    if (!date) return setError('Please pick a preferred date.');
    setError('');
    const url = buildWhatsAppUrl(
      `Hello D7 Clinic, I would like to book an appointment.\nPatient: ${patientName.trim()}\nPhone: ${phone.trim()}\nTreatment: ${service}\nDate: ${date}\nTime Slot: ${slot}`
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div ref={pageRef} className="font-clinic-sans min-h-screen bg-[#F8FBFA] text-[#334155]">
      {/* SPACIOUS LEFT-LOGO / CENTER-LINKS / SOFT PILL NAV */}
      <header className="border-b border-[#DCE8E6] bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E6F3F1] text-xs font-semibold text-[#134E4A]">
              D7
            </span>
            <span className="font-clinic-serif text-2xl text-[#134E4A]">D7 Clinic</span>
          </div>

          <nav aria-label="Clinic navigation" className="hidden items-center gap-7 text-xs font-medium text-[#475569] md:flex">
            <a href="#treatments" className="transition-colors hover:text-[#134E4A]">Treatments</a>
            <a href="#doctors" className="transition-colors hover:text-[#134E4A]">Doctors</a>
            <a href="#fees" className="transition-colors hover:text-[#134E4A]">Fee Guide</a>
            <a href="#faq" className="transition-colors hover:text-[#134E4A]">FAQ</a>
          </nav>

          <a
            href="#booking"
            className="rounded-full border border-[#134E4A] bg-[#F2F8F7] px-4 py-1.5 text-xs font-semibold whitespace-nowrap text-[#134E4A] transition-colors hover:bg-[#134E4A] hover:text-white"
          >
            Book Visit
          </a>
        </div>
      </header>

      {/* CALM CENTERED VERTICAL HERO — 3D Glossy Porcelain Tooth */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="clinic-porcelain-bg relative overflow-hidden px-4 pt-5 pb-7 sm:px-6 sm:pt-7 sm:pb-9 lg:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#CFE2DF] bg-white px-3.5 py-1 text-[11px] font-medium tracking-[0.12em] text-[#134E4A] uppercase">
            <Sparkles className="h-3 w-3" /> Dental &amp; Family Wellness Sanctuary
          </span>

          <h1 className="font-clinic-serif mt-3 text-4xl leading-[1.06] font-normal text-[#102A28] sm:text-5xl">
            Gentle dentistry, zero rush.
          </h1>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#475569]">
            Calm treatment rooms, honest written estimates, and painless care designed
            so every visit feels quiet and reassuring.
          </p>
        </div>

        {/* Center Floating 3D Solid White Enamel Tooth */}
        <div className="relative mx-auto mt-1 h-[215px] w-full max-w-lg sm:h-[235px] lg:h-[240px]">
          {webglState.canRender ? (
            <WebGLBoundary
              fallback={
                <SafeImage
                  src="/images/clinic-hero.jpg"
                  fallback="/images/photos/clinic-checkup.jpg"
                  alt="Calm dental sanctuary at D7 Clinic"
                  className="h-full w-full rounded-3xl border border-[#DCE8E6] object-cover"
                />
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#DCE8E6] bg-white/60 text-xs text-[#64748B]">
                    Preparing calm view…
                  </div>
                }
              >
                <ClinicToothScene scrollProgress={scrollProgress} active={heroVisible} />
              </Suspense>
            </WebGLBoundary>
          ) : (
            <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#DCE8E6] bg-white">
              <SafeImage
                src="/images/clinic-hero.jpg"
                fallback="/images/photos/clinic-checkup.jpg"
                alt="Calm dental sanctuary reception"
                loading="eager"
                className="h-full w-full object-cover"
              />
              <span className="absolute right-3 bottom-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-medium text-[#134E4A]">
                Calm Reception View
              </span>
            </div>
          )}
        </div>

        {/* Soft Rounded Appointment Quick-Bar */}
        <div className="relative z-10 mx-auto mt-2 max-w-4xl rounded-2xl border border-[#DCE8E6] bg-white p-4 shadow-[0_12px_36px_-22px_rgba(19,78,74,0.22)] sm:p-5">
          <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-12">
            <div className="sm:col-span-5">
              <label htmlFor="qk-srv" className="block text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">
                Treatment
              </label>
              <select
                id="qk-srv"
                value={quickService}
                onChange={(e) => setQuickService(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#D4E2DF] bg-[#F8FBFA] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#134E4A] focus:outline-none"
              >
                {TREATMENTS.map((t) => (
                  <option key={t.name} value={t.name}>
                    {t.name} ({t.fee})
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-4">
              <label htmlFor="qk-date" className="block text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">
                Preferred Date
              </label>
              <input
                id="qk-date"
                type="date"
                value={quickDate}
                onChange={(e) => setQuickDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#D4E2DF] bg-[#F8FBFA] px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#134E4A] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={() => jumpToForm(quickService, quickDate)}
                className="w-full cursor-pointer rounded-full bg-[#134E4A] px-5 py-2.5 text-xs font-semibold tracking-[0.08em] text-white transition-colors hover:bg-[#0F3F3C]"
              >
                Check Slots →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SOFT REASSURANCE STRIP (Demo Content labeled) */}
      <section className="border-y border-[#DCE8E6] bg-white py-9">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5F3] text-[#134E4A]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#102A28]">Class-B Sterile</p>
                <p className="text-xs text-[#64748B]">Sealed pouch autoclaved</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5F3] text-[#134E4A]">
                <Clock className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#102A28]">Zero Wait Slots</p>
                <p className="text-xs text-[#64748B]">15-min buffer per patient</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5F3] text-[#134E4A]">
                <HeartHandshake className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#102A28]">Honest Estimates</p>
                <p className="text-xs text-[#64748B]">Written plan upfront</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF5F3] text-[#134E4A]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#102A28]">4.9 / 5 Care*</p>
                <p className="text-xs text-[#64748B]">*Sample demo metric</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-COLUMN ROUNDED TREATMENT CARDS */}
      <section id="treatments" className="scroll-mt-8 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="clinic-reveal mx-auto max-w-xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">
            Care Services
          </p>
          <h2 className="font-clinic-serif mt-2 text-3xl text-[#102A28] sm:text-4xl">
            Thoughtful, gentle treatments
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TREATMENTS.map((item) => (
            <article
              key={item.name}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE8E6] bg-white transition-colors hover:border-[#9CC3BD]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EEF5F4]">
                <SafeImage
                  src={item.src}
                  fallback={item.fallback}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#F1F8F7] px-3 py-1 text-[11px] font-medium text-[#475569]">
                    {item.duration}
                  </span>
                  <span className="text-sm font-semibold text-[#134E4A] tabular-nums">{item.fee}</span>
                </div>
                <h3 className="font-clinic-serif mt-3 text-xl text-[#102A28]">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                <button
                  type="button"
                  onClick={() => jumpToForm(item.name)}
                  className="mt-5 w-fit cursor-pointer rounded-full border border-[#CBE0DC] px-4 py-1.5 text-xs font-semibold text-[#134E4A] transition-colors hover:bg-[#134E4A] hover:text-white"
                >
                  Book Consultation →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SANCTUARY GALLERY — Calm 3-photo rounded tour */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="clinic-reveal mb-7 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">
                Inside The Clinic
              </p>
              <h2 className="font-clinic-serif mt-1 text-3xl text-[#102A28]">
                A quiet, sunlit space
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">Reception · Hygiene Suite · Consultation Room</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { src: '/images/clinic-hero.jpg', label: 'Calm Reception Lounge' },
              { src: '/images/photos/clinic-checkup.jpg', label: 'Gentle Checkup Suite' },
              { src: '/images/photos/clinic-cleaning.jpg', label: 'Ultrasonic Care Bay' },
            ].map((img) => (
              <figure key={img.label} className="overflow-hidden rounded-2xl border border-[#DCE8E6] bg-[#F8FBFA]">
                <SafeImage
                  src={img.src}
                  fallback="/images/clinic-hero.jpg"
                  alt={img.label}
                  className="aspect-[16/11] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-medium text-[#475569]">
                  {img.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS & PATIENT STORIES (Demo Content labeled) */}
      <section id="doctors" className="scroll-mt-8 border-t border-[#DCE8E6] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="clinic-reveal text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">
              Practitioners
            </p>
            <h2 className="font-clinic-serif mt-2 text-3xl text-[#102A28] sm:text-4xl">
              Meet your doctors
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doc) => (
              <article
                key={doc.name}
                className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE8E6] bg-white sm:grid-cols-12"
              >
                <div className="aspect-[3/4] overflow-hidden sm:col-span-5 sm:aspect-auto">
                  <SafeImage
                    src={doc.src}
                    fallback={doc.fallback}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-7">
                  <h3 className="font-clinic-serif text-2xl text-[#102A28]">{doc.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#134E4A]">{doc.qual}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{doc.exp}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{doc.bio}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Patient Stories */}
          <div className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-clinic-serif text-2xl text-[#102A28]">Patient notes</h3>
              <span className="rounded-full bg-[#EAF5F3] px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-[#134E4A] uppercase">
                Sample Reviews · Demo Content
              </span>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {DEMO_STORIES.map((story) => (
                <blockquote
                  key={story.patient}
                  className="rounded-2xl border border-[#DCE8E6] bg-white p-5"
                >
                  <p className="text-sm leading-relaxed text-[#334155]">“{story.quote}”</p>
                  <footer className="mt-4 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#102A28]">{story.patient}</span>
                    <span className="text-[#64748B]">{story.visit}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRANSPARENT FEE GUIDE + FAQ */}
      <section id="fees" className="scroll-mt-8 border-t border-[#DCE8E6] bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">
              Fee Guide
            </p>
            <h2 className="font-clinic-serif mt-2 text-3xl text-[#102A28]">
              Clear upfront fees
            </h2>
            <p className="mt-2 text-sm text-[#64748B]">
              Final estimates are always confirmed in writing before any procedure.
            </p>

            <div className="mt-6 space-y-3">
              {FEE_LIST.map((row) => (
                <div
                  key={row.item}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#E2ECEA] bg-[#F8FBFA] px-5 py-3.5"
                >
                  <div>
                    <p className="text-sm font-medium text-[#102A28]">{row.item}</p>
                    <p className="text-xs text-[#64748B]">{row.note}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#134E4A] tabular-nums shadow-xs">
                    {row.fee}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div id="faq" className="scroll-mt-8 lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">
              Questions
            </p>
            <h2 className="font-clinic-serif mt-2 text-3xl text-[#102A28]">
              Calm answers before your visit
            </h2>

            <div className="mt-6 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className="overflow-hidden rounded-2xl border border-[#DCE8E6] bg-[#F8FBFA]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                    >
                      <span className="text-sm font-semibold text-[#102A28]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#134E4A] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E2ECEA] bg-white px-5 py-4 text-sm leading-relaxed text-[#475569]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN ROUNDED SLOT BOOKING FORM */}
      <section id="booking" className="clinic-porcelain-bg scroll-mt-8 border-t border-[#DCE8E6] py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">
              Appointments
            </p>
            <h2 className="font-clinic-serif mt-2 text-3xl text-[#102A28] sm:text-4xl">
              Schedule your visit
            </h2>
            <p className="mt-2 text-xs text-[#64748B]">
              Mon – Sat: 9:00 AM – 8:30 PM · By calm scheduled slots
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-5 rounded-3xl border border-[#DCE8E6] bg-white p-6 shadow-[0_14px_40px_-24px_rgba(19,78,74,0.2)] sm:p-8"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cl-name" className="block text-xs font-medium text-[#334155]">
                  Patient Name
                </label>
                <input
                  id="cl-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => {
                    setPatientName(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Lakshmi Narayanan"
                  className="mt-1.5 w-full rounded-xl border border-[#CBD9D6] bg-[#F8FBFA] px-3.5 py-2.5 text-sm focus:border-[#134E4A] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="cl-phone" className="block text-xs font-medium text-[#334155]">
                  Phone Number
                </label>
                <input
                  id="cl-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="98765 43210"
                  className="mt-1.5 w-full rounded-xl border border-[#CBD9D6] bg-[#F8FBFA] px-3.5 py-2.5 text-sm focus:border-[#134E4A] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cl-srv" className="block text-xs font-medium text-[#334155]">
                  Treatment
                </label>
                <select
                  id="cl-srv"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 h-[42px] w-full truncate rounded-xl border border-[#CBD9D6] bg-[#F8FBFA] px-3.5 text-sm focus:border-[#134E4A] focus:bg-white focus:outline-none"
                >
                  {TREATMENTS.map((t) => (
                    <option key={t.name} value={t.name}>
                      {t.name} ({t.fee})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="cl-date" className="block text-xs font-medium text-[#334155]">
                  Preferred Date
                </label>
                <input
                  id="cl-date"
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    if (error) setError('');
                  }}
                  className="mt-1.5 h-[42px] w-full rounded-xl border border-[#CBD9D6] bg-[#F8FBFA] px-3.5 text-sm focus:border-[#134E4A] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-[#334155]">Preferred Time Slot</p>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {SLOTS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    className={`cursor-pointer rounded-full border py-2 text-xs font-medium transition-colors ${
                      slot === s
                        ? 'border-[#134E4A] bg-[#134E4A] text-white'
                        : 'border-[#D1DFDC] bg-[#F8FBFA] text-[#334155] hover:border-[#134E4A]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#991B1B]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#134E4A] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0F3F3C]"
            >
              Confirm Appointment on WhatsApp
            </button>

            {submittedUrl && (
              <div role="status" className="rounded-xl bg-[#EAF5F3] px-4 py-3 text-xs text-[#134E4A]">
                Prepared for WhatsApp:{' '}
                <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Open WhatsApp confirmation →
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* AIRY PORCELAIN TWO-COLUMN FOOTER */}
      <footer className="border-t border-[#DCE8E6] bg-white px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-clinic-serif text-2xl text-[#134E4A]">D7 Clinic</p>
            <p className="mt-1 text-xs text-[#64748B]">
              Mon – Sat · 9:00 AM – 8:30 PM · Dental &amp; Family Wellness Care
            </p>
          </div>
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <a
              href={buildWhatsAppUrl('Hello D7 Clinic, I have a question about an appointment.')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#134E4A] underline underline-offset-4"
            >
              WhatsApp · +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}
            </a>
            <p className="text-[11px] text-[#64748B]">
              Demo showcase — sample fees, reviews &amp; metrics
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
