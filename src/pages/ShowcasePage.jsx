import { Link } from 'react-router-dom';
import { CONTACT_EMAIL, STUDIO_NAME, WHATSAPP_URL } from '../config/siteConfig';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { usePreferences } from '../context/PreferencesContext';

const CARD_THEMES = {
  '/cafe': {
    topBar: 'border-t-2 border-t-[#9C4A33]',
    frameHover: 'group-hover:border-[#9C4A33]',
    cardHover: 'hover:border-[#9C4A33]/70 dark:hover:border-[#D9856C]/70',
    titleFont: 'font-cafe-serif text-[1.85rem] font-semibold leading-[1.08] tracking-[0.01em]',
    titleColor: 'text-[#231815] group-hover:text-[#9C4A33] dark:text-[#F4EFE6] dark:group-hover:text-[#E39B84]',
    eyebrowColor: 'text-[#9C4A33] dark:text-[#E39B84]',
    dotColor: 'bg-[#9C4A33]',
    linkColor: 'text-[#9C4A33] decoration-[#9C4A33]/40 hover:decoration-[#9C4A33] dark:text-[#E39B84] dark:decoration-[#E39B84]/40 dark:hover:decoration-[#E39B84]',
  },
  '/gym': {
    topBar: 'border-t-2 border-t-[#D99A4E]',
    frameHover: 'group-hover:border-[#D99A4E]',
    cardHover: 'hover:border-[#D99A4E]/80 dark:hover:border-[#D99A4E]/80',
    titleFont: 'font-gym-display text-[1.7rem] font-bold uppercase tracking-[0.04em] leading-[1.05]',
    titleColor: 'text-[#141416] group-hover:text-[#9A6320] dark:text-[#F5F5F3] dark:group-hover:text-[#D99A4E]',
    eyebrowColor: 'text-[#9A6320] dark:text-[#D99A4E]',
    dotColor: 'bg-[#D99A4E]',
    linkColor: 'text-[#9A6320] decoration-[#9A6320]/40 hover:decoration-[#9A6320] dark:text-[#D99A4E] dark:decoration-[#D99A4E]/40 dark:hover:decoration-[#D99A4E]',
  },
  '/institute': {
    topBar: 'border-t-2 border-t-[#B59451]',
    frameHover: 'group-hover:border-[#0F223D] dark:group-hover:border-[#D4B472]',
    cardHover: 'hover:border-[#0F223D]/60 dark:hover:border-[#D4B472]/70',
    titleFont: 'font-academy-serif text-[1.35rem] font-bold leading-[1.2] tracking-[-0.01em]',
    titleColor: 'text-[#0F223D] group-hover:text-[#1D3E6B] dark:text-[#E5ECF6] dark:group-hover:text-[#D4B472]',
    eyebrowColor: 'text-[#8C6D32] dark:text-[#D4B472]',
    dotColor: 'bg-[#B59451]',
    linkColor: 'text-[#0F223D] decoration-[#B59451] hover:decoration-[#0F223D] dark:text-[#D4B472] dark:decoration-[#D4B472]/45 dark:hover:decoration-[#D4B472]',
  },
  '/clinic': {
    topBar: 'border-t-2 border-t-[#134E4A] dark:border-t-[#5CB4AC]',
    frameHover: 'group-hover:border-[#134E4A] dark:group-hover:border-[#5CB4AC]',
    cardHover: 'hover:border-[#134E4A]/70 dark:hover:border-[#5CB4AC]/70',
    titleFont: 'font-clinic-serif text-[1.6rem] font-normal leading-[1.12] tracking-[-0.01em]',
    titleColor: 'text-[#134E4A] group-hover:text-[#0D3835] dark:text-[#D4EFEC] dark:group-hover:text-[#7CD0C8]',
    eyebrowColor: 'text-[#134E4A] dark:text-[#6CC2BA]',
    dotColor: 'bg-[#134E4A] dark:bg-[#6CC2BA]',
    linkColor: 'text-[#134E4A] decoration-[#134E4A]/35 hover:decoration-[#134E4A] dark:text-[#6CC2BA] dark:decoration-[#6CC2BA]/40 dark:hover:decoration-[#6CC2BA]',
  },
  '/interiors': {
    topBar: 'border-t-2 border-t-[#8B6F47]',
    frameHover: 'group-hover:border-[#8B6F47]',
    cardHover: 'hover:border-[#8B6F47]/80 dark:hover:border-[#CBB088]/70',
    titleFont: 'font-interiors-serif text-[1.6rem] font-normal italic leading-[1.12]',
    titleColor: 'text-[#1E1C1A] group-hover:text-[#8B6F47] dark:text-[#F2ECE4] dark:group-hover:text-[#CBB088]',
    eyebrowColor: 'text-[#8B6F47] dark:text-[#CBB088]',
    dotColor: 'bg-[#8B6F47]',
    linkColor: 'text-[#735A37] decoration-[#8B6F47]/45 hover:decoration-[#735A37] dark:text-[#CBB088] dark:decoration-[#CBB088]/40 dark:hover:decoration-[#CBB088]',
  },
  '/store': {
    topBar: 'border-t-2 border-t-[#B86B35]',
    frameHover: 'group-hover:border-[#B86B35]',
    cardHover: 'hover:border-[#B86B35]/75 dark:hover:border-[#E09862]/75',
    titleFont: 'font-store-serif text-[1.55rem] font-medium leading-[1.15]',
    titleColor: 'text-[#3B2418] group-hover:text-[#9A5524] dark:text-[#FFF5E8] dark:group-hover:text-[#E09862]',
    eyebrowColor: 'text-[#A05A28] dark:text-[#E09862]',
    dotColor: 'bg-[#B86B35]',
    linkColor: 'text-[#9A5524] decoration-[#B86B35]/40 hover:decoration-[#9A5524] dark:text-[#E09862] dark:decoration-[#E09862]/40 dark:hover:decoration-[#E09862]',
  },
  '/mart': {
    topBar: 'border-t-2 border-t-[#1B5E3A] dark:border-t-[#5AB882]',
    frameHover: 'group-hover:border-[#1B5E3A] dark:group-hover:border-[#5AB882]',
    cardHover: 'hover:border-[#1B5E3A]/70 dark:hover:border-[#5AB882]/70',
    titleFont: 'font-mart-sans text-[1.45rem] font-extrabold tracking-[-0.025em] leading-[1.15]',
    titleColor: 'text-[#1B5E3A] group-hover:text-[#14472B] dark:text-[#DCF5E6] dark:group-hover:text-[#6BC492]',
    eyebrowColor: 'text-[#1B5E3A] dark:text-[#6BC492]',
    dotColor: 'bg-[#E9B949]',
    linkColor: 'text-[#1B5E3A] decoration-[#E9B949] hover:decoration-[#1B5E3A] dark:text-[#6BC492] dark:decoration-[#E9B949]/70 dark:hover:decoration-[#6BC492]',
  },
  '/studio': {
    topBar: 'border-t-2 border-t-[#0A0A0A] dark:border-t-[#F4F2EC]',
    frameHover: 'group-hover:border-[#0A0A0A] dark:group-hover:border-[#F4F2EC]',
    cardHover: 'hover:border-[#0A0A0A]/80 dark:hover:border-[#F4F2EC]/80',
    titleFont: 'font-studio-serif text-[1.6rem] font-normal tracking-[0.02em] leading-[1.12]',
    titleColor: 'text-[#0A0A0A] group-hover:text-[#333333] dark:text-[#FFFFFF] dark:group-hover:text-[#D4D2CC]',
    eyebrowColor: 'text-[#4A4A4A] dark:text-[#B8B6B0]',
    dotColor: 'bg-[#0A0A0A] dark:bg-[#F4F2EC]',
    linkColor: 'text-[#0A0A0A] decoration-[#0A0A0A]/35 hover:decoration-[#0A0A0A] dark:text-[#F4F2EC] dark:decoration-[#F4F2EC]/40 dark:hover:decoration-[#F4F2EC]',
  },
  '/auto': {
    topBar: 'border-t-2 border-t-[#A63429]',
    frameHover: 'group-hover:border-[#A63429]',
    cardHover: 'hover:border-[#A63429]/75 dark:hover:border-[#E07A70]/75',
    titleFont: 'font-auto-display text-[1.5rem] font-bold tracking-[-0.02em] leading-[1.15]',
    titleColor: 'text-[#1B2026] group-hover:text-[#A63429] dark:text-[#EDF0F3] dark:group-hover:text-[#E07A70]',
    eyebrowColor: 'text-[#A63429] dark:text-[#E07A70]',
    dotColor: 'bg-[#A63429]',
    linkColor: 'text-[#A63429] decoration-[#A63429]/40 hover:decoration-[#A63429] dark:text-[#E07A70] dark:decoration-[#E07A70]/40 dark:hover:decoration-[#E07A70]',
  },
};

export default function ShowcasePage() {
  const { language, setLanguage, theme, toggleTheme, t } = usePreferences();
  const isTamil = language === 'ta';

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] transition-colors duration-200 dark:bg-[#121210] dark:text-[#F4F2EC]">
      {/* Minimal Top Navigation */}
      <header className="border-b border-[#E5E5E5] transition-colors duration-200 dark:border-[#2A2A26]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="font-editorial shrink-0 text-[15px] font-medium tracking-tight whitespace-nowrap text-[#1A1A1A] transition-colors duration-200 sm:text-lg dark:text-[#F4F2EC]"
          >
            <span className="sm:hidden">D7Web</span>
            <span className="hidden sm:inline">{STUDIO_NAME}</span>
          </Link>

          <div className="flex shrink-0 items-center gap-2.5 sm:gap-5">
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 md:flex"
            >
              <a
                href="#work"
                className="text-sm whitespace-nowrap text-[#595959] transition-colors duration-200 hover:text-[#1A1A1A] dark:text-[#A3A09A] dark:hover:text-[#F4F2EC]"
              >
                {t.nav.work}
              </a>
              <a
                href="#process"
                className="text-sm whitespace-nowrap text-[#595959] transition-colors duration-200 hover:text-[#1A1A1A] dark:text-[#A3A09A] dark:hover:text-[#F4F2EC]"
              >
                {t.nav.process}
              </a>
              <a
                href="#contact"
                className="text-sm whitespace-nowrap text-[#595959] transition-colors duration-200 hover:text-[#1A1A1A] dark:text-[#A3A09A] dark:hover:text-[#F4F2EC]"
              >
                {t.nav.contact}
              </a>
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-4 w-px bg-[#DFDDD8] md:inline-block dark:bg-[#2A2A26]"
            />

            {/* Minimal Language Dropdown */}
            <label className="sr-only" htmlFor="language-select">
              {t.nav.langAria}
            </label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              aria-label={t.nav.langAria}
              className="cursor-pointer rounded-[2px] border border-[#D8D6D0] bg-transparent px-2 py-1 text-xs font-medium text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A] focus:border-[#1E3A2F] focus:outline-none dark:border-[#34342F] dark:bg-[#121210] dark:text-[#F4F2EC] dark:hover:border-[#A3A09A] dark:focus:border-[#4A7C59]"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-[#FAF9F6] text-[#1A1A1A] dark:bg-[#1A1A17] dark:text-[#F4F2EC]"
                >
                  {option.label}
                </option>
              ))}
            </select>

            {/* Minimal Light / Dark Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.nav.themeAria}
              className="cursor-pointer rounded-[2px] border border-[#D8D6D0] bg-transparent px-2.5 py-1 text-xs font-medium whitespace-nowrap text-[#1A1A1A] transition-colors duration-200 hover:border-[#1A1A1A] dark:border-[#34342F] dark:text-[#F4F2EC] dark:hover:border-[#A3A09A]"
            >
              {theme === 'dark' ? t.nav.toLight : t.nav.toDark}
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Hero */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#595959] uppercase transition-colors duration-200 dark:text-[#A3A09A]">
            {t.hero.eyebrow}
          </p>

          <h1
            className={`font-editorial mt-6 font-normal text-[#1A1A1A] transition-colors duration-200 dark:text-[#F4F2EC] ${
              isTamil
                ? 'text-[1.9rem] leading-[1.35] sm:text-4xl lg:text-[2.75rem]'
                : 'text-4xl leading-[1.1] tracking-[-0.025em] sm:text-5xl lg:text-[3.75rem]'
            }`}
          >
            {t.hero.title}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-[1.78] text-[#595959] transition-colors duration-200 sm:text-[1.0625rem] dark:text-[#A3A09A]">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <a
              href="#work"
              className="inline-block rounded-[2px] bg-[#1E3A2F] px-6 py-3 text-sm font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#152921] dark:bg-[#F4F2EC] dark:text-[#121210] dark:hover:bg-[#E2DFD7]"
            >
              {t.hero.primaryCta}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#1A1A1A] underline decoration-[#B5B5B5] underline-offset-[6px] transition-colors duration-200 hover:decoration-[#1A1A1A] dark:text-[#F4F2EC] dark:decoration-[#54524C] dark:hover:decoration-[#F4F2EC]"
            >
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      {/* Structured Editorial Demo List */}
      <main
        id="work"
        className="border-t border-[#E5E5E5] transition-colors duration-200 dark:border-[#2A2A26]"
      >
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col justify-between gap-2 pb-10 sm:flex-row sm:items-baseline">
            <h2
              className={`font-editorial font-normal text-[#1A1A1A] transition-colors duration-200 dark:text-[#F4F2EC] ${
                isTamil
                  ? 'text-2xl leading-[1.3] sm:text-[1.8rem]'
                  : 'text-2xl tracking-[-0.015em] sm:text-3xl'
              }`}
            >
              {t.work.heading}
            </h2>
            <p className="text-[11px] font-medium tracking-[0.18em] text-[#595959] uppercase transition-colors duration-200 dark:text-[#A3A09A]">
              {t.work.meta}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-10 border-t border-b border-[#E5E5E5] py-12 transition-colors duration-200 md:grid-cols-2 lg:grid-cols-3 lg:py-14 dark:border-[#2A2A26]">
            {t.work.demos.map((demo) => {
              const cardTheme = CARD_THEMES[demo.to] || CARD_THEMES['/studio'];
              return (
                <article
                  key={demo.index}
                  className={`group flex flex-col justify-between border border-[#E5E5E5] bg-[#FFFFFF] p-4 transition-colors duration-200 dark:border-[#2A2A26] dark:bg-[#171714] ${cardTheme.topBar} ${cardTheme.cardHover}`}
                >
                  <div>
                    {/* Preview Image Frame with subtle zoom */}
                    <Link
                      to={demo.to}
                      className={`block overflow-hidden rounded-[2px] border border-[#E5E5E5] bg-[#EFECE6] transition-colors duration-200 dark:border-[#2A2A26] dark:bg-[#1B1B18] ${cardTheme.frameHover}`}
                      aria-label={`${t.work.viewDemo}: ${demo.title}`}
                    >
                      <img
                        src={demo.image}
                        alt={demo.alt}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </Link>

                    <div className="mt-5 flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-1.5 w-1.5 shrink-0 ${cardTheme.dotColor}`}
                      />
                      <span className={`text-xs font-medium tabular-nums transition-colors duration-200 ${cardTheme.eyebrowColor}`}>
                        {demo.index}
                      </span>
                      <span className={`text-[10px] font-semibold tracking-[0.15em] uppercase transition-colors duration-200 ${cardTheme.eyebrowColor}`}>
                        {demo.type}
                      </span>
                    </div>

                    <h3 className="mt-2.5">
                      <Link
                        to={demo.to}
                        className={`block transition-colors duration-200 ${cardTheme.titleFont} ${cardTheme.titleColor}`}
                      >
                        {demo.title}
                      </Link>
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.68] text-[#595959] transition-colors duration-200 dark:text-[#A3A09A]">
                      {demo.description}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#ECEAE4] pt-4 transition-colors duration-200 dark:border-[#2A2A26]">
                    <p className="text-[11px] text-[#595959] transition-colors duration-200 dark:text-[#8E8B85]">
                      {demo.details}
                    </p>
                    <Link
                      to={demo.to}
                      className={`mt-3 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-[6px] transition-colors duration-200 ${cardTheme.linkColor}`}
                    >
                      <span>{t.work.viewDemo}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                      >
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

      {/* Process Row (3 columns, top hairline borders, no icons, no boxes) */}
      <section
        id="process"
        className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.18em] text-[#595959] uppercase transition-colors duration-200 dark:text-[#A3A09A]">
            {t.process.eyebrow}
          </p>
          <h2
            className={`font-editorial mt-4 font-normal text-[#1A1A1A] transition-colors duration-200 dark:text-[#F4F2EC] ${
              isTamil
                ? 'text-2xl leading-[1.35] sm:text-[1.9rem]'
                : 'text-2xl leading-[1.2] tracking-[-0.015em] sm:text-3xl'
            }`}
          >
            {t.process.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-10">
          {t.process.steps.map((step) => (
            <div
              key={step.number}
              className="border-t border-[#1A1A1A] pt-6 transition-colors duration-200 dark:border-[#F4F2EC]"
            >
              <span className="text-xs tracking-[0.14em] text-[#595959] tabular-nums transition-colors duration-200 dark:text-[#A3A09A]">
                {step.number}
              </span>
              <h3
                className={`font-editorial mt-3.5 font-normal text-[#1A1A1A] transition-colors duration-200 dark:text-[#F4F2EC] ${
                  isTamil ? 'text-lg leading-[1.35]' : 'text-xl leading-[1.25]'
                }`}
              >
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.78] text-[#595959] transition-colors duration-200 dark:text-[#A3A09A]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer
        id="contact"
        className="border-t border-[#E5E5E5] transition-colors duration-200 dark:border-[#2A2A26]"
      >
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="text-[11px] font-medium tracking-[0.18em] text-[#595959] uppercase transition-colors duration-200 dark:text-[#A3A09A]">
                {t.footer.eyebrow}
              </p>
              <h2
                className={`font-editorial mt-4 font-normal text-[#1A1A1A] transition-colors duration-200 dark:text-[#F4F2EC] ${
                  isTamil
                    ? 'text-2xl leading-[1.35] sm:text-[1.85rem]'
                    : 'text-2xl leading-[1.2] tracking-[-0.015em] sm:text-3xl'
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
                className="inline-block rounded-[2px] bg-[#1E3A2F] px-6 py-3 text-sm font-medium text-[#FAF9F6] transition-colors duration-200 hover:bg-[#152921] dark:bg-[#4A7C59] dark:text-[#F4F2EC] dark:hover:bg-[#3F6B4C]"
              >
                {t.footer.cta}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-sm text-[#595959] underline decoration-[#CFCFCF] underline-offset-4 transition-colors duration-200 hover:text-[#1A1A1A] dark:text-[#A3A09A] dark:decoration-[#44433E] dark:hover:text-[#F4F2EC]"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col justify-between gap-2 border-t border-[#E5E5E5] pt-6 text-xs text-[#595959] transition-colors duration-200 sm:flex-row dark:border-[#2A2A26] dark:text-[#8E8B85]">
            <p>© {new Date().getFullYear()} {STUDIO_NAME}.</p>
            <p>{t.footer.copyrightNote}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
