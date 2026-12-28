import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { probeWebGLSupport } from '../utils/webglSupport';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';

gsap.registerPlugin(ScrollTrigger);

const CafeCupScene = lazy(() => import('../components/three/CafeCupScene'));

const MENU_CATEGORIES = ['Coffee', 'Pastries', 'Desserts'];

const MENU_ITEMS = {
  Coffee: [
    { name: 'Brass Filter Coffee', price: '₹90', desc: 'Traditional single-estate decoction & frothy farm milk.' },
    { name: 'D7 Roast Cold Brew', price: '₹160', desc: '18-hour cold steep served over crystal ice.' },
    { name: 'Pour-Over Single Origin', price: '₹190', desc: 'Washed Arabica, notes of cocoa and toasted almond.' },
    { name: 'Hazelnut Cappuccino', price: '₹180', desc: 'Double espresso, velvet microfoam, house hazelnut.' },
    { name: 'Dark Mocha Latte', price: '₹210', desc: '70% couverture cocoa melted into fresh espresso.' },
    { name: 'Espresso Tonic', price: '₹170', desc: 'Botanical tonic, bright espresso, orange zest.' },
  ],
  Pastries: [
    { name: 'Artisan Butter Croissant', price: '₹140', desc: '27-layer laminated pastry baked fresh at 7:30 AM.' },
    { name: 'Roasted Mushroom Danish', price: '₹190', desc: 'Thyme-garlic mushrooms and aged cheddar.' },
    { name: 'Almond Frangipane Tart', price: '₹175', desc: 'Warm almond cream with flaked toasted almonds.' },
    { name: 'Paneer Tikka Tartine', price: '₹195', desc: 'Spiced paneer and mint chutney on sourdough.' },
    { name: 'Garlic Herb Focaccia', price: '₹160', desc: 'Sea salt, rosemary, cold-pressed olive oil.' },
    { name: 'Pepper Chicken Puff', price: '₹185', desc: 'Flaky pastry filled with Malabar pepper keema.' },
  ],
  Desserts: [
    { name: 'Espresso Tiramisu', price: '₹220', desc: 'House roast soaked sponge & whipped mascarpone.' },
    { name: 'Dark Chocolate Brownie', price: '₹150', desc: 'Walnut fudge brownie poured with warm ganache.' },
    { name: 'Biscoff Cheesecake', price: '₹260', desc: 'Slow-baked vanilla cheesecake & caramel spread.' },
    { name: 'Vanilla Bean Affogato', price: '₹170', desc: 'Cold vanilla scoop drowned in hot espresso.' },
  ],
};

const FEATURED_THUMBS = [
  { name: 'Filter Coffee', price: '₹90', src: '/images/photos/cafe-filter.jpg', fallback: '/images/cafe-hero.jpg' },
  { name: 'Cold Brew', price: '₹160', src: '/images/photos/cafe-coldbrew.jpg', fallback: '/images/cafe-story-1.jpg' },
  { name: 'Artisan Bakes', price: '₹140', src: '/images/photos/store-croissant.jpg', fallback: '/images/cafe-hero.jpg' },
  { name: 'Dark Truffle', price: '₹220', src: '/images/photos/store-truffle.jpg', fallback: '/images/store-hero.jpg' },
];

function CoffeeRingWatermark({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle cx="100" cy="100" r="82" stroke="#8C593A" strokeWidth="4" strokeOpacity="0.11" />
      <circle cx="101" cy="98" r="76" stroke="#8C593A" strokeWidth="1.5" strokeOpacity="0.08" />
      <circle cx="96" cy="103" r="84" stroke="#9C4A33" strokeWidth="1" strokeOpacity="0.06" />
    </svg>
  );
}

function CafeHeroPoster() {
  return (
    <div className="relative h-full w-full overflow-hidden border border-[#D8CDBE] bg-[#EDE5D9]">
      <SafeImage
        src="/images/cafe-hero.jpg"
        fallback="/images/cafe-story-1.jpg"
        alt="Freshly brewed latte art cappuccino and croissant in warm morning light"
        loading="eager"
        className="h-full w-full object-cover object-center"
      />
    </div>
  );
}

export default function CafePage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);
  const scrollProgressRef = useRef(0);

  const [activeCategory, setActiveCategory] = useState('Coffee');
  const [probe, setProbe] = useState({ canRender: false });
  const [heroInView, setHeroInView] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  const orderUrl = buildWhatsAppUrl('Hello D7 Cafe, I would like to place a takeaway order.');

  useEffect(() => {
    setProbe(probeWebGLSupport());
  }, []);

  const show3D = probe.canRender && !webglFailed;

  // Pause 3D render loop when scrolled off-screen
  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Gentle unhurried morning ScrollTrigger drift + soft fade reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (show3D && heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
          },
        });
      }

      gsap.utils.toArray('.cafe-fade').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'sine.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              once: true,
            },
          }
        );
      });
    }, pageRef);

    return () => ctx.revert();
  }, [show3D]);

  return (
    <div ref={pageRef} className="cafe-paper-texture min-h-screen overflow-x-clip text-[#231815]">
      {/* CLASSIC CENTERED EMBLEM HEADER (zero floating pill) */}
      <header className="relative z-30 border-b border-[#D8CDBE] bg-[#F4EFE6]/92">
        <div className="mx-auto grid h-20 max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
          <nav aria-label="Left cafe links" className="flex items-center gap-4 sm:gap-7">
            <a href="#story" className="text-[11px] tracking-[0.18em] text-[#6B5449] uppercase transition-colors hover:text-[#9C4A33]">
              Story
            </a>
            <a href="#menu" className="text-[11px] tracking-[0.18em] text-[#6B5449] uppercase transition-colors hover:text-[#9C4A33]">
              Menu
            </a>
          </nav>

          <div className="flex justify-center">
            <a
              href="#top"
              className="inline-flex flex-col items-center border-y border-[#9C4A33]/40 px-4 py-1 text-center"
            >
              <span className="font-cafe-serif text-xl font-semibold tracking-[0.08em] whitespace-nowrap text-[#231815] sm:text-2xl">
                D7 CAFE
              </span>
              <span className="text-[9px] tracking-[0.26em] text-[#9C4A33] uppercase">
                Roasters
              </span>
            </a>
          </div>

          <div className="flex items-center justify-end gap-4 sm:gap-7">
            <a href="#visit" className="hidden text-[11px] tracking-[0.18em] text-[#6B5449] uppercase transition-colors hover:text-[#9C4A33] sm:inline">
              Visit
            </a>
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-medium tracking-[0.14em] whitespace-nowrap text-[#9C4A33] uppercase underline decoration-[#9C4A33]/50 underline-offset-4 transition-colors hover:text-[#231815]"
            >
              Order
            </a>
          </div>
        </div>
      </header>

      {/* WARM MORNING ASYMMETRIC SPLIT HERO (Light, NOT dark, NOT pinned) */}
      <section
        ref={heroRef}
        id="top"
        data-webgl-active={String(show3D)}
        className="cafe-window-light relative overflow-x-clip border-b border-[#D8CDBE]"
      >
        {/* Faint coffee-ring watermark resting on linen paper */}
        <CoffeeRingWatermark className="absolute -bottom-16 -left-12 h-72 w-72 sm:h-96 sm:w-96" />
        <CoffeeRingWatermark className="absolute top-6 right-4 h-44 w-44 rotate-12 opacity-60" />

        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-10 lg:py-20">
          {/* Left-aligned editorial typography (BELOW cup on mobile so 3D cup sits above the fold!) */}
          <div className="order-last lg:order-first lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9C4A33] uppercase">
              Slow Morning Espresso Bar · Since 2021
            </p>
            <h1 className="font-cafe-serif mt-3 text-4xl leading-[1.04] font-medium text-[#231815] sm:mt-4 sm:text-6xl">
              Freshly poured coffee &amp; warm morning bakes.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-[1.85] text-[#5C483E]">
              Small-batch medium-roast single-estate Arabica, classic brass-davara
              filter decoction, and pastries pulled straight from the oven at
              half past seven every morning.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#menu"
                className="border border-[#9C4A33] bg-[#9C4A33] px-7 py-3 text-[11px] font-medium tracking-[0.18em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#7F3A26]"
              >
                Read the Menu
              </a>
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#231815]/50 px-7 py-3 text-[11px] font-medium tracking-[0.18em] text-[#231815] uppercase transition-colors hover:border-[#231815] hover:bg-[#231815] hover:text-[#FAF6F0]"
              >
                Order on WhatsApp
              </a>
            </div>

            <p className="mt-8 border-t border-[#D8CDBE] pt-4 font-cafe-serif text-base text-[#6B5449] italic">
              Open daily · 8:00 AM – 10:30 PM · Dine-in &amp; Counter Takeaway
            </p>
          </div>

          {/* Right side: Lazy-loaded 3D Coffee Cup, Steam & Drifting Beans (above fold on mobile!) */}
          <div className="order-first relative h-[250px] w-full sm:h-[380px] lg:order-last lg:col-span-7 lg:h-[490px]">
            {show3D ? (
              <WebGLBoundary fallback={<CafeHeroPoster />}>
                <Suspense fallback={<CafeHeroPoster />}>
                  <CafeCupScene
                    scrollProgressRef={scrollProgressRef}
                    active={heroInView}
                    onError={() => setWebglFailed(true)}
                  />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <CafeHeroPoster />
            )}
          </div>
        </div>
      </section>

      {/* ASYMMETRIC ROASTING STORY STRIP — 2 vertical photos */}
      <section id="story" className="scroll-mt-12 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="cafe-fade grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9C4A33] uppercase">
              Morning Ritual
            </p>
            <h2 className="font-cafe-serif mt-3 text-4xl leading-[1.08] font-medium text-[#231815] sm:text-5xl">
              Roasted slow, poured unhurried.
            </h2>
            <p className="mt-5 text-sm leading-[1.85] text-[#5C483E]">
              Our counter pairs the calm of a neighborhood espresso bar with the
              comfort of traditional filter coffee. No rush, no loud music —
              just sunlit tables, linen napkins, and freshly ground beans.
            </p>
          </div>

          <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-8 lg:pl-8">
            <figure>
              <div className="overflow-hidden border border-[#D8CDBE]">
                <SafeImage
                  src="/images/cafe-story-1.jpg"
                  fallback="/images/cafe-hero.jpg"
                  alt="Barista pouring hot water into ceramic pour-over dripper"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-cafe-serif text-sm text-[#6B5449] italic">
                Hand-poured single origin
              </figcaption>
            </figure>

            <figure className="mt-8 sm:mt-14">
              <div className="overflow-hidden border border-[#D8CDBE]">
                <SafeImage
                  src="/images/photos/cafe-story-2.jpg"
                  fallback="/images/cafe-hero.jpg"
                  alt="Freshly roasted coffee beans beside moka pot espresso"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <figcaption className="mt-2 font-cafe-serif text-sm text-[#6B5449] italic">
                Estate beans roasted weekly
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* PRINTED TWO-COLUMN CAFE MENU WITH SIDE PHOTO THUMBNAILS */}
      <section id="menu" className="scroll-mt-12 relative overflow-x-clip border-t border-[#D8CDBE] bg-[#EDE6DA]/90 py-20 sm:py-24">
        <CoffeeRingWatermark className="absolute -top-10 -right-14 h-72 w-72 opacity-70" />

        <div className="cafe-fade relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9C4A33] uppercase">
              Printed Daily
            </p>
            <h2 className="font-cafe-serif mt-2 text-4xl font-medium text-[#231815] sm:text-5xl">
              The Counter Menu
            </h2>

            <div className="mt-7 flex items-center justify-center gap-8 border-b border-[#CFC2B0] pb-3" role="tablist">
              {MENU_CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer border-b-2 pb-2 font-cafe-serif text-lg tracking-wide transition-colors ${
                      active
                        ? 'border-[#9C4A33] font-semibold text-[#231815]'
                        : 'border-transparent text-[#6B5449] hover:text-[#231815]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="grid grid-cols-1 content-start gap-x-12 md:grid-cols-2 lg:col-span-8">
              {MENU_ITEMS[activeCategory].map((item) => (
                <div
                  key={item.name}
                  className="flex items-start justify-between gap-5 border-b border-dotted border-[#BDAF9B] py-4"
                >
                  <div>
                    <h3 className="font-cafe-serif text-xl font-semibold text-[#231815]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C483E]">
                      {item.desc}
                    </p>
                  </div>
                  <span className="shrink-0 pt-0.5 text-sm font-medium text-[#9C4A33] tabular-nums">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4 lg:border-l lg:border-[#CFC2B0] lg:pl-8">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#6B5449] uppercase">
                House Favourites
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                {FEATURED_THUMBS.map((fav) => (
                  <a
                    key={fav.name}
                    href={buildWhatsAppUrl(`Hello D7 Cafe, I would like to order ${fav.name} (${fav.price}).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border border-[#CFC2B0] bg-[#F4EFE6] p-1"
                  >
                    <div className="aspect-square overflow-hidden">
                      <SafeImage
                        src={fav.src}
                        fallback={fav.fallback}
                        alt={fav.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="py-2 text-center">
                      <p className="font-cafe-serif text-sm font-semibold text-[#231815]">
                        {fav.name}
                      </p>
                      <p className="text-[11px] text-[#9C4A33] tabular-nums">{fav.price}</p>
                    </div>
                  </a>
                ))}
              </div>
            </aside>
          </div>

          <p className="mt-10 text-center font-cafe-serif text-base text-[#5C483E] italic">
            Running late? Message us your order on WhatsApp and pick it up warm at the counter.
          </p>
        </div>
      </section>

      {/* WARM ESPRESSO CENTERED SIGN-OFF FOOTER */}
      <footer id="visit" className="scroll-mt-12 border-t border-[#D8CDBE] bg-[#231815] px-4 py-16 text-center text-[#E8DDD0]">
        <div className="mx-auto inline-block border-y border-[#9C4A33]/60 px-6 py-2">
          <p className="font-cafe-serif text-3xl tracking-[0.06em] text-[#FAF6F0]">D7 Cafe</p>
        </div>
        <p className="mt-4 text-xs tracking-[0.16em] text-[#C8B8A6] uppercase">
          Main Road · Open Daily · Takeaway &amp; Dine-in
        </p>
        <p className="mt-2 text-xs text-[#C8B8A6]">
          Mon–Fri 8:00 AM – 10:30 PM · Sat–Sun 7:30 AM – 11:30 PM
        </p>
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block border border-[#9C4A33] bg-[#9C4A33] px-8 py-3 text-[11px] font-medium tracking-[0.18em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#7F3A26]"
        >
          Order Ahead on WhatsApp
        </a>
      </footer>
    </div>
  );
}
