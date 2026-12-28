import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, Search, ShoppingBasket } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const MartBagScene = lazy(() => import('../components/three/MartBagScene'));

const CATEGORIES = ['All', 'Staples', 'Fresh', 'Dairy', 'Combos'];

const ITEMS = [
  { id: 'rice', cat: 'Staples', name: 'Ponni Boiled Rice (Aged)', unit: '5 kg', price: 340, src: '/images/photos/mart-rice.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'oil', cat: 'Staples', name: 'Cold-Pressed Gingelly Oil', unit: '1 L', price: 365, src: '/images/photos/mart-oil.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'eggs', cat: 'Dairy', name: 'Farm Brown Eggs', unit: '12 pcs', price: 126, src: '/images/photos/mart-eggs.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'veggies', cat: 'Fresh', name: 'Fresh Seasonal Vegetable Box', unit: '2.5 kg', price: 195, src: '/images/photos/mart-veggies.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'dal', cat: 'Staples', name: 'Unpolished Toor Dal', unit: '1 kg', price: 168, src: '/images/photos/mart-dal.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'milk', cat: 'Dairy', name: 'Fresh Farm Milk & Curd Pack', unit: '1 L + 500g', price: 108, src: '/images/photos/mart-dairy.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'dryfruits', cat: 'Fresh', name: 'Almonds & Roasted Cashews', unit: '500 g', price: 540, src: '/images/photos/mart-dryfruits.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'combo', cat: 'Combos', name: 'Monthly Family Maligai Combo', unit: '24 items', price: 3250, src: '/images/mart-hero.jpg', fallback: '/images/photos/mart-veggies.jpg' },
];

const FAQS = [
  { q: 'How fast is doorstep delivery?', a: 'Orders sent before 6:00 PM are packed and delivered the same day within 90 minutes.' },
  { q: 'How do I pay for my grocery order?', a: 'Pay cleanly via UPI or cash on delivery after verifying your items at the doorstep.' },
  { q: 'Can I send a handwritten monthly list instead?', a: 'Yes — tap the WhatsApp button below with zero items selected to send a photo or list.' },
];

export default function MartPage() {
  const heroRef = useRef(null);
  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');
  const [basket, setBasket] = useState({});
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
      scrub: 0.4,
      onUpdate: (self) => setScrollProgress(self.progress),
    });
    return () => st.kill();
  }, []);

  const updateQty = (id, delta) => {
    setBasket((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const c = { ...prev };
        delete c[id];
        return c;
      }
      return { ...prev, [id]: next };
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ITEMS.filter((item) => {
      const matchCat = activeCat === 'All' || item.cat === activeCat;
      const matchQuery = !q || item.name.toLowerCase().includes(q) || item.cat.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [activeCat, query]);

  const selected = useMemo(
    () =>
      ITEMS.filter((i) => basket[i.id] > 0).map((i) => ({
        ...i,
        qty: basket[i.id],
        total: i.price * basket[i.id],
      })),
    [basket]
  );
  const totalCount = useMemo(() => selected.reduce((s, i) => s + i.qty, 0), [selected]);
  const subtotal = useMemo(() => selected.reduce((s, i) => s + i.total, 0), [selected]);

  const waUrl = useMemo(() => {
    if (!selected.length) {
      return buildWhatsAppUrl('Hello D7 Mart, I would like to share my grocery list for doorstep delivery.');
    }
    const lines = selected.map((i) => `- ${i.name} (${i.unit}) × ${i.qty} = ₹${i.total}`).join('\n');
    return buildWhatsAppUrl(`Hello D7 Mart, please deliver:\n${lines}\n\nItems: ${totalCount}\nSubtotal: ₹${subtotal}`);
  }, [selected, totalCount, subtotal]);

  return (
    <div className="font-mart-sans min-h-screen bg-[#FFFFFF] pb-20 text-[#1A202C]">
      {/* BRIGHT OFFER STRIP */}
      <div className="bg-[#E9B949] px-4 py-1.5 text-center text-xs font-bold text-[#1B3A26]">
        Same-day doorstep delivery · Free delivery on orders above ₹500
      </div>

      {/* STICKY SEARCH & CATEGORY HEADER */}
      <header className="sticky top-9 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] bg-[#1B5E3A] text-white">
              <ShoppingBasket className="h-4 w-4" />
            </span>
            <span className="text-lg font-extrabold tracking-tight whitespace-nowrap text-[#1B5E3A]">
              D7 Mart
            </span>
          </div>

          <div className="relative order-3 w-full sm:order-2 sm:max-w-md">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rice, oil, eggs, vegetables..."
              aria-label="Search groceries"
              className="w-full rounded-[6px] border border-[#CBD5E1] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs focus:border-[#1B5E3A] focus:bg-white focus:outline-none sm:text-sm"
            />
          </div>

          <div className="order-2 rounded-[6px] bg-[#1B5E3A] px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-white tabular-nums sm:order-3">
            {totalCount} items · ₹{subtotal}
          </div>
        </div>

        {/* Category Pills */}
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto border-t border-[#F1F5F9] px-4 py-2 sm:px-6 lg:px-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`shrink-0 cursor-pointer rounded-[6px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                activeCat === cat
                  ? 'bg-[#1B5E3A] text-white'
                  : 'bg-[#F1F5F9] text-[#334155] hover:bg-[#E2E8F0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      {/* SHORT, COMPACT 3D GROCERY BAG HERO — products appear immediately below! */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="mart-tile-grid border-b border-[#DCE7E0]"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-4 py-5 sm:grid-cols-12 sm:px-6 sm:py-6 lg:px-8">
          <div className="sm:col-span-7">
            <span className="inline-block rounded-[4px] bg-[#1B5E3A]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#1B5E3A] uppercase">
              Daily Neighbourhood Pantry
            </span>
            <h1 className="mt-2 text-2xl leading-tight font-extrabold text-[#0F172A] sm:text-4xl">
              Fresh groceries packed to order &amp; sent straight on WhatsApp.
            </h1>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#475569] sm:text-sm">
              Tap <strong>Add</strong> on any aisle tile below — your itemized list builds
              automatically with exact weights and subtotal.
            </p>
          </div>

          <div className="relative h-[185px] w-full sm:col-span-5 sm:h-[215px]">
            {webglState.canRender ? (
              <WebGLBoundary
                fallback={
                  <SafeImage
                    src="/images/mart-hero.jpg"
                    fallback="/images/photos/mart-veggies.jpg"
                    alt="D7 Mart fresh groceries basket"
                    className="h-full w-full rounded-xl object-cover"
                  />
                }
              >
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center rounded-xl bg-white/60 text-xs font-semibold text-[#1B5E3A]">
                      Packing grocery bag…
                    </div>
                  }
                >
                  <MartBagScene scrollProgress={scrollProgress} active={heroVisible} />
                </Suspense>
              </WebGLBoundary>
            ) : (
              <SafeImage
                src="/images/mart-hero.jpg"
                fallback="/images/photos/mart-veggies.jpg"
                alt="Fresh grocery basket"
                loading="eager"
                className="h-full w-full rounded-xl object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* TIGHT, PRACTICAL E-COMMERCE AISLE GRID (8 real-photo tiles) */}
      <main id="aisles" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-5 flex items-baseline justify-between gap-2">
          <h2 className="text-lg font-extrabold text-[#0F172A] sm:text-2xl">
            {activeCat === 'All' ? 'Daily Groceries & Pantry' : `${activeCat} Aisle`}
          </h2>
          <span className="text-xs font-medium text-[#64748B]">{filtered.length} products</span>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-[8px] border border-[#E2E8F0] py-14 text-center">
            <p className="text-sm text-[#64748B]">No items match “{query}”.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCat('All');
              }}
              className="mt-3 cursor-pointer rounded-[6px] bg-[#1B5E3A] px-4 py-1.5 text-xs font-bold text-white"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filtered.map((item) => {
              const qty = basket[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[8px] border border-[#E2E8F0] bg-white transition-colors hover:border-[#1B5E3A]"
                >
                  <div className="aspect-square overflow-hidden bg-[#F8FAFC]">
                    <SafeImage
                      src={item.src}
                      fallback={item.fallback}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-4">
                    <span className="inline-block w-fit rounded-[3px] bg-[#EDF5F0] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1B5E3A] uppercase">
                      {item.cat}
                    </span>
                    <h3 className="mt-1.5 line-clamp-2 text-xs leading-snug font-bold text-[#0F172A] sm:text-sm">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[11px] font-medium text-[#64748B]">{item.unit}</p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <span className="text-sm font-extrabold text-[#0F172A] tabular-nums sm:text-base">
                        ₹{item.price}
                      </span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center rounded-[6px] bg-[#1B5E3A] text-white">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label={`Remove one ${item.name}`}
                            className="cursor-pointer px-2.5 py-1.5 text-xs font-bold"
                          >
                            −
                          </button>
                          <span className="px-1.5 text-xs font-bold tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label={`Add one more ${item.name}`}
                            className="cursor-pointer px-2.5 py-1.5 text-xs font-bold"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="cursor-pointer rounded-[6px] border border-[#1B5E3A] px-3.5 py-1.5 text-xs font-bold text-[#1B5E3A] transition-colors hover:bg-[#1B5E3A] hover:text-white"
                        >
                          Add
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* QUICK STORE FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="text-lg font-extrabold text-[#0F172A]">Delivery &amp; Ordering FAQ</h2>
        <div className="mt-4 divide-y divide-[#E2E8F0] rounded-[8px] border border-[#E2E8F0] bg-white">
          {FAQS.map((f, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={f.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left"
                >
                  <span className="text-xs font-bold text-[#0F172A] sm:text-sm">{f.q}</span>
                  <ChevronDown className={`h-4 w-4 shrink-0 text-[#1B5E3A] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <p className="border-t border-[#F1F5F9] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-[#475569]">
                    {f.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-[#E2E8F0] px-4 py-6 text-center text-xs text-[#64748B]">
        D7 Mart · Daily Groceries &amp; Pantry · WhatsApp: +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)} · Demo Showcase
      </footer>

      {/* STICKY BOTTOM WHATSAPP ORDER BAR */}
      <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#1B5E3A] bg-[#1B5E3A] text-white shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold tabular-nums sm:text-sm">
            {totalCount === 0
              ? 'Add groceries to build your list'
              : `${totalCount} items · Subtotal ₹${subtotal}`}
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-[6px] bg-[#E9B949] px-4 py-2 text-xs font-bold whitespace-nowrap text-[#1B3A26] hover:bg-[#DFAD3A] sm:text-sm"
          >
            Send Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
