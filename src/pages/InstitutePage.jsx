import { useState } from 'react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const COURSES = [
  { name: 'Python Full Stack', duration: '4 Months', schedule: 'Mon–Fri · 10 AM / 6 PM', mode: 'Classroom + Lab', fee: '₹24,000' },
  { name: 'Data Analytics', duration: '3 Months', schedule: 'Mon–Fri · 7 AM / Weekend', mode: 'Classroom + Lab', fee: '₹18,000' },
  { name: 'Spoken English', duration: '2 Months', schedule: 'Mon–Sat · Small Group', mode: 'In-Person', fee: '₹7,500' },
  { name: 'TNPSC & Aptitude', duration: '3 Months', schedule: 'Weekday / Sunday Mock', mode: 'In-Person', fee: '₹9,000' },
];

const COLLAGE = [
  { src: '/images/institute-hero.jpg', fallback: '/images/photos/academy-class-1.jpg', alt: 'Classroom training session at D7 Academy' },
  { src: '/images/photos/academy-class-1.jpg', fallback: '/images/institute-hero.jpg', alt: 'Students collaborating with mentor on laptop' },
  { src: '/images/photos/academy-class-2.jpg', fallback: '/images/institute-hero.jpg', alt: 'Student working on coding project' },
  { src: '/images/photos/interiors-office.jpg', fallback: '/images/institute-hero.jpg', alt: 'Modern technology workspace and seminar room' },
];

const ALUMNI = [
  {
    name: 'Priyadharshini S.',
    role: 'Junior Python Developer · Batch 2025',
    quote: 'Daily lab reviews and mock interviews gave me the clarity to clear my first technical round within six weeks of finishing the batch.',
    src: '/images/photos/academy-class-2.jpg',
    fallback: '/images/institute-hero.jpg',
  },
  {
    name: 'Harpreet & Karthik Batch',
    role: 'Data Analytics Cohort · Batch 2025',
    quote: 'Coming from a non-IT background, the step-by-step SQL and Power BI exercises made dashboards practical from week one.',
    src: '/images/photos/academy-class-1.jpg',
    fallback: '/images/institute-hero.jpg',
  },
];

export default function InstitutePage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(COURSES[0].name);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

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
    <div className="font-academy-sans min-h-screen bg-[#FFFFFF] text-[#1A202C]">
      {/* BOXED ACADEMIC TOP UTILITY BAR */}
      <div className="bg-[#0F223D] text-[#E5EBF3]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] tracking-wide sm:px-6 lg:px-8">
          <span>Main Campus · Career &amp; Competitive Coaching</span>
          <span>Mon – Sat: 8:30 AM – 8:00 PM · Admissions Desk: +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}</span>
        </div>
      </div>

      {/* CLEAN WHITE ACADEMIC HEADER with bottom gold rule */}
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
            <a href="#alumni" className="hidden text-sm font-medium text-[#334155] hover:text-[#0F223D] sm:inline">Alumni</a>
            <a
              href="#enquiry"
              className="border border-[#0F223D] bg-[#0F223D] px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#19355D]"
            >
              Enquire
            </a>
          </nav>
        </div>
      </header>

      {/* LEFT-HEAVY ACADEMIC HERO + 2x2 STUDENT PHOTO COLLAGE */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="border-l-2 border-[#B59451] pl-3 text-xs font-semibold tracking-[0.14em] text-[#0F223D] uppercase">
              Est. 2018 · Career &amp; Competitive Coaching
            </p>
            <h1 className="font-academy-serif mt-5 text-3xl leading-[1.22] font-bold text-[#0F223D] sm:text-4xl lg:text-[2.75rem]">
              Structured classroom training for lasting careers.
            </h1>
            <p className="mt-5 text-base leading-[1.75] text-[#475569]">
              Small in-person cohorts led by practising software engineers,
              analysts, and exam mentors. Maximum 20 learners per batch with
              dedicated practical lab hours every day.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#enquiry"
                className="bg-[#0F223D] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#19355D]"
              >
                Request Next Batch Schedule
              </a>
              <a href="#programs" className="text-sm font-semibold text-[#0F223D] underline decoration-[#B59451] underline-offset-4">
                Browse syllabus &amp; fees
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {COLLAGE.map((img, i) => (
              <div
                key={i}
                className="aspect-[4/3] overflow-hidden border border-[#D8DDE6] bg-[#F1F5F9]"
              >
                <SafeImage
                  src={img.src}
                  fallback={img.fallback}
                  alt={img.alt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  style={i === 1 ? { objectPosition: '50% 35%' } : i === 2 ? { objectPosition: '50% 15%' } : undefined}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BORDERED SYLLABUS / BATCH SCHEDULE TABLE */}
      <section id="programs" className="scroll-mt-12 border-t border-[#D8DDE6] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Academic Calendar</p>
              <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
                Programs &amp; Batch Schedule
              </h2>
            </div>
            <p className="text-xs text-[#64748B]">New cohorts commence on the first Monday of every month.</p>
          </div>

          <div className="hidden overflow-hidden border border-[#CBD5E1] bg-white md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-[#0F223D] bg-[#EEF2F6]">
                  <th className="px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Program</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Duration</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Schedule</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-xs font-bold tracking-wider text-[#0F223D] uppercase">Tuition</th>
                  <th className="border-l border-[#CBD5E1] px-5 py-3.5 text-right text-xs font-bold tracking-wider text-[#0F223D] uppercase">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#CBD5E1]">
                {COURSES.map((c) => (
                  <tr key={c.name} className="hover:bg-[#F8FAFC]">
                    <td className="px-5 py-4 font-academy-serif text-base font-bold text-[#0F223D]">{c.name}</td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4 text-sm text-[#334155]">{c.duration}</td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4 text-sm text-[#475569]">{c.schedule}</td>
                    <td className="border-l border-[#CBD5E1] px-5 py-4 text-sm font-semibold text-[#0F223D] tabular-nums">{c.fee}</td>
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
                <p className="mt-1 text-xs text-[#475569]">{c.duration} · {c.schedule}</p>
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

      {/* ALUMNI / PLACEMENT PHOTO STRIP */}
      <section id="alumni" className="scroll-mt-12 border-t border-[#D8DDE6] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Student Outcomes</p>
          <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
            Recent Alumni Placements
          </h2>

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
                <div className="flex flex-col justify-center p-5 sm:col-span-7">
                  <p className="text-sm leading-relaxed text-[#334155] italic">“{person.quote}”</p>
                  <p className="font-academy-serif mt-4 text-sm font-bold text-[#0F223D]">{person.name}</p>
                  <p className="text-xs text-[#64748B]">{person.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAL BOXED ENQUIRY FORM */}
      <section id="enquiry" className="scroll-mt-12 border-t-2 border-[#0F223D] bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#B59451] uppercase">Admissions Office</p>
            <h2 className="font-academy-serif mt-1 text-2xl font-bold text-[#0F223D] sm:text-3xl">
              Course Enquiry Form
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5 border border-[#CBD5E1] bg-white p-6 sm:p-8" noValidate>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ac-name" className="block text-xs font-bold tracking-wider text-[#0F223D] uppercase">Full Name</label>
                <input
                  id="ac-name"
                  type="text"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (error) setError(''); }}
                  placeholder="Priya Sundaram"
                  className="mt-1.5 w-full border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#0F223D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="ac-phone" className="block text-xs font-bold tracking-wider text-[#0F223D] uppercase">Phone Number</label>
                <input
                  id="ac-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }}
                  placeholder="98765 43210"
                  className="mt-1.5 w-full border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#0F223D] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="ac-course" className="block text-xs font-bold tracking-wider text-[#0F223D] uppercase">Program</label>
              <select
                id="ac-course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="mt-1.5 w-full border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm focus:border-[#0F223D] focus:outline-none"
              >
                {COURSES.map((c) => <option key={c.name} value={c.name}>{c.name} — {c.duration} ({c.fee})</option>)}
              </select>
            </div>
            {error && <p role="alert" className="text-xs font-semibold text-[#991B1B]">{error}</p>}
            <button type="submit" className="w-full cursor-pointer bg-[#0F223D] py-3 text-sm font-semibold tracking-wider text-white uppercase hover:bg-[#19355D]">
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
      </section>

      <footer className="bg-[#0F223D] px-4 py-6 text-center text-xs text-[#CBD5E1]">
        D7 Academy · Main Campus · Mon – Sat, 8:30 AM – 8:00 PM
      </footer>
    </div>
  );
}
