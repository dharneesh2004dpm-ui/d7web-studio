import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const AcademyBookScene = lazy(() => import('../components/three/AcademyBookScene'));

const COURSES = [
  { name: 'Python Full Stack', duration: '4 Months', schedule: 'Mon–Fri · 10 AM / 6 PM', mode: 'Classroom + Lab', fee: '₹24,000', emi: '3 × ₹8,000' },
  { name: 'Data Analytics', duration: '3 Months', schedule: 'Mon–Fri · 7 AM / Weekend', mode: 'Classroom + Lab', fee: '₹18,000', emi: '2 × ₹9,000' },
  { name: 'Spoken English', duration: '2 Months', schedule: 'Mon–Sat · Small Group', mode: 'In-Person', fee: '₹7,500', emi: 'Full / 2 parts' },
  { name: 'TNPSC & Aptitude', duration: '3 Months', schedule: 'Weekday / Sunday Mock', mode: 'In-Person', fee: '₹9,000', emi: '2 × ₹4,500' },
];

const COLLAGE = [
  { src: '/images/institute-hero.jpg', fallback: '/images/photos/academy-class-1.jpg', alt: 'Classroom training session at D7 Academy', label: 'Main Lecture Hall', pos: '50% 45%' },
  { src: '/images/photos/academy-class-1.jpg', fallback: '/images/institute-hero.jpg', alt: 'Students collaborating with mentor on laptop', label: 'Small-Batch Mentorship', pos: '50% 25%' },
  { src: '/images/photos/academy-class-2.jpg', fallback: '/images/institute-hero.jpg', alt: 'Student working on coding project', label: 'Capstone Project Prep', pos: '50% 8%' },
];

const DEMO_COUNTERS = [
  { value: '20', label: 'Max Students / Batch' },
  { value: '92%*', label: 'Completion Rate' },
  { value: '6+', label: 'Years Teaching' },
  { value: '480+*', label: 'Sample Alumni Count' },
];

const ALUMNI = [
  {
    name: 'Priyadharshini S.',
    role: 'Junior Python Developer · Demo Cohort',
    quote: 'Daily lab reviews and mock interviews gave me the clarity to clear my first technical round within six weeks of finishing the batch.',
    src: '/images/photos/academy-class-2.jpg',
    fallback: '/images/institute-hero.jpg',
  },
  {
    name: 'Harpreet & Karthik Batch',
    role: 'Data Analytics Cohort · Demo Cohort',
    quote: 'Coming from a non-IT background, the step-by-step SQL and Power BI exercises made dashboards practical from week one.',
    src: '/images/photos/academy-class-1.jpg',
    fallback: '/images/institute-hero.jpg',
  },
];

const FAQS = [
  {
    q: 'Are weekend batches available for working professionals?',
    a: 'Yes. Data Analytics and TNPSC offer dedicated Saturday–Sunday cohorts with recorded revision notes.',
  },
  {
    q: 'Do you provide a course completion certificate?',
    a: 'Every learner who completes 80% attendance and the capstone project receives a graded D7 Academy certificate.',
  },
  {
    q: 'Can tuition fees be paid in installments?',
    a: 'Yes, 4-month and 3-month courses support zero-interest split installments at admission and mid-term.',
  },
  {
    q: 'What placement support is included?',
    a: 'We conduct weekly resume reviews, GitHub portfolio audits, and two live mock technical interviews per cohort.',
  },
];

export default function InstitutePage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);

  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(COURSES[0].name);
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
        scrub: 0.5,
        onUpdate: (self) => setScrollProgress(self.progress),
      });

      if (!webglState.reducedMotion) {
        gsap.utils.toArray('.academy-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power2.inOut',
              scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            }
          );
        });
      }
    }, pageRef);
    return () => ctx.revert();
  }, [webglState.reducedMotion]);

  const handleSelectCourse = (selected) => {
    setCourse(selected);
    setSubmittedUrl('');
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your full name.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit phone number.');
    setError('');
    const url = buildWhatsAppUrl(
      `Hello D7 Academy, my name is ${name.trim()}. I would like to enquire about the ${course} batch. Phone: ${phone.trim()}.`
    );
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div ref={pageRef} className="font-academy-sans min-h-screen bg-[#FFFFFF] text-[#1A202C]">
      {/* DOUBLE-TIER CLASSIC ACADEMIC MASTHEAD */}
      <div className="bg-[#0F223D] text-[#E5EBF3]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] tracking-wide sm:px-6 lg:px-8">
          <span>Main Campus · Career &amp; Competitive Coaching</span>
          <span>
            Mon – Sat: 8:30 AM – 8:00 PM · Admissions: +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}
          </span>
        </div>
      </div>

      <header className="border-b-2 border-[#B59451] bg-[#FFFFFF]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#0F223D] font-academy-serif text-xs font-bold text-[#0F223D]">
              D7
            </span>
            <span className="font-academy-serif text-lg font-bold tracking-tight whitespace-nowrap text-[#0F223D] sm:text-xl">
              D7 Academy
            </span>
          </div>
          <nav className="flex items-center gap-5 sm:gap-7">
            <a href="#programs" className="text-sm font-medium text-[#334155] hover:text-[#0F223D]">Programs</a>
            <a href="#campus" className="hidden text-sm font-medium text-[#334155] hover:text-[#0F223D] sm:inline">Campus</a>
            <a href="#alumni" className="hidden text-sm font-medium text-[#334155] hover:text-[#0F223D] md:inline">Alumni</a>
            <a href="#faq" className="hidden text-sm font-medium text-[#334155] hover:text-[#0F223D] md:inline">FAQ</a>
            <a
              href="#enquiry"
              className="border border-[#0F223D] bg-[#0F223D] px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#19355D]"
            >
              Enquire
            </a>
          </nav>
        </div>
      </header>

      {/* RULED-NOTEBOOK SPLIT COVER HERO + 3D OPEN BOOK */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="academy-ruled-paper relative border-b border-[#D8DDE6] py-6 sm:py-14 lg:py-18"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-5 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
          {/* Left: Gold-accented editorial cover headline */}
          <div className="lg:col-span-6">
            <p className="inline-block border-l-2 border-[#B59451] pl-3 text-xs font-bold tracking-[0.16em] text-[#0F223D] uppercase">
              Est. 2018 · Structured Classroom Training
            </p>
            <h1 className="font-academy-serif mt-5 text-3xl leading-[1.2] font-bold text-[#0F223D] sm:text-4xl lg:text-[2.85rem]">
              Practical skills, mentored in small batches.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-[1.75] text-[#475569]">
              Guided classroom cohorts led by practising engineers, analysts, and exam
              mentors. Maximum 20 learners per batch with daily hands-on lab hours.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#enquiry"
                className="border-b-2 border-[#B59451] bg-[#0F223D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#19355D]"
              >
                Request Next Batch Schedule
              </a>
              <a
                href="#programs"
                className="text-sm font-semibold text-[#0F223D] underline decoration-[#B59451] underline-offset-4"
              >
                Browse syllabus &amp; fees
              </a>
            </div>
          </div>

          {/* Right: 3D Hardcover Open Book with turning pages & lifting icons */}
          <div className="relative order-first h-[225px] w-full sm:h-[340px] lg:order-none lg:col-span-6 lg:h-[420px]">
            {webglState.canRender ? (
              <WebGLBoundary
                fallback={
                  <SafeImage
                    src="/images/institute-hero.jpg"
                    fallback="/images/photos/academy-class-1.jpg"
                    alt="D7 Academy classroom training"
                    className="h-full w-full border border-[#CBD5E1] object-cover"
                  />
                }
              >
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center border border-[#CBD5E1] bg-white/70 font-academy-serif text-xs text-[#0F223D]">
                      Opening syllabus volume…
                    </div>
                  }
                >
                  <AcademyBookScene scrollProgress={scrollProgress} active={heroVisible} />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <div className="relative h-full w-full overflow-hidden border-2 border-[#B59451] bg-white p-1.5">
                <SafeImage
                  src="/images/institute-hero.jpg"
                  fallback="/images/photos/academy-class-1.jpg"
                  alt="Classroom session at D7 Academy"
                  loading="eager"
                  className="h-full w-full object-cover"
                />
                <span className="absolute right-4 bottom-4 bg-[#0F223D]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F2D591] uppercase">
                  Static View
                </span>
              </div>
            )}

            <p className="pointer-events-none mt-1 text-center font-academy-serif text-[11px] text-[#64748B] italic lg:text-right">
              Scroll to turn pages &amp; lift modules
            </p>
          </div>
        </div>
      </section>

      {/* GOLD-BORDERED CERTIFICATE OUTCOME COUNTERS (Demo Content labeled) */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="academy-cert-border grid grid-cols-2 divide-x divide-y divide-[#E4DEC9] bg-white md:grid-cols-4 md:divide-y-0">
            {DEMO_COUNTERS.map((stat) => (
              <div key={stat.label} className="px-6 py-6 text-center">
                <p className="font-academy-serif text-3xl font-bold text-[#0F223D] tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-right text-[11px] text-[#64748B]">
            *Sample outcome figures shown for demo showcase purposes.
          </p>
        </div>
      </section>

      {/* BORDERED SYLLABUS / BATCH SCHEDULE & TUITION TABLE */}
      <section id="programs" className="scroll-mt-10 border-t border-[#D8DDE6] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="academy-reveal mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">
                Academic Calendar &amp; Tuition
              </p>
              <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
                Programs &amp; Batch Schedule
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">
              New cohorts commence on the first Monday of every month.
            </p>
          </div>

          <div className="hidden overflow-hidden border border-[#CBD5E1] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#0F223D] bg-[#EEF2F6]">
                  <th className="px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Program</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Duration</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Schedule</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Tuition / Split</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-right text-xs font-bold tracking-wider text-[#0F223D] uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CBD5E1]">
                {COURSES.map((c) => (
                  <tr key={c.name} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-4">
                      <p className="font-academy-serif text-base font-bold text-[#0F223D]">{c.name}</p>
                      <p className="text-xs text-[#64748B]">{c.mode}</p>
                    </td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4 text-sm text-[#334155]">{c.duration}</td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4 text-sm text-[#475569]">{c.schedule}</td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4">
                      <p className="text-sm font-bold text-[#0F223D] tabular-nums">{c.fee}</p>
                      <p className="text-[11px] text-[#64748B]">Installments: {c.emi}</p>
                    </td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleSelectCourse(c.name)}
                        className="cursor-pointer text-xs font-bold tracking-wider text-[#0F223D] uppercase underline decoration-[#B59451] underline-offset-4"
                      >
                        Enquire →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-[#CBD5E1] border border-[#CBD5E1] bg-white md:hidden">
            {COURSES.map((c) => (
              <div key={c.name} className="p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-academy-serif text-base font-bold text-[#0F223D]">{c.name}</h3>
                  <span className="text-sm font-bold text-[#0F223D] tabular-nums">{c.fee}</span>
                </div>
                <p className="mt-1 text-xs text-[#475569]">
                  {c.duration} · {c.schedule} · {c.emi}
                </p>
                <button
                  type="button"
                  onClick={() => handleSelectCourse(c.name)}
                  className="mt-2.5 cursor-pointer text-xs font-bold text-[#0F223D] uppercase underline decoration-[#B59451] underline-offset-4"
                >
                  Enquire →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMPUS & LAB GALLERY — 2x2 photo collage */}
      <section id="campus" className="scroll-mt-10 border-t border-[#D8DDE6] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="academy-reveal mb-8 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Campus &amp; Labs</p>
              <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
                Inside the classrooms
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">Dedicated Wi-Fi lab stations &amp; small seminar seating</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {COLLAGE.map((img, i) => (
              <figure key={i} className="overflow-hidden border border-[#CBD5E1] bg-[#F8FAFC]">
                <div className="aspect-[4/3] overflow-hidden bg-[#F1F5F9]">
                  <SafeImage
                    src={img.src}
                    fallback={img.fallback}
                    alt={img.alt}
                    style={{ objectPosition: img.pos }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="border-t border-[#CBD5E1] px-4 py-2.5 font-academy-serif text-xs font-bold text-[#0F223D]">
                  {img.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ALUMNI QUOTES (Demo Content labeled) */}
      <section id="alumni" className="scroll-mt-10 border-t border-[#D8DDE6] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Student Outcomes</p>
              <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
                Recent Alumni Notes
              </h2>
            </div>
            <span className="border border-[#B59451] bg-white px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#0F223D] uppercase">
              Sample Reviews · Demo Content
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ALUMNI.map((person) => (
              <article key={person.name} className="grid grid-cols-1 border border-[#D8DDE6] bg-white sm:grid-cols-12">
                <div className="aspect-[4/3] overflow-hidden sm:col-span-5 sm:aspect-auto">
                  <SafeImage
                    src={person.src}
                    fallback={person.fallback}
                    alt={person.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center border-t-2 border-[#B59451] p-5 sm:col-span-7 sm:border-t-0 sm:border-l-2">
                  <p className="text-sm leading-relaxed text-[#334155] italic">“{person.quote}”</p>
                  <p className="font-academy-serif mt-4 text-sm font-bold text-[#0F223D]">{person.name}</p>
                  <p className="text-xs text-[#64748B]">{person.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RULED-NOTEBOOK FAQ + BOXED ADMISSIONS FORM */}
      <section id="faq" className="academy-ruled-paper scroll-mt-10 border-t-2 border-[#0F223D] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Admissions FAQ</p>
            <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
              Frequently Asked Questions
            </h2>

            <div className="mt-6 divide-y divide-[#CBD5E1] border border-[#CBD5E1] bg-white">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC]"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-academy-serif text-xs font-bold text-[#B59451]">
                          Q{idx + 1}.
                        </span>
                        <span className="font-academy-serif text-sm font-bold text-[#0F223D]">
                          {item.q}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0F223D] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 text-sm leading-relaxed text-[#475569]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div id="enquiry" className="scroll-mt-14 lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="academy-cert-border space-y-5 bg-white p-6 sm:p-8"
              noValidate
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Admissions Office</p>
                <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D]">
                  Course Enquiry Form
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ac-name" className="block text-xs font-bold tracking-wider text-[#0F223D] uppercase">
                    Full Name
                  </label>
                  <input
                    id="ac-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Priya Sundaram"
                    className="mt-1.5 w-full border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#0F223D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="ac-phone" className="block text-xs font-bold tracking-wider text-[#0F223D] uppercase">
                    Phone Number
                  </label>
                  <input
                    id="ac-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="98765 43210"
                    className="mt-1.5 w-full border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#0F223D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ac-course" className="block text-xs font-bold tracking-wider text-[#0F223D] uppercase">
                  Program
                </label>
                <select
                  id="ac-course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm focus:border-[#0F223D] focus:outline-none"
                >
                  {COURSES.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name} — {c.duration} ({c.fee})
                    </option>
                  ))}
                </select>
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-[#991B1B]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full cursor-pointer border-b-2 border-[#B59451] bg-[#0F223D] py-3 text-sm font-semibold tracking-wider text-white uppercase hover:bg-[#19355D]"
              >
                Submit Enquiry via WhatsApp
              </button>

              {submittedUrl && (
                <div role="status" className="border-l-2 border-[#B59451] pl-3 text-xs text-[#0F223D]">
                  Ready for WhatsApp:{' '}
                  <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                    Open WhatsApp message →
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* NAVY 3-COLUMN ACADEMIC FOOTER */}
      <footer className="border-t-2 border-[#B59451] bg-[#0F223D] px-4 py-12 text-[#E5EBF3] sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <p className="font-academy-serif text-xl font-bold text-white">D7 Academy</p>
            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
              Small-batch classroom and lab coaching for software, analytics,
              languages, and competitive exams.
            </p>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#B59451] uppercase">Programs</p>
            <ul className="mt-2 space-y-1.5 text-xs text-[#CBD5E1]">
              {COURSES.map((c) => (
                <li key={c.name}>
                  <a href="#programs" className="hover:text-white">
                    {c.name} ({c.duration})
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.14em] text-[#B59451] uppercase">Admissions Desk</p>
            <p className="mt-2 text-xs text-[#CBD5E1]">Mon – Sat · 8:30 AM – 8:00 PM</p>
            <a
              href={buildWhatsAppUrl('Hello D7 Academy, I would like information about upcoming batches.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-[#F2D591] underline underline-offset-4"
            >
              WhatsApp · +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}
            </a>
            <p className="mt-3 text-[10px] text-[#94A3B8]">
              Demo showcase — sample fees, reviews &amp; outcome stats
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
