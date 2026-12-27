import { useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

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

const DOCTORS = [
  {
    name: 'Dr. Meenakshi Iyer',
    qual: 'MDS — Endodontics & Conservative Dentistry',
    exp: '12 years experience · TNDC Registered',
    bio: 'Known for gentle, unhurried consultations and transparent pain-free root canal therapy for families.',
    src: '/images/photos/clinic-doc-1.jpg',
    fallback: '/images/clinic-hero.jpg',
  },
  {
    name: 'Dr. Raghav Krishnan',
    qual: 'BDS — General & Preventive Dentistry',
    exp: '8 years experience · Formerly Apollo Dental',
    bio: 'Leads routine family checkups, ultrasonic cleanings, pediatric visits, and long-term preventive planning.',
    src: '/images/photos/clinic-doc-2.jpg',
    fallback: '/images/clinic-hero.jpg',
  },
];

const SLOTS = ['09:30 AM', '11:00 AM', '12:30 PM', '04:00 PM', '05:30 PM', '07:00 PM'];

export default function ClinicPage() {
  const [quickService, setQuickService] = useState(TREATMENTS[0].name);
  const [quickDate, setQuickDate] = useState('');

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(TREATMENTS[0].name);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState(SLOTS[0]);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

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
    <div className="font-clinic-sans min-h-screen bg-[#F8FAFA] text-[#334155]">
      {/* AIRY CENTERED HEADER */}
      <header className="border-b border-[#DCE5E5] bg-[#FFFFFF] py-5">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <span className="font-clinic-serif text-3xl text-[#134E4A]">D7 Clinic</span>
          <nav aria-label="Clinic navigation" className="mt-3 flex items-center justify-center gap-6 text-xs font-medium tracking-[0.14em] text-[#475569] uppercase sm:gap-9">
            <a href="#treatments" className="hover:text-[#134E4A]">Treatments</a>
            <a href="#doctors" className="hover:text-[#134E4A]">Doctors</a>
            <a href="#booking" className="text-[#134E4A] underline underline-offset-4">Book Visit</a>
          </nav>
        </div>
      </header>

      {/* WIDE PANORAMIC RECEPTION HERO + FLOATING APPOINTMENT QUICK-BAR */}
      <section className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-6 lg:px-8">
        <div className="relative">
          <div className="relative h-[52vh] min-h-[340px] w-full overflow-hidden rounded-[6px] border border-[#DCE5E5] sm:h-[58vh]">
            <SafeImage
              src="/images/clinic-hero.jpg"
              fallback="/images/photos/clinic-checkup.jpg"
              alt="Calm Scandinavian reception sanctuary at D7 Clinic"
              loading="eager"
              className="h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0D2E2C]/70 via-[#0D2E2C]/20 to-transparent" />
            <div className="absolute right-6 bottom-16 left-6 max-w-xl text-white sm:bottom-20 sm:left-10">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#C6E5E2] uppercase">
                Dental &amp; Wellness Care
              </p>
              <h1 className="font-clinic-serif mt-2 text-4xl leading-[1.1] font-normal sm:text-5xl">
                Gentle dentistry in a calm, reassuring space.
              </h1>
            </div>
          </div>

          {/* Overlapping subtle white floating appointment quick-bar */}
          <div className="relative z-10 mx-auto -mt-10 max-w-4xl rounded-[6px] border border-[#DCE5E5] bg-white p-4 sm:p-5">
            <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label htmlFor="qk-srv" className="block text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">Treatment</label>
                <select
                  id="qk-srv"
                  value={quickService}
                  onChange={(e) => setQuickService(e.target.value)}
                  className="mt-1 w-full rounded-[4px] border border-[#CBD5E1] bg-[#F8FAFA] px-3 py-2 text-sm text-[#1E293B] focus:border-[#134E4A] focus:outline-none"
                >
                  {TREATMENTS.map((t) => <option key={t.name} value={t.name}>{t.name} ({t.fee})</option>)}
                </select>
              </div>
              <div className="sm:col-span-4">
                <label htmlFor="qk-date" className="block text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">Preferred Date</label>
                <input
                  id="qk-date"
                  type="date"
                  value={quickDate}
                  onChange={(e) => setQuickDate(e.target.value)}
                  className="mt-1 w-full rounded-[4px] border border-[#CBD5E1] bg-[#F8FAFA] px-3 py-2 text-sm text-[#1E293B] focus:border-[#134E4A] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="button"
                  onClick={() => jumpToForm(quickService, quickDate)}
                  className="w-full cursor-pointer rounded-[4px] bg-[#134E4A] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-white uppercase transition-colors hover:bg-[#0F3F3C]"
                >
                  Request Slot
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-COLUMN CALM TREATMENT CARDS WITH REAL PHOTOS */}
      <section id="treatments" className="scroll-mt-12 mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">Clear Upfront Pricing</p>
          <h2 className="font-clinic-serif mt-2 text-3xl text-[#1E293B] sm:text-4xl">Signature Treatments</h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TREATMENTS.map((item) => (
            <article key={item.name} className="group flex flex-col overflow-hidden rounded-[6px] border border-[#DCE5E5] bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-[#EEF3F3]">
                <SafeImage
                  src={item.src}
                  fallback={item.fallback}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-[#64748B]">{item.duration}</span>
                  <span className="text-sm font-semibold text-[#134E4A] tabular-nums">{item.fee}</span>
                </div>
                <h3 className="font-clinic-serif mt-2 text-xl text-[#1E293B]">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#475569]">{item.desc}</p>
                <button
                  type="button"
                  onClick={() => jumpToForm(item.name)}
                  className="mt-5 w-fit cursor-pointer text-xs font-semibold tracking-[0.12em] text-[#134E4A] uppercase underline underline-offset-4"
                >
                  Book Consultation →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* DOCTOR PORTRAIT CARDS WITH REAL HEADSHOTS */}
      <section id="doctors" className="scroll-mt-12 border-t border-[#DCE5E5] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">Practitioners</p>
            <h2 className="font-clinic-serif mt-2 text-3xl text-[#1E293B] sm:text-4xl">Meet Your Doctors</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {DOCTORS.map((doc) => (
              <article key={doc.name} className="grid grid-cols-1 overflow-hidden rounded-[6px] border border-[#DCE5E5] bg-[#F8FAFA] sm:grid-cols-12">
                <div className="aspect-[3/4] overflow-hidden sm:col-span-5 sm:aspect-auto">
                  <SafeImage
                    src={doc.src}
                    fallback={doc.fallback}
                    alt={doc.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col justify-center p-6 sm:col-span-7">
                  <h3 className="font-clinic-serif text-2xl text-[#1E293B]">{doc.name}</h3>
                  <p className="mt-1 text-xs font-semibold text-[#134E4A]">{doc.qual}</p>
                  <p className="mt-1 text-xs text-[#64748B]">{doc.exp}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">{doc.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CLEAN SLOT BOOKING FORM */}
      <section id="booking" className="scroll-mt-12 border-t border-[#DCE5E5] py-16 sm:py-20">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#134E4A] uppercase">Appointments</p>
            <h2 className="font-clinic-serif mt-2 text-3xl text-[#1E293B]">Schedule Your Visit</h2>
            <p className="mt-2 text-xs text-[#64748B]">Mon – Sat: 9:00 AM – 8:30 PM · Main Road · By Appointment</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5 rounded-[6px] border border-[#DCE5E5] bg-white p-6 sm:p-8" noValidate>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cl-name" className="block text-xs font-medium text-[#334155]">Patient Name</label>
                <input id="cl-name" type="text" value={patientName} onChange={(e) => { setPatientName(e.target.value); if (error) setError(''); }} placeholder="Lakshmi Narayanan" className="mt-1.5 w-full rounded-[4px] border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#134E4A] focus:outline-none" />
              </div>
              <div>
                <label htmlFor="cl-phone" className="block text-xs font-medium text-[#334155]">Phone Number</label>
                <input id="cl-phone" type="tel" value={phone} onChange={(e) => { setPhone(e.target.value); if (error) setError(''); }} placeholder="98765 43210" className="mt-1.5 w-full rounded-[4px] border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#134E4A] focus:outline-none" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="cl-srv" className="block text-xs font-medium text-[#334155]">Treatment</label>
                <select id="cl-srv" value={service} onChange={(e) => setService(e.target.value)} className="mt-1.5 w-full rounded-[4px] border border-[#CBD5E1] bg-white px-3 py-2.5 text-sm focus:border-[#134E4A] focus:outline-none">
                  {TREATMENTS.map((t) => <option key={t.name} value={t.name}>{t.name} ({t.fee})</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="cl-date" className="block text-xs font-medium text-[#334155]">Preferred Date</label>
                <input id="cl-date" type="date" value={date} onChange={(e) => { setDate(e.target.value); if (error) setError(''); }} className="mt-1.5 w-full rounded-[4px] border border-[#CBD5E1] px-3 py-2.5 text-sm focus:border-[#134E4A] focus:outline-none" />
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
                    className={`cursor-pointer rounded-[4px] border py-2 text-xs font-medium transition-colors ${
                      slot === s ? 'border-[#134E4A] bg-[#134E4A] text-white' : 'border-[#CBD5E1] text-[#334155] hover:border-[#134E4A]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {error && <p role="alert" className="text-xs font-medium text-[#991B1B]">{error}</p>}
            <button type="submit" className="w-full cursor-pointer rounded-[4px] bg-[#134E4A] py-3 text-sm font-semibold text-white hover:bg-[#0F3F3C]">
              Confirm Appointment on WhatsApp
            </button>
            {submittedUrl && (
              <div role="status" className="border-l-2 border-[#134E4A] pl-3 text-xs text-[#134E4A]">
                Prepared for WhatsApp:{' '}
                <a href={submittedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                  Open WhatsApp confirmation →
                </a>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer className="border-t border-[#DCE5E5] bg-white px-4 py-6 text-center text-xs text-[#64748B]">
        D7 Clinic · Dental &amp; Wellness Care
      </footer>
    </div>
  );
}
