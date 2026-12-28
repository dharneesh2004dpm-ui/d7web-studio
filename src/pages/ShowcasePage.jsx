import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Globe, Smartphone, MessageCircle, Layers } from 'lucide-react';
import { CONTACT_EMAIL, STUDIO_NAME, WHATSAPP_URL } from '../config/siteConfig';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { usePreferences } from '../context/PreferencesContext';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const HomeScreensScene = lazy(() => import('../components/three/HomeScreensScene'));

/* Real live screenshots matching every floating 3D screen */
const PREVIEW_SHOTS = {
  '/cafe': '/images/previews/cafe.png',
  '/gym': '/images/previews/gym.png',
  '/institute': '/images/previews/institute.png',
  '/clinic': '/images/previews/clinic.png',
  '/interiors': '/images/previews/interiors.png',
  '/store': '/images/previews/store.png',
  '/mart': '/images/previews/mart.png',
  '/studio': '/images/previews/studio.png',
  '/auto': '/images/previews/auto.png',
};

const CARD_THEMES = {
  '/cafe': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(156,74,51,0.45)] hover:border-[#C97156]/60 dark:hover:border-[#E39B84]/55',
    badge: 'bg-[#9C4A33]/12 text-[#9C4A33] border-[#9C4A33]/25 dark:bg-[#E39B84]/12 dark:text-[#F0B8A5] dark:border-[#E39B84]/25',
    dot: 'bg-[#C97156]',
    titleFont: 'font-cafe-serif text-[1.8rem] font-semibold leading-[1.06] tracking-[0.01em]',
    cta: 'text-[#9C4A33] dark:text-[#F0B8A5]',
  },
  '/gym': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(217,154,78,0.48)] hover:border-[#D99A4E]/60',
    badge: 'bg-[#D99A4E]/15 text-[#9A6320] border-[#D99A4E]/30 dark:bg-[#D99A4E]/12 dark:text-[#F2C382] dark:border-[#D99A4E]/28',
    dot: 'bg-[#D99A4E]',
    titleFont: 'font-gym-display text-[1.68rem] font-bold uppercase tracking-[0.04em] leading-[1.04]',
    cta: 'text-[#9A6320] dark:text-[#F2C382]',
  },
  '/institute': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(181,148,81,0.48)] hover:border-[#B59451]/60',
    badge: 'bg-[#B59451]/15 text-[#7A5E28] border-[#B59451]/30 dark:bg-[#D4B472]/12 dark:text-[#E5CD96] dark:border-[#D4B472]/28',
    dot: 'bg-[#C9A860]',
    titleFont: 'font-academy-serif text-[1.35rem] font-bold leading-[1.18] tracking-[-0.01em]',
    cta: 'text-[#0F223D] dark:text-[#E5CD96]',
  },
  '/clinic': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(92,180,172,0.45)] hover:border-[#5CB4AC]/60',
    badge: 'bg-[#134E4A]/10 text-[#134E4A] border-[#134E4A]/25 dark:bg-[#5CB4AC]/12 dark:text-[#8ADAD2] dark:border-[#5CB4AC]/28',
    dot: 'bg-[#5CB4AC]',
    titleFont: 'font-clinic-serif text-[1.58rem] font-normal leading-[1.1] tracking-[-0.01em]',
    cta: 'text-[#134E4A] dark:text-[#8ADAD2]',
  },
  '/interiors': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(203,176,136,0.45)] hover:border-[#CBB088]/60',
    badge: 'bg-[#8B6F47]/12 text-[#735A37] border-[#8B6F47]/28 dark:bg-[#CBB088]/12 dark:text-[#E2CFAF] dark:border-[#CBB088]/28',
    dot: 'bg-[#CBB088]',
    titleFont: 'font-interiors-serif text-[1.58rem] font-normal italic leading-[1.1]',
    cta: 'text-[#735A37] dark:text-[#E2CFAF]',
  },
  '/store': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(224,152,98,0.48)] hover:border-[#E09862]/60',
    badge: 'bg-[#B86B35]/12 text-[#9A5524] border-[#B86B35]/28 dark:bg-[#E09862]/12 dark:text-[#F2BE94] dark:border-[#E09862]/28',
    dot: 'bg-[#E09862]',
    titleFont: 'font-store-serif text-[1.52rem] font-medium leading-[1.14]',
    cta: 'text-[#9A5524] dark:text-[#F2BE94]',
  },
  '/mart': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(90,184,130,0.48)] hover:border-[#5AB882]/60',
    badge: 'bg-[#1B5E3A]/10 text-[#1B5E3A] border-[#1B5E3A]/25 dark:bg-[#5AB882]/12 dark:text-[#87D6A7] dark:border-[#5AB882]/28',
    dot: 'bg-[#E9B949]',
    titleFont: 'font-mart-sans text-[1.42rem] font-extrabold tracking-[-0.025em] leading-[1.14]',
    cta: 'text-[#1B5E3A] dark:text-[#87D6A7]',
  },
  '/studio': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(244,242,236,0.3)] hover:border-[#1A1A1A]/50 dark:hover:border-white/45',
    badge: 'bg-black/[0.06] text-[#222222] border-black/15 dark:bg-white/[0.08] dark:text-[#E5E5E7] dark:border-white/20',
    dot: 'bg-[#1A1A1A] dark:bg-white',
    titleFont: 'font-studio-serif text-[1.58rem] font-normal tracking-[0.02em] leading-[1.1]',
    cta: 'text-[#111111] dark:text-white',
  },
  '/auto': {
    glow: 'hover:shadow-[0_0_32px_-8px_rgba(224,122,112,0.48)] hover:border-[#E07A70]/60',
    badge: 'bg-[#A63429]/12 text-[#A63429] border-[#A63429]/28 dark:bg-[#E07A70]/12 dark:text-[#F4A69E] dark:border-[#E07A70]/28',
    dot: 'bg-[#E07A70]',
    titleFont: 'font-auto-display text-[1.48rem] font-bold tracking-[-0.02em] leading-[1.14]',
    cta: 'text-[#A63429] dark:text-[#F4A69E]',
  },
};

function renderGradientHeadline(title, language) {
  if (language === 'en' && title.includes('local businesses.')) {
    return (
      <>
        Modern websites for{' '}
        <span className="bg-gradient-to-r from-[#C88A2E] via-[#7C3AED] to-[#0284C7] bg-clip-text text-transparent dark:from-[#F5C77E] dark:via-[#C084FC] dark:to-[#38BDF8]">
          local businesses.
        </span>
      </>
    );
  }
  const words = title.split(' ');
  if (words.length <= 2) {
    return (
      <span className="bg-gradient-to-r from-[#C88A2E] via-[#7C3AED] to-[#0284C7] bg-clip-text text-transparent dark:from-[#F5C77E] dark:via-[#C084FC] dark:to-[#38BDF8]">
        {title}
      </span>
    );
  }
  const splitIdx = Math.max(1, words.length - 2);
  return (
    <>
      {words.slice(0, splitIdx).join(' ')}{' '}
      <span className="bg-gradient-to-r from-[#C88A2E] via-[#7C3AED] to-[#0284C7] bg-clip-text text-transparent dark:from-[#F5C77E] dark:via-[#C084FC] dark:to-[#38BDF8]">
        {words.slice(splitIdx).join(' ')}
      </span>
    </>
  );
}

function renderHighlightedSubtitle(subtitle) {
  if (!subtitle.includes('₹5,000')) return subtitle;
  const parts = subtitle.split('₹5,000');
  return (
    <>
      {parts[0]}
      <span className="font-semibold text-[#B4781F] dark:text-[#F5C77E]">₹5,000</span>
      {parts[1]}
    </>
  );
}

export default function ShowcasePage() {
  const { language, setLanguage, theme, toggleTheme, t } = usePreferences();
  const navigate = useNavigate();
  const isTamil = language === 'ta';
  const isDark = theme === 'dark';

  const heroRef = useRef(null);
  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredScreen, setHoveredScreen] = useState(null);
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
    const st = ScrollTrigger.create({
      trigger: heroRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.5,
      onUpdate: (self) => setScrollProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  const trustItems = [
    { icon: Layers, label: '9 Live Industry Demos' },
    { icon: Globe, label: 'English / Tanglish / தமிழ்' },
    { icon: Smartphone, label: 'Mobile-First & Fast' },
    { icon: MessageCircle, label: 'WhatsApp Ready' },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FAF9F6] text-[#18181B] transition-colors duration-300 dark:bg-[#07070B] dark:text-[#F4F4F6]">
      {/* Animated Radial Aurora Mesh Gradients */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        {/* Violet Aurora */}
        <div className="aurora-drift absolute -top-[18%] -left-[10%] h-[560px] w-[560px] rounded-full bg-[#C4B5FD]/35 blur-[110px] dark:bg-[#6D28D9]/[0.22]" />
        {/* Electric Indigo / Cyan Aurora */}
        <div className="aurora-drift-slow absolute top-[6%] right-[-10%] h-[620px] w-[620px] rounded-full bg-[#BAE6FD]/40 blur-[120px] dark:bg-[#0EA5E9]/[0.18]" />
        {/* Warm Champagne Gold Accent Wash */}
        <div className="aurora-drift absolute bottom-[12%] left-[24%] h-[420px] w-[420px] rounded-full bg-[#FDE68A]/28 blur-[110px] dark:bg-[#F5C77E]/[0.08]" />
      </div>

      {/* Sticky Frosted-Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-[#FAF9F6]/70 backdrop-blur-md transition-colors duration-300 dark:border-white/[0.06] dark:bg-[#07070B]/60">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#18181B] dark:text-white"
          >
            <span
              aria-hidden="true"
              className="inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#F5C77E] via-[#A855F7] to-[#38BDF8] shadow-[0_0_12px_rgba(245,199,126,0.75)]"
            />
            <span className="font-editorial text-[16px] font-medium tracking-tight sm:text-lg">
              <span className="sm:hidden">D7Web</span>
              <span className="hidden sm:inline">{STUDIO_NAME}</span>
            </span>
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
              <a
                href="#work"
                className="text-sm text-[#52525B] transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-white"
              >
                {t.nav.work}
              </a>
              <a
                href="#process"
                className="text-sm text-[#52525B] transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-white"
              >
                {t.nav.process}
              </a>
              <a
                href="#contact"
                className="text-sm text-[#52525B] transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-white"
              >
                {t.nav.contact}
              </a>
            </nav>

            <span aria-hidden="true" className="hidden h-4 w-px bg-black/10 md:inline-block dark:bg-white/10" />

            {/* Pill Language Selector */}
            <label className="sr-only" htmlFor="language-select">
              {t.nav.langAria}
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label={t.nav.langAria}
              className="cursor-pointer rounded-full border border-black/12 bg-white/70 px-3 py-1 text-xs font-medium text-[#18181B] backdrop-blur-md transition-colors hover:border-black/25 focus:border-[#F5C77E] focus:outline-none dark:border-white/15 dark:bg-white/[0.06] dark:text-[#F4F4F6] dark:hover:border-white/30"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-[#FAF9F6] text-[#18181B] dark:bg-[#111118] dark:text-[#F4F4F6]"
                >
                  {option.label}
                </option>
              ))}
            </select>

            {/* Pill Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.nav.themeAria}
              className="cursor-pointer rounded-full border border-black/12 bg-white/70 px-3 py-1 text-xs font-medium whitespace-nowrap text-[#18181B] backdrop-blur-md transition-colors hover:border-black/25 dark:border-white/15 dark:bg-white/[0.06] dark:text-[#F4F4F6] dark:hover:border-[#F5C77E]/45"
            >
              {theme === 'dark' ? t.nav.toLight : t.nav.toDark}
            </button>
          </div>
        </div>
      </header>

      {/* Cinematic Hero — Left Copy + Giant Glowing 3D Showcase */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8 lg:pt-20"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            {/* Pulsing Champagne-Gold Eyebrow Pill */}
            <div className="home-fade-up inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/65 px-3.5 py-1.5 backdrop-blur-md dark:border-white/[0.12] dark:bg-white/[0.05]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5C77E] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D49B42] dark:bg-[#F5C77E]" />
              </span>
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#52525B] uppercase dark:text-[#E4E4E7]">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1
              className={`home-fade-up font-editorial mt-6 font-normal text-[#18181B] dark:text-white ${
                isTamil
                  ? 'text-[1.85rem] leading-[1.34] sm:text-4xl'
                  : 'text-4xl leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]'
              }`}
              style={{ animationDelay: '70ms' }}
            >
              {renderGradientHeadline(t.hero.title, language)}
            </h1>

            <p
              className="home-fade-up mt-5 max-w-lg text-sm leading-[1.8] text-[#52525B] sm:text-base dark:text-[#A1A1AA]"
              style={{ animationDelay: '140ms' }}
            >
              {renderHighlightedSubtitle(t.hero.subtitle)}
            </p>

            <div
              className="home-fade-up mt-8 flex flex-wrap items-center gap-4"
              style={{ animationDelay: '210ms' }}
            >
              {/* Primary Glowing Magnetic Pill Button */}
              <a
                href="#work"
                className="group relative inline-flex items-center gap-2 rounded-full bg-[#18181B] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(109,40,217,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-8px_rgba(109,40,217,0.65)] dark:bg-gradient-to-r dark:from-[#FFFFFF] dark:via-[#FBF6EC] dark:to-[#F5C77E] dark:text-[#0B0B10] dark:shadow-[0_0_28px_-4px_rgba(245,199,126,0.45)] dark:hover:shadow-[0_0_38px_0px_rgba(245,199,126,0.68)]"
              >
                <span>{t.hero.primaryCta}</span>
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </a>

              {/* Secondary Frosted Glass Outline Pill */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white/60 px-6 py-3 text-sm font-medium text-[#18181B] backdrop-blur-md transition-all duration-300 hover:border-[#C88A2E]/60 hover:bg-white/90 dark:border-white/15 dark:bg-white/[0.04] dark:text-[#F4F4F6] dark:hover:border-amber-200/45 dark:hover:bg-white/[0.08]"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </div>

          {/* Right Giant Glowing 3D 9-Screen Showcase */}
          <div className="relative h-[300px] w-full sm:h-[400px] lg:col-span-7 lg:h-[490px]">
            {/* Soft Glowing Ambient Aura Orb behind the floating 3D screens */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#6D28D9]/25 via-[#0EA5E9]/20 to-[#F5C77E]/25 blur-[70px] sm:h-[400px] sm:w-[440px]"
            />

            <div className="relative z-10 h-full w-full">
              {webglState.canRender ? (
                <WebGLBoundary
                  fallback={
                    <div className="grid h-full grid-cols-3 gap-2 p-1">
                      {t.work.demos.map((d) => (
                        <Link
                          key={d.to}
                          to={d.to}
                          className="overflow-hidden rounded-lg border border-black/10 dark:border-white/15"
                        >
                          <img
                            src={PREVIEW_SHOTS[d.to] || d.image}
                            alt={d.title}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                      ))}
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="grid h-full grid-cols-3 gap-2 p-1 opacity-75">
                        {t.work.demos.map((d) => (
                          <div
                            key={d.to}
                            className="overflow-hidden rounded-lg border border-black/10 dark:border-white/10"
                          >
                            <img
                              src={PREVIEW_SHOTS[d.to] || d.image}
                              alt={d.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    }
                  >
                    <HomeScreensScene
                      scrollProgress={scrollProgress}
                      active={heroVisible}
                      isDark={isDark}
                      onNavigate={(route) => navigate(route)}
                      onHoverChange={setHoveredScreen}
                    />
                  </Suspense>
                </WebGLBoundary>
              ) : (
                <div className="grid h-full grid-cols-3 gap-2">
                  {t.work.demos.map((d) => (
                    <Link
                      key={d.to}
                      to={d.to}
                      aria-label={d.title}
                      className="group overflow-hidden rounded-lg border border-black/10 bg-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <img
                        src={PREVIEW_SHOTS[d.to] || d.image}
                        alt={d.title}
                        loading="eager"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Hover label chip for 3D floating screens */}
            {hoveredScreen && (
              <div className="pointer-events-none absolute bottom-2 left-1/2 z-20 -translate-x-1/2 rounded-full border border-black/15 bg-white/90 px-4 py-1 text-xs font-semibold whitespace-nowrap text-[#18181B] shadow-lg backdrop-blur-md dark:border-[#F5C77E]/40 dark:bg-[#0D0D14]/90 dark:text-[#F5C77E]">
                Open {hoveredScreen.label} →
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Thin Horizontal Glass Trust Strip */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-2xl border border-black/[0.07] bg-white/60 px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl sm:flex sm:flex-wrap sm:items-center sm:justify-between dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          {trustItems.map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5 text-xs font-medium text-[#3F3F46] sm:text-sm dark:text-[#E4E4E7]">
              <Icon className="h-4 w-4 shrink-0 text-[#B4781F] dark:text-[#F5C77E]" />
              <span className="whitespace-nowrap">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3×3 Frosted Glass Demo Showcase */}
      <main id="work" className="relative z-10 scroll-mt-20 border-t border-black/[0.06] dark:border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4781F] uppercase dark:text-[#F5C77E]">
                {t.work.meta}
              </p>
              <h2
                className={`font-editorial mt-2 font-normal text-[#18181B] dark:text-white ${
                  isTamil ? 'text-2xl leading-[1.3]' : 'text-3xl tracking-[-0.02em] sm:text-4xl'
                }`}
              >
                {t.work.heading}
              </h2>
            </div>
            <p className="max-w-xs text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Every demo is built independently with its own layout, typography, colors, and interactive 3D hero.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {t.work.demos.map((demo) => {
              const cardTheme = CARD_THEMES[demo.to] || CARD_THEMES['/studio'];
              return (
                <article
                  key={demo.index}
                  className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-black/[0.08] bg-white/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${cardTheme.glow}`}
                >
                  <div>
                    {/* High-res live screenshot preview with scale-105 hover */}
                    <Link
                      to={demo.to}
                      aria-label={`${t.work.viewDemo}: ${demo.title}`}
                      className="block overflow-hidden rounded-xl border border-black/[0.07] bg-[#F1EFEA] dark:border-white/[0.08] dark:bg-[#0E0E14]"
                    >
                      <img
                        src={PREVIEW_SHOTS[demo.to] || demo.image}
                        alt={demo.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </Link>

                    {/* Category Pill Badge */}
                    <div className="mt-4 flex items-center justify-between gap-2">
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase ${cardTheme.badge}`}>
                        <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${cardTheme.dot}`} />
                        {demo.type}
                      </span>
                      <span className="font-mono text-[11px] text-[#71717A] tabular-nums dark:text-[#A1A1AA]">
                        {demo.index}
                      </span>
                    </div>

                    <h3 className="mt-3">
                      <Link
                        to={demo.to}
                        className={`block text-[#18181B] transition-colors duration-200 dark:text-white ${cardTheme.titleFont}`}
                      >
                        {demo.title}
                      </Link>
                    </h3>

                    <p className="mt-2 text-sm leading-[1.68] text-[#52525B] dark:text-[#A1A1AA]">
                      {demo.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-black/[0.06] pt-4 dark:border-white/[0.06]">
                    <span className="truncate pr-2 text-[11px] text-[#71717A] dark:text-[#8E8E98]">
                      {demo.details}
                    </span>
                    <Link
                      to={demo.to}
                      className={`inline-flex shrink-0 items-center gap-1 text-xs font-semibold whitespace-nowrap ${cardTheme.cta}`}
                    >
                      <span>Live Demo</span>
                      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      {/* Services Section */}
      <section id="services" className="relative z-10 border-t border-black/[0.06] py-16 sm:py-20 dark:border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4781F] uppercase dark:text-[#F5C77E]">
            {t.services.eyebrow}
          </p>
          <h2
            className={`font-editorial mt-2 font-normal text-[#18181B] dark:text-white ${
              isTamil ? 'text-2xl leading-[1.35]' : 'text-3xl tracking-[-0.02em] sm:text-4xl'
            }`}
          >
            {t.services.heading}
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.services.items.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/[0.07] bg-white/65 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.04] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              >
                <span className="font-mono text-xs font-semibold text-[#B4781F] dark:text-[#F5C77E]">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial mt-3 text-xl font-normal text-[#18181B] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Row */}
      <section id="process" className="relative z-10 border-t border-black/[0.06] py-16 sm:py-24 dark:border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4781F] uppercase dark:text-[#F5C77E]">
              {t.process.eyebrow}
            </p>
            <h2
              className={`font-editorial mt-2 font-normal text-[#18181B] dark:text-white ${
                isTamil ? 'text-2xl leading-[1.35]' : 'text-3xl leading-[1.15] tracking-[-0.02em] sm:text-4xl'
              }`}
            >
              {t.process.heading}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {t.process.steps.map((step) => (
              <div
                key={step.number}
                className="border-t border-black/20 pt-6 dark:border-white/20"
              >
                <span className="font-mono text-xs tracking-[0.14em] text-[#B4781F] tabular-nums dark:text-[#F5C77E]">
                  {step.number}
                </span>
                <h3
                  className={`font-editorial mt-3 font-normal text-[#18181B] dark:text-white ${
                    isTamil ? 'text-lg leading-[1.35]' : 'text-xl leading-[1.25]'
                  }`}
                >
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.78] text-[#52525B] dark:text-[#A1A1AA]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Pricing Section */}
      <section id="pricing" className="relative z-10 border-t border-black/[0.06] py-16 sm:py-24 dark:border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4781F] uppercase dark:text-[#F5C77E]">
                {t.pricing.eyebrow}
              </p>
              <h2
                className={`font-editorial mt-2 font-normal text-[#18181B] dark:text-white ${
                  isTamil ? 'text-2xl leading-[1.35]' : 'text-3xl tracking-[-0.02em] sm:text-4xl'
                }`}
              >
                {t.pricing.heading}
              </h2>
            </div>
            <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">{t.pricing.note}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.pricing.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl border p-7 backdrop-blur-xl transition-all duration-300 ${
                  tier.featured
                    ? 'border-[#B4781F]/50 bg-white/85 shadow-[0_12px_40px_-16px_rgba(245,199,126,0.3)] dark:border-[#F5C77E]/45 dark:bg-white/[0.07] dark:shadow-[0_0_40px_-12px_rgba(245,199,126,0.28)]'
                    : 'border-black/[0.08] bg-white/60 dark:border-white/[0.08] dark:bg-white/[0.04]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl font-normal text-[#18181B] dark:text-white">
                      {tier.name}
                    </h3>
                    <span className="rounded-full border border-[#B4781F]/30 bg-[#F5C77E]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-[#9A6320] uppercase dark:border-[#F5C77E]/30 dark:text-[#F5C77E]">
                      {tier.best}
                    </span>
                  </div>
                  <p className="font-editorial mt-4 text-4xl text-[#18181B] tabular-nums dark:text-white">
                    {tier.price}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-black/[0.06] pt-5 text-sm text-[#52525B] dark:border-white/[0.08] dark:text-[#A1A1AA]">
                    {tier.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#B4781F] dark:bg-[#F5C77E]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 block rounded-full py-3 text-center text-xs font-semibold tracking-[0.12em] uppercase transition-all ${
                    tier.featured
                      ? 'bg-[#18181B] text-white hover:opacity-90 dark:bg-gradient-to-r dark:from-white dark:to-[#F5C77E] dark:text-[#0B0B10]'
                      : 'border border-black/15 text-[#18181B] hover:border-black/40 dark:border-white/20 dark:text-white dark:hover:border-[#F5C77E]/50'
                  }`}
                >
                  {t.footer.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative z-10 border-t border-black/[0.06] py-16 sm:py-20 dark:border-white/[0.06]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4781F] uppercase dark:text-[#F5C77E]">
            {t.faq.eyebrow}
          </p>
          <h2
            className={`font-editorial mt-2 font-normal text-[#18181B] dark:text-white ${
              isTamil ? 'text-2xl leading-[1.35]' : 'text-3xl tracking-[-0.02em] sm:text-4xl'
            }`}
          >
            {t.faq.heading}
          </h2>

          <div className="mt-8 divide-y divide-black/[0.07] overflow-hidden rounded-2xl border border-black/[0.08] bg-white/60 backdrop-blur-xl dark:divide-white/[0.08] dark:border-white/[0.08] dark:bg-white/[0.04]">
            {t.faq.items.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-editorial text-base text-[#18181B] dark:text-white">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#B4781F] transition-transform duration-200 dark:text-[#F5C77E] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="border-t border-black/[0.05] px-6 py-4 text-sm leading-relaxed text-[#52525B] dark:border-white/[0.06] dark:text-[#A1A1AA]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Luxury Obsidian Footer */}
      <footer id="contact" className="relative z-10 border-t border-black/[0.06] dark:border-white/[0.08]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B4781F] uppercase dark:text-[#F5C77E]">
                {t.footer.eyebrow}
              </p>
              <h2
                className={`font-editorial mt-3 font-normal text-[#18181B] dark:text-white ${
                  isTamil
                    ? 'text-2xl leading-[1.35] sm:text-[1.85rem]'
                    : 'text-3xl leading-[1.15] tracking-[-0.02em] sm:text-4xl'
                }`}
              >
                {t.footer.heading}
              </h2>
            </div>

            <div className="flex flex-col items-start gap-3.5 md:col-span-5 md:items-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-7 py-3 text-sm font-semibold text-white transition-all hover:opacity-90 dark:bg-gradient-to-r dark:from-white dark:to-[#F5C77E] dark:text-[#0B0B10] dark:shadow-[0_0_24px_-4px_rgba(245,199,126,0.4)]"
              >
                {t.footer.cta} →
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm text-[#52525B] underline decoration-black/20 underline-offset-4 transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:decoration-white/25 dark:hover:text-white"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-2 border-t border-black/[0.06] pt-6 text-xs text-[#71717A] sm:flex-row dark:border-white/[0.06] dark:text-[#71717A]">
            <p>© {new Date().getFullYear()} {STUDIO_NAME}.</p>
            <p>{t.footer.copyrightNote}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
