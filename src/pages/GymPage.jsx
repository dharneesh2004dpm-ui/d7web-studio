import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const ZONES = [
  {
    code: '01',
    name: 'Strength Floor',
    spec: '6 power racks · Deadlift platforms · Dumbbells to 50 kg',
    src: '/images/gym-hero.jpg',
    fallback: '/images/gym-functional.jpg',
  },
  {
    code: '02',
    name: 'Cardio & Endurance',
    spec: 'Commercial treadmills · Concept2 rowers · Air bikes',
    src: '/images/gym-cardio.jpg',
    fallback: '/images/gym-hero.jpg',
  },
  {
    code: '03',
    name: 'Functional & Turf Bay',
    spec: 'Kettlebells · Battle ropes · Plyo boxes · Mobility lane',
    src: '/images/gym-functional.jpg',
    fallback: '/images/gym-hero.jpg',
  },
];

const PLANS = [
  { name: 'Monthly', price: '₹1,500', period: '1 Month', rate: '₹1,500 / mo', pt: '—', freeze: '—', featured: false },
  { name: 'Quarterly', price: '₹4,000', period: '3 Months', rate: '₹1,333 / mo', pt: '1 intro session', freeze: '7 days', featured: true },
  { name: 'Yearly', price: '₹12,000', period: '12 Months', rate: '₹1,000 / mo', pt: '4 intro sessions', freeze: '30 days', featured: false },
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

export default function GymPage() {
  const trialUrl = buildWhatsAppUrl('Hello D7 Gym, I would like to book a free trial session.');

  return (
    <div className="min-h-screen bg-[#0E0E0F] text-[#F5F5F3]">
      {/* Industrial Left-Brand Header */}
      <header className="border-b border-[#28282A] bg-[#0E0E0F]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="font-gym-display text-2xl font-bold tracking-[0.08em] text-[#F5F5F3] uppercase">
            D7 <span className="text-[#D99A4E]">GYM</span>
          </span>
          <nav className="flex items-center gap-5 sm:gap-8">
            <a href="#zones" className="text-[11px] font-medium tracking-[0.18em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3]">
              Zones
            </a>
            <a href="#rates" className="hidden text-[11px] font-medium tracking-[0.18em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3] sm:inline">
              Rates
            </a>
            <a href="#coaches" className="hidden text-[11px] font-medium tracking-[0.18em] text-[#A0A0A4] uppercase transition-colors hover:text-[#F5F5F3] sm:inline">
              Coaches
            </a>
            <a
              href={trialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[2px] bg-[#D99A4E] px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] whitespace-nowrap text-[#0E0E0F] uppercase transition-colors hover:bg-[#C6893F]"
            >
              Book Trial
            </a>
          </nav>
        </div>
      </header>

      {/* FULL-SCREEN DARK PHOTO HERO with giant bottom-left condensed headline */}
      <section className="relative flex min-h-[82vh] w-full items-end overflow-hidden bg-[#0E0E0F]">
        <SafeImage
          src="/images/gym-hero.jpg"
          fallback="/images/gym-functional.jpg"
          alt="D7 Gym strength floor with matte black squat racks"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0E0E0F] via-[#0E0E0F]/45 to-[#0E0E0F]/20"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.24em] text-[#D99A4E] uppercase">
                Strength &amp; Conditioning · Open 5:00 AM – 10:00 PM Daily
              </p>
              <h1 className="font-gym-display mt-3 text-6xl leading-[0.88] font-bold tracking-tight text-[#F5F5F3] uppercase sm:text-8xl lg:text-[6.5rem]">
                Built For Daily
                <br />
                Strength.
              </h1>
            </div>

            <div className="max-w-xs border-l-2 border-[#D99A4E] pl-5">
              <p className="text-sm leading-relaxed text-[#D0D0D2]">
                4,500 sq.ft of disciplined strength, conditioning, and coached floor
                space. Zero crowds, zero shortcuts.
              </p>
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block bg-[#F5F5F3] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#0E0E0F] uppercase transition-colors hover:bg-[#D99A4E]"
              >
                Book Free Trial →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* HORIZONTAL SCROLL STRIP — Training Zones */}
      <section id="zones" className="scroll-mt-12 border-t border-[#28282A] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#D99A4E] uppercase">The Club</p>
              <h2 className="font-gym-display mt-1 text-4xl font-semibold tracking-wide text-[#F5F5F3] uppercase sm:text-5xl">
                Training Zones
              </h2>
            </div>
            <p className="hidden text-xs text-[#8E8E93] sm:block">Swipe or scroll horizontally →</p>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {ZONES.map((zone) => (
              <article key={zone.code} className="w-[85vw] shrink-0 snap-start sm:w-[440px] lg:w-[480px]">
                <div className="aspect-[16/10] overflow-hidden border border-[#28282A]">
                  <SafeImage
                    src={zone.src}
                    fallback={zone.fallback}
                    alt={zone.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2 border-b border-[#28282A] pb-3">
                  <h3 className="font-gym-display text-2xl font-medium tracking-wide text-[#F5F5F3] uppercase">
                    {zone.code} · {zone.name}
                  </h3>
                </div>
                <p className="mt-2 text-xs text-[#A0A0A4]">{zone.spec}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SHARP DARK PRICING COMPARISON TABLE */}
      <section id="rates" className="scroll-mt-12 border-t border-[#28282A] bg-[#131315] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] tracking-[0.22em] text-[#D99A4E] uppercase">Membership</p>
          <h2 className="font-gym-display mt-1 text-4xl font-semibold tracking-wide uppercase sm:text-5xl">
            Club Rates
          </h2>

          <div className="mt-10 hidden overflow-hidden border border-[#28282A] md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[#28282A] bg-[#0E0E0F]">
                  <th className="px-6 py-5 text-xs font-normal tracking-[0.14em] text-[#8E8E93] uppercase">Plan</th>
                  <th className="border-l border-[#28282A] px-6 py-5 text-xs font-normal tracking-[0.14em] text-[#8E8E93] uppercase">Total Fee</th>
                  <th className="border-l border-[#28282A] px-6 py-5 text-xs font-normal tracking-[0.14em] text-[#8E8E93] uppercase">Effective Rate</th>
                  <th className="border-l border-[#28282A] px-6 py-5 text-xs font-normal tracking-[0.14em] text-[#8E8E93] uppercase">PT Intro</th>
                  <th className="border-l border-[#28282A] px-6 py-5 text-xs font-normal tracking-[0.14em] text-[#8E8E93] uppercase">Freeze</th>
                  <th className="border-l border-[#28282A] px-6 py-5 text-right text-xs font-normal tracking-[0.14em] text-[#8E8E93] uppercase">Join</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#28282A]">
                {PLANS.map((plan) => (
                  <tr key={plan.name} className={plan.featured ? 'bg-[#191612]' : ''}>
                    <td className="px-6 py-5">
                      <span className="font-gym-display text-2xl font-medium tracking-wide uppercase">{plan.name}</span>
                      {plan.featured && <span className="ml-3 text-[10px] font-semibold tracking-[0.16em] text-[#D99A4E] uppercase">Most Popular</span>}
                    </td>
                    <td className="border-l border-[#28282A] px-6 py-5 font-gym-display text-2xl tabular-nums">{plan.price}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-sm text-[#A0A0A4] tabular-nums">{plan.rate}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-sm text-[#D0D0D2]">{plan.pt}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-sm text-[#D0D0D2]">{plan.freeze}</td>
                    <td className="border-l border-[#28282A] px-6 py-5 text-right">
                      <a
                        href={buildWhatsAppUrl(`Hello D7 Gym, I want to join the ${plan.name} plan (${plan.price}).`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-block px-4 py-2 text-xs font-semibold tracking-[0.14em] uppercase transition-colors ${
                          plan.featured
                            ? 'bg-[#D99A4E] text-[#0E0E0F] hover:bg-[#C6893F]'
                            : 'border border-[#3E3E42] text-[#F5F5F3] hover:border-[#F5F5F3]'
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

          {/* Mobile Stacked */}
          <div className="mt-8 divide-y divide-[#28282A] border border-[#28282A] md:hidden">
            {PLANS.map((plan) => (
              <div key={plan.name} className={`p-5 ${plan.featured ? 'bg-[#191612]' : ''}`}>
                <div className="flex items-baseline justify-between">
                  <span className="font-gym-display text-2xl tracking-wide uppercase">
                    {plan.name} {plan.featured && <span className="text-xs text-[#D99A4E]">· Popular</span>}
                  </span>
                  <span className="font-gym-display text-2xl tabular-nums">{plan.price}</span>
                </div>
                <p className="mt-2 text-xs text-[#A0A0A4]">{plan.rate} · PT: {plan.pt} · Freeze: {plan.freeze}</p>
                <a
                  href={buildWhatsAppUrl(`Hello D7 Gym, I want to join the ${plan.name} plan (${plan.price}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-4 inline-block w-full py-2.5 text-center text-xs font-semibold tracking-[0.14em] uppercase ${
                    plan.featured ? 'bg-[#D99A4E] text-[#0E0E0F]' : 'border border-[#3E3E42] text-[#F5F5F3]'
                  }`}
                >
                  Join {plan.name} →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COACH PORTRAIT CARDS WITH REAL PHOTOS */}
      <section id="coaches" className="scroll-mt-12 border-t border-[#28282A] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] tracking-[0.22em] text-[#D99A4E] uppercase">Coaching Staff</p>
          <h2 className="font-gym-display mt-1 text-4xl font-semibold tracking-wide uppercase sm:text-5xl">
            Meet The Coaches
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {COACHES.map((coach) => (
              <article key={coach.name} className="group border border-[#28282A] bg-[#131315]">
                <div className="aspect-[3/4] overflow-hidden bg-[#1A1A1C]">
                  <SafeImage
                    src={coach.src}
                    fallback={coach.fallback}
                    alt={coach.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-gym-display text-2xl font-medium tracking-wide text-[#F5F5F3] uppercase">
                    {coach.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#D99A4E]">{coach.role}</p>
                  <p className="mt-1 text-xs text-[#8E8E93]">{coach.cert}</p>
                </div>
              </article>
            ))}

            <article className="flex flex-col justify-between border border-[#D99A4E]/50 bg-[#191612] p-7">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[#D99A4E] uppercase">
                  1-on-1 Coaching
                </p>
                <h3 className="font-gym-display mt-3 text-3xl font-semibold tracking-wide text-[#F5F5F3] uppercase">
                  Start With A Form Assessment
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C2C2C4]">
                  Meet our coaching team on the floor for a 30-minute movement
                  screen, strength baseline, and practical weekly plan.
                </p>
              </div>
              <a
                href={trialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block bg-[#D99A4E] px-5 py-3 text-center text-xs font-semibold tracking-[0.14em] text-[#0E0E0F] uppercase transition-colors hover:bg-[#C6893F]"
              >
                Book Assessment →
              </a>
            </article>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#28282A] px-4 py-8 text-center text-xs text-[#8E8E93]">
        D7 Gym · Open 5:00 AM – 10:00 PM Daily
      </footer>
    </div>
  );
}
