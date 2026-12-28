import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ShoppingBag, X } from 'lucide-react';
import { buildWhatsAppUrl, WHATSAPP_NUMBER } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';
import WebGLBoundary from '../components/WebGLBoundary';
import { probeWebGLSupport } from '../utils/webglSupport';

gsap.registerPlugin(ScrollTrigger);

const BakeryCakeScene = lazy(() => import('../components/three/BakeryCakeScene'));

const PRODUCTS = [
  {
    id: 'sourdough',
    name: 'Country Sourdough Loaf',
    spec: '500g · 24-hour natural ferment',
    tag: 'FRESH 7 AM',
    price: 280,
    src: '/images/photos/store-sourdough.jpg',
    fallback: '/images/store-hero.jpg',
  },
  {
    id: 'croissant',
    name: 'Artisan Bread & Pastry Box',
    spec: 'Laminated daily · Pure butter',
    tag: 'BESTSELLER',
    price: 360,
    src: '/images/photos/store-croissant.jpg',
    fallback: '/images/cafe-hero.jpg',
  },
  {
    id: 'truffle',
    name: 'Dark Chocolate Truffle Cake',
    spec: '500g · 70% dark ganache',
    tag: 'SIGNATURE',
    price: 680,
    src: '/images/photos/store-truffle.jpg',
    fallback: '/images/photos/cafe-tiramisu.webp',
  },
  {
    id: 'coffee-cake',
    name: 'Homemade Ghee Cake Loaf',
    spec: '400g · Filter coffee & cardamom',
    tag: 'HOUSE BAKE',
    price: 420,
    src: '/images/store-hero.jpg',
    fallback: '/images/photos/cafe-tiramisu.webp',
  },
  {
    id: 'cupcakes',
    name: 'Hazelnut Ganache Cake Slice',
    spec: 'Box of 2 · Rich dark cocoa',
    tag: 'SMALL BATCH',
    price: 340,
    src: '/images/photos/store-cupcakes.jpg',
    fallback: '/images/photos/store-truffle.jpg',
  },
  {
    id: 'cookies',
    name: 'Patisserie Assorted Tasting Box',
    spec: 'Box of 6 · Macarons & brownies',
    tag: 'GIFT BOX',
    price: 490,
    src: '/images/photos/store-cookies.jpg',
    fallback: '/images/store-hero.jpg',
  },
];

const DEMO_REVIEWS = [
  { name: 'Anitha M.', item: 'Truffle Cake', quote: 'Rich dark cocoa, not overly sweet. Ordered twice in one month for family dinners.' },
  { name: 'Vikram T.', item: 'Country Sourdough', quote: 'Blistered crust and soft open crumb — genuinely tastes pulled straight out of a stone oven.' },
  { name: 'Sneha K.', item: 'Tasting Box', quote: 'Packed neatly in butter-paper boxes with zero mess. Lovely gift option.' },
];

const FAQS = [
  { q: 'When are daily loaves pulled from the oven?', a: 'Sourdough and butter pastries come out at 7:30 AM and cakes are glazed fresh by 10:30 AM.' },
  { q: 'Are eggless cake options available?', a: 'Yes, our Ghee Cake Loaf and Truffle Cake can both be baked eggless on request via WhatsApp.' },
  { q: 'Is the online payment real in this demo?', a: 'No. This page is a live portfolio DEMO ONLY — no real money is charged and no real card details are collected.' },
  { q: 'How does same-day delivery work?', a: 'Orders confirmed before 11:00 AM are packed in insulated kraft boxes and delivered by early afternoon.' },
];

function DemoQrPlaceholder() {
  return (
    <div
      role="img"
      aria-label="Non-scannable demo payment placeholder"
      className="flex h-[142px] w-[142px] shrink-0 flex-col items-center justify-center border-2 border-dashed border-[#B86B35] bg-[#FCEFE2] p-3 text-center select-none"
    >
      <span className="font-store-serif text-xl font-bold tracking-[0.16em] text-[#3B2418] uppercase">
        DEMO
      </span>
      <span className="mt-1 text-[10px] font-semibold tracking-[0.1em] text-[#8E4B1D] uppercase">
        Placeholder Only
      </span>
      <span className="mt-1.5 text-[9px] leading-tight text-[#7A5E4B]">
        Not a scannable payment QR
      </span>
    </div>
  );
}

export default function StorePage() {
  const pageRef = useRef(null);
  const heroRef = useRef(null);

  const [webglState] = useState(() => probeWebGLSupport());
  const [heroVisible, setHeroVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentTab, setPaymentTab] = useState('upi');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderWhatsAppUrl, setOrderWhatsAppUrl] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [bouncedId, setBouncedId] = useState(null);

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
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const cartItems = useMemo(
    () =>
      PRODUCTS.filter((p) => cart[p.id] > 0).map((p) => ({
        ...p,
        qty: cart[p.id],
        lineTotal: p.price * cart[p.id],
      })),
    [cart]
  );
  const itemCount = useMemo(() => cartItems.reduce((s, i) => s + i.qty, 0), [cartItems]);
  const subtotal = useMemo(() => cartItems.reduce((s, i) => s + i.lineTotal, 0), [cartItems]);
  const deliveryFee = subtotal === 0 || subtotal >= 750 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) {
        const c = { ...prev };
        delete c[id];
        return c;
      }
      return { ...prev, [id]: next };
    });
    if (delta > 0) {
      setBouncedId(id);
      window.setTimeout(() => setBouncedId(null), 260);
    }
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return setCheckoutError('Please enter your name.');
    if (customerPhone.replace(/\D/g, '').length < 10) return setCheckoutError('Please enter a valid 10-digit phone.');
    if (!deliveryAddress.trim()) return setCheckoutError('Please enter delivery address.');
    setCheckoutError('');
    const lines = cartItems.map((i) => `- ${i.name} × ${i.qty} = ₹${i.lineTotal}`).join('\n');
    const url = buildWhatsAppUrl(
      `Hello D7 Bakery (Store), DEMO ORDER:\n${lines}\n\nTotal: ₹${grandTotal}\nPayment: ${
        paymentTab === 'upi' ? 'UPI Payment (Demo Placeholder)' : 'Razorpay (Demo)'
      }\nName: ${customerName.trim()}\nPhone: ${customerPhone.trim()}\nAddress: ${deliveryAddress.trim()}\n(DEMO ONLY — No real money charged.)`
    );
    setOrderWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div ref={pageRef} className="store-butter-paper min-h-screen text-[#3B2418]">
      {/* CLASSIC CENTERED EMBLEM HEADER */}
      <header className="relative z-30 border-b border-[#E6D4BE] bg-[#FFFBF4]">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a href="#bakes" className="text-xs tracking-[0.14em] text-[#7A5E4B] uppercase hover:text-[#3B2418]">
              Bakes
            </a>
            <a href="#faq" className="hidden text-xs tracking-[0.14em] text-[#7A5E4B] uppercase hover:text-[#3B2418] sm:inline">
              FAQ
            </a>
          </div>
          <div className="text-center">
            <span className="font-store-serif inline-block border-2 border-dashed border-[#B86B35] px-3 py-1 text-base font-semibold tracking-wide whitespace-nowrap text-[#3B2418] sm:text-lg">
              D7 Bakery
            </span>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#3B2418] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#FFFBF4] tabular-nums transition-transform duration-200 hover:bg-[#523322] ${
                bouncedId ? 'scale-105' : ''
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Bag ({itemCount})
            </button>
          </div>
        </div>
      </header>

      {/* SPLIT FULL-HEIGHT HERO — Fresh Story + 3D Layered Cake */}
      <section
        ref={heroRef}
        data-webgl-active={String(webglState.canRender)}
        className="grid min-h-[78vh] grid-cols-1 border-b border-[#E6D4BE] lg:grid-cols-2"
      >
        {/* Left: Warm butter-paper hero copy */}
        <div className="flex flex-col justify-center px-6 py-12 sm:px-14 lg:px-16 lg:py-16">
          <p className="inline-flex w-fit -rotate-1 border border-dashed border-[#B86B35] bg-[#FCEFE2] px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-[#9E5221] uppercase">
            Small-Batch Artisan Patisserie
          </p>
          <h1 className="font-store-serif mt-5 text-4xl leading-[1.06] font-medium text-[#3B2418] sm:text-5xl lg:text-[3.75rem]">
            Baked warm each morning, delivered by noon.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-[1.85] text-[#6B503F] sm:text-base">
            Cultured butter pastries, dark chocolate truffle cakes, and signature
            coffee loaves — glazed by hand and packed in butter paper.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#bakes"
              className="rounded-[4px] bg-[#B86B35] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFBF4] uppercase transition-colors hover:bg-[#9E5929]"
            >
              Shop Today’s Bakes
            </a>
            <span className="text-xs text-[#7A5E4B]">Free delivery over ₹750</span>
          </div>
          <p className="mt-7 inline-flex w-fit items-center gap-2 border-l-2 border-[#B86B35] pl-3 text-xs font-medium text-[#7A5E4B]">
            DEMO ONLY — No real money is charged.
          </p>
        </div>

        {/* Right: 3D Layered Cake — layers separate gently on scroll */}
        <div className="relative order-first flex min-h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBF0E1] via-[#F7E6D1] to-[#EED5B8] lg:order-last lg:min-h-[540px]">
          {webglState.canRender ? (
            <WebGLBoundary
              fallback={
                <SafeImage
                  src="/images/store-hero.jpg"
                  fallback="/images/photos/store-croissant.jpg"
                  alt="Warm fresh artisan bakery cakes at D7 Bakery"
                  className="h-full w-full object-cover"
                />
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center font-store-serif text-sm text-[#7A5E4B]">
                    Setting the cake stand…
                  </div>
                }
              >
                <BakeryCakeScene scrollProgress={scrollProgress} active={heroVisible} />
              </Suspense>
            </WebGLBoundary>
          ) : (
            <SafeImage
              src="/images/store-hero.jpg"
              fallback="/images/photos/store-croissant.jpg"
              alt="Warm fresh artisan bakery cakes at D7 Bakery"
              loading="eager"
              className="h-full w-full object-cover"
            />
          )}

          <span className="pointer-events-none absolute right-5 bottom-4 hidden font-store-serif text-xs text-[#6B4E3B]/80 italic sm:inline">
            Scroll to lift cake layers
          </span>
        </div>
      </section>

      {/* PHOTO-FIRST BAKERY CATALOG WITH HAND-STAMPED PRICE TAGS */}
      <section id="bakes" className="scroll-mt-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#B86B35] uppercase">
              From the Oven
            </p>
            <h2 className="font-store-serif mt-1 text-3xl font-medium sm:text-4xl">
              Fresh Bakery Catalogue
            </h2>
          </div>
          <span className="w-fit border border-dashed border-[#B86B35] bg-[#FCEFE2] px-3 py-1 text-[11px] font-semibold text-[#8E4B1D]">
            DEMO ONLY — No real money is charged.
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => {
            const qty = cart[p.id] || 0;
            const bouncing = bouncedId === p.id;
            return (
              <article
                key={p.id}
                className="group relative flex flex-col overflow-hidden border border-[#E6D4BE] bg-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F5ECDF]">
                  <SafeImage
                    src={p.src}
                    fallback={p.fallback}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  {/* Hand-stamped rotating price tag */}
                  <span className="font-store-serif absolute right-3 bottom-3 -rotate-2 border border-dashed border-[#3B2418]/40 bg-[#FFF8ED] px-2.5 py-1 text-sm font-semibold text-[#3B2418] shadow-sm tabular-nums">
                    ₹{p.price}
                  </span>
                  <span className="absolute top-3 left-3 bg-[#3B2418]/88 px-2 py-0.5 text-[9px] font-bold tracking-[0.16em] text-[#FCEFE2] uppercase">
                    {p.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-store-serif text-lg leading-snug font-medium text-[#3B2418]">
                    {p.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs text-[#7A5E4B]">{p.spec}</p>

                  <div className="mt-5">
                    {qty > 0 ? (
                      <div className="flex items-center justify-between border-t border-dashed border-[#DFCEB9] pt-3">
                        <div className="inline-flex items-center border border-[#3B2418]">
                          <button
                            type="button"
                            onClick={() => updateQty(p.id, -1)}
                            aria-label={`Decrease quantity of ${p.name}`}
                            className="cursor-pointer px-3 py-1 text-sm hover:bg-[#F5ECDF]"
                          >
                            −
                          </button>
                          <span className="px-3 text-xs font-semibold tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(p.id, 1)}
                            aria-label={`Increase quantity of ${p.name}`}
                            className="cursor-pointer px-3 py-1 text-sm hover:bg-[#F5ECDF]"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsCartOpen(true)}
                          className="cursor-pointer text-xs font-semibold text-[#B86B35] underline underline-offset-4"
                        >
                          View Bag →
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, 1)}
                        className={`w-full cursor-pointer border border-[#3B2418] py-2.5 text-xs font-semibold tracking-[0.14em] text-[#3B2418] uppercase transition-all hover:bg-[#3B2418] hover:text-[#FFFBF4] ${
                          bouncing ? 'scale-95' : ''
                        }`}
                      >
                        Add to Bag
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BAKERY NOTES (Demo Content labeled) */}
      <section className="border-t border-[#E6D4BE] bg-[#F7EBDD] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-7 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-store-serif text-3xl text-[#3B2418]">Kind Words from Regulars</h2>
            <span className="border border-dashed border-[#B86B35] bg-white px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-[#8E4B1D] uppercase">
              Sample Reviews · Demo Content
            </span>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {DEMO_REVIEWS.map((r) => (
              <blockquote key={r.name} className="border border-[#E3CEB4] bg-[#FFFBF4] p-5">
                <p className="font-store-serif text-base leading-relaxed text-[#3B2418] italic">
                  “{r.quote}”
                </p>
                <footer className="mt-4 flex items-center justify-between text-xs text-[#7A5E4B]">
                  <span className="font-semibold text-[#3B2418]">{r.name}</span>
                  <span>{r.item}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-10 mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <p className="text-center text-[11px] font-medium tracking-[0.22em] text-[#B86B35] uppercase">
          Questions
        </p>
        <h2 className="font-store-serif mt-1 text-center text-3xl">Baking &amp; Delivery FAQ</h2>
        <div className="mt-8 divide-y divide-[#E6D4BE] border-t border-b border-[#3B2418]/40 bg-white">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-store-serif text-base font-medium text-[#3B2418]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#B86B35] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="border-t border-[#F0E4D4] bg-[#FFFBF4] px-5 py-4 text-sm leading-relaxed text-[#6B503F]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SLIDE-OVER CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#E8DACA] bg-[#FFFBF4]">
            <div className="flex h-16 items-center justify-between border-b border-[#E8DACA] px-6">
              <h2 className="font-store-serif text-xl">Your Bag ({itemCount})</h2>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="inline-flex cursor-pointer items-center gap-1 text-xs underline underline-offset-4"
              >
                <X className="h-3.5 w-3.5" /> Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#7A5E4B]">Your bag is empty.</p>
              ) : (
                <div className="divide-y divide-[#E8DACA]">
                  {cartItems.map((i) => (
                    <div key={i.id} className="flex items-center gap-3 py-4">
                      <SafeImage
                        src={i.src}
                        fallback={i.fallback}
                        alt={i.name}
                        className="h-14 w-14 shrink-0 border border-[#E8DACA] object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-store-serif truncate text-sm font-medium">{i.name}</h3>
                        <p className="text-xs text-[#7A5E4B]">
                          ₹{i.price} × {i.qty} = ₹{i.lineTotal}
                        </p>
                        <div className="mt-1.5 inline-flex items-center border border-[#D8C7B4]">
                          <button type="button" onClick={() => updateQty(i.id, -1)} className="cursor-pointer px-2 text-xs">
                            −
                          </button>
                          <span className="px-2 text-xs tabular-nums">{i.qty}</span>
                          <button type="button" onClick={() => updateQty(i.id, 1)} className="cursor-pointer px-2 text-xs">
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="border-t border-[#E8DACA] bg-white px-6 py-5">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span className="tabular-nums">₹{subtotal}</span>
                </div>
                <div className="mt-1 flex justify-between text-sm text-[#7A5E4B]">
                  <span>Delivery</span>
                  <span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span>
                </div>
                <div className="mt-2 flex justify-between border-t border-[#E8DACA] pt-2 text-base font-semibold">
                  <span>Total</span>
                  <span className="tabular-nums">₹{grandTotal}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsCartOpen(false);
                    setCheckoutError('');
                    setOrderWhatsAppUrl('');
                    setIsCheckoutOpen(true);
                  }}
                  className="mt-4 w-full cursor-pointer bg-[#B86B35] py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#9E5929]"
                >
                  Proceed to Pay
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEMO CHECKOUT MODAL — ZERO REAL CARD INPUTS */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Demo Checkout">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto border-2 border-[#3B2418] bg-[#FFFBF4]">
            <div className="flex items-center justify-between bg-[#3B2418] px-5 py-2.5 text-xs font-medium text-[#FFFBF4]">
              <span>DEMO ONLY — No real money is charged.</span>
              <button type="button" onClick={() => setIsCheckoutOpen(false)} className="cursor-pointer underline">
                Close
              </button>
            </div>
            <form onSubmit={handleConfirm} className="p-6" noValidate>
              <div className="flex items-baseline justify-between border-b border-[#E8DACA] pb-3">
                <h2 className="font-store-serif text-2xl">Checkout</h2>
                <span className="font-semibold tabular-nums">₹{grandTotal}</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    if (checkoutError) setCheckoutError('');
                  }}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="w-full border border-[#D8C7B4] bg-white px-3 py-2 text-sm focus:border-[#3B2418] focus:outline-none"
                />
                <input
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    if (checkoutError) setCheckoutError('');
                  }}
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  className="w-full border border-[#D8C7B4] bg-white px-3 py-2 text-sm focus:border-[#3B2418] focus:outline-none"
                />
              </div>
              <input
                type="text"
                value={deliveryAddress}
                onChange={(e) => {
                  setDeliveryAddress(e.target.value);
                  if (checkoutError) setCheckoutError('');
                }}
                placeholder="Delivery Address"
                aria-label="Delivery Address"
                className="mt-3 w-full border border-[#D8C7B4] bg-white px-3 py-2 text-sm focus:border-[#3B2418] focus:outline-none"
              />

              <div className="mt-6 flex gap-6 border-b border-[#E8DACA]">
                <button
                  type="button"
                  onClick={() => setPaymentTab('upi')}
                  className={`cursor-pointer border-b-2 pb-2 text-xs font-semibold uppercase ${
                    paymentTab === 'upi' ? 'border-[#B86B35] text-[#3B2418]' : 'border-transparent text-[#7A5E4B]'
                  }`}
                >
                  UPI Payment (Demo)
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentTab('card')}
                  className={`cursor-pointer border-b-2 pb-2 text-xs font-semibold uppercase ${
                    paymentTab === 'card' ? 'border-[#B86B35] text-[#3B2418]' : 'border-transparent text-[#7A5E4B]'
                  }`}
                >
                  Razorpay (Demo)
                </button>
              </div>

              {paymentTab === 'upi' ? (
                <div className="mt-4 flex flex-col items-start gap-4 border border-[#E8DACA] bg-white p-4 sm:flex-row sm:items-center">
                  <DemoQrPlaceholder />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.12em] text-[#8E4B1D] uppercase">
                      Demo Preview Only
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#3B2418]">
                      Real UPI QR &amp; ID connected at launch
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#7A5E4B]">
                      Order Total: ₹{grandTotal}. No real UPI ID is shown here and no payment can be initiated from this demo placeholder.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 border border-[#E8DACA] bg-white p-4 text-xs leading-relaxed text-[#5C4435]">
                  <p className="font-semibold text-[#3B2418]">Razorpay Gateway Preview (Demo Only)</p>
                  <p className="mt-1">
                    Live Razorpay / UPI / NetBanking checkout connects directly to your verified
                    business account at launch. No real card details are collected here.
                  </p>
                </div>
              )}

              {checkoutError && (
                <p role="alert" className="mt-3 text-xs text-[#991B1B]">
                  {checkoutError}
                </p>
              )}

              <button
                type="submit"
                className="mt-5 w-full cursor-pointer bg-[#3B2418] py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#523322]"
              >
                {paymentTab === 'upi' ? 'Confirm & Send Screenshot on WhatsApp' : 'Send Order Summary on WhatsApp'}
              </button>
              {orderWhatsAppUrl && (
                <p role="status" className="mt-3 text-xs">
                  Order ready:{' '}
                  <a href={orderWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                    Open WhatsApp →
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      <footer className="border-t border-[#E6D4BE] bg-[#3B2418] px-4 py-10 text-[#F7EBDD] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-store-serif text-2xl">D7 Bakery</p>
            <p className="mt-1 text-xs text-[#DFC8B0]">
              Fresh daily 7:30 AM – 8:00 PM · DEMO ONLY — No real money is charged
            </p>
          </div>
          <a
            href={buildWhatsAppUrl('Hello D7 Bakery, I would like to place a custom cake enquiry.')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-[#FCEFE2] underline underline-offset-4"
          >
            WhatsApp · +{WHATSAPP_NUMBER.slice(0, 2)} {WHATSAPP_NUMBER.slice(2, 7)} {WHATSAPP_NUMBER.slice(7)}
          </a>
        </div>
      </footer>
    </div>
  );
}
