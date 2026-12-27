import { useMemo, useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const PRODUCTS = [
  {
    id: 'sourdough',
    name: 'Country Sourdough Loaf',
    spec: '500g · 24-hour ferment',
    price: 280,
    src: '/images/photos/store-sourdough.jpg',
    fallback: '/images/store-hero.jpg',
  },
  {
    id: 'croissant',
    name: 'Artisan Bread & Pastry Box',
    spec: 'Laminated daily · Pure butter',
    price: 360,
    src: '/images/photos/store-croissant.jpg',
    fallback: '/images/cafe-hero.jpg',
  },
  {
    id: 'truffle',
    name: 'Dark Chocolate Truffle Cake',
    spec: '500g · 70% dark ganache',
    price: 680,
    src: '/images/photos/store-truffle.jpg',
    fallback: '/images/photos/cafe-tiramisu.webp',
  },
  {
    id: 'coffee-cake',
    name: 'Homemade Ghee Cake Loaf',
    spec: '400g · Filter coffee & cardamom',
    price: 420,
    src: '/images/store-hero.jpg',
    fallback: '/images/photos/cafe-tiramisu.webp',
  },
  {
    id: 'cupcakes',
    name: 'Hazelnut Ganache Cake Slice',
    spec: 'Box of 2 · Rich dark cocoa',
    price: 340,
    src: '/images/photos/store-cupcakes.jpg',
    fallback: '/images/photos/store-truffle.jpg',
  },
  {
    id: 'cookies',
    name: 'Patisserie Assorted Tasting Box',
    spec: 'Box of 6 · Macarons & brownies',
    price: 490,
    src: '/images/photos/store-cookies.jpg',
    fallback: '/images/store-hero.jpg',
  },
];

const DEMO_UPI_ID = 'd7store@upi';

function DemoQrMatrix() {
  const cells = [
    '11111010111',
    '10001001001',
    '10101011001',
    '10001001001',
    '11111010111',
    '00000101000',
    '10110110101',
    '01001001110',
    '11111011010',
    '10001000101',
    '11111010111',
  ];
  return (
    <div className="inline-flex flex-col items-center border border-[#D8C7B4] bg-white p-3">
      <svg width="128" height="128" viewBox="0 0 11 11" role="img" aria-label="Demo UPI QR code" shapeRendering="crispEdges">
        <rect width="11" height="11" fill="#FFFFFF" />
        {cells.map((row, y) =>
          row.split('').map((bit, x) =>
            bit === '1' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#3B2418" /> : null
          )
        )}
      </svg>
      <span className="mt-1.5 text-[10px] tracking-[0.14em] text-[#7A5E4B] uppercase">Scan to Pay (Demo)</span>
    </div>
  );
}

export default function StorePage() {
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentTab, setPaymentTab] = useState('upi');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [orderWhatsAppUrl, setOrderWhatsAppUrl] = useState('');

  const cartItems = useMemo(
    () => PRODUCTS.filter((p) => cart[p.id] > 0).map((p) => ({ ...p, qty: cart[p.id], lineTotal: p.price * cart[p.id] })),
    [cart]
  );
  const itemCount = useMemo(() => cartItems.reduce((s, i) => s + i.qty, 0), [cartItems]);
  const subtotal = useMemo(() => cartItems.reduce((s, i) => s + i.lineTotal, 0), [cartItems]);
  const deliveryFee = subtotal === 0 || subtotal >= 750 ? 0 : 50;
  const grandTotal = subtotal + deliveryFee;

  const updateQty = (id, delta) => {
    setCart((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) { const c = { ...prev }; delete c[id]; return c; }
      return { ...prev, [id]: next };
    });
  };

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(DEMO_UPI_ID).catch(() => {});
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!customerName.trim()) return setCheckoutError('Please enter your name.');
    if (customerPhone.replace(/\D/g, '').length < 10) return setCheckoutError('Please enter a valid 10-digit phone.');
    if (!deliveryAddress.trim()) return setCheckoutError('Please enter delivery address.');
    setCheckoutError('');
    const lines = cartItems.map((i) => `- ${i.name} × ${i.qty} = ₹${i.lineTotal}`).join('\n');
    const url = buildWhatsAppUrl(
      `Hello D7 Store (Artisan Bakery), DEMO ORDER:\n${lines}\n\nTotal: ₹${grandTotal}\nPayment: ${paymentTab === 'upi' ? `UPI Demo (${DEMO_UPI_ID})` : 'Card / Razorpay (Demo)'}\nName: ${customerName.trim()}\nPhone: ${customerPhone.trim()}\nAddress: ${deliveryAddress.trim()}\n(DEMO ONLY — No real money charged.)`
    );
    setOrderWhatsAppUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-[#FFFBF5] text-[#3B2418]">
      {/* CLASSIC CENTERED EMBLEM HEADER */}
      <header className="sticky top-9 z-40 border-b border-[#E8DACA] bg-[#FFFBF5]">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <a href="#bakes" className="text-xs tracking-[0.14em] text-[#7A5E4B] uppercase hover:text-[#3B2418]">Bakes</a>
          </div>
          <div className="text-center">
            <span className="font-store-serif inline-block border border-[#B86B35] px-3 py-1 text-base font-medium tracking-wide whitespace-nowrap text-[#3B2418] sm:text-lg">
              D7 Bakery
            </span>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="cursor-pointer rounded-[2px] bg-[#3B2418] px-3.5 py-1.5 text-xs font-medium whitespace-nowrap text-[#FFFBF5] tabular-nums hover:bg-[#523322]"
            >
              Bag ({itemCount})
            </button>
          </div>
        </div>
      </header>

      {/* SPLIT FULL-HEIGHT HERO */}
      <section className="grid min-h-[70vh] grid-cols-1 border-b border-[#E8DACA] lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden bg-[#EDE0D0]">
          <SafeImage
            src="/images/store-hero.jpg"
            fallback="/images/photos/store-croissant.jpg"
            alt="Warm fresh artisan bakery loaves and ghee cake at D7 Store"
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-14 lg:px-20">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#B86B35] uppercase">
            Small-Batch Artisan Patisserie
          </p>
          <h1 className="font-store-serif mt-4 text-4xl leading-[1.08] font-medium text-[#3B2418] sm:text-5xl lg:text-6xl">
            Baked warm each morning, delivered by noon.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-[1.8] text-[#7A5E4B] sm:text-base">
            Cultured butter pastries, dark chocolate cakes, and South Indian
            coffee bakes — packed fresh with zero preservatives.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#bakes" className="rounded-[2px] bg-[#B86B35] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-[#FFFBF5] uppercase hover:bg-[#9E5929]">
              Shop Today’s Bakes
            </a>
            <span className="text-xs text-[#7A5E4B]">Free delivery over ₹750</span>
          </div>
        </div>
      </section>

      {/* PHOTO-FIRST BAKERY CATALOG */}
      <section id="bakes" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#B86B35] uppercase">From the Oven</p>
            <h2 className="font-store-serif mt-1 text-3xl font-medium sm:text-4xl">Fresh Bakery Catalogue</h2>
          </div>
          <p className="text-xs text-[#7A5E4B]">DEMO CHECKOUT — No real money is charged.</p>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => {
            const qty = cart[p.id] || 0;
            return (
              <article key={p.id} className="group flex flex-col overflow-hidden border border-[#E8DACA] bg-white">
                <div className="aspect-[4/3] overflow-hidden bg-[#F5ECDF]">
                  <SafeImage
                    src={p.src}
                    fallback={p.fallback}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-store-serif text-lg leading-snug font-medium text-[#3B2418]">{p.name}</h3>
                    <span className="shrink-0 text-sm font-semibold text-[#B86B35] tabular-nums">₹{p.price}</span>
                  </div>
                  <p className="mt-1 flex-1 text-xs text-[#7A5E4B]">{p.spec}</p>
                  <div className="mt-5">
                    {qty > 0 ? (
                      <div className="flex items-center justify-between border-t border-[#E8DACA] pt-3">
                        <div className="inline-flex items-center border border-[#3B2418]">
                          <button type="button" onClick={() => updateQty(p.id, -1)} className="cursor-pointer px-3 py-1 text-sm">−</button>
                          <span className="px-3 text-xs font-semibold tabular-nums">{qty}</span>
                          <button type="button" onClick={() => updateQty(p.id, 1)} className="cursor-pointer px-3 py-1 text-sm">+</button>
                        </div>
                        <button type="button" onClick={() => setIsCartOpen(true)} className="cursor-pointer text-xs font-semibold underline underline-offset-4">View Bag →</button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => updateQty(p.id, 1)}
                        className="w-full cursor-pointer border border-[#3B2418] py-2.5 text-xs font-semibold tracking-[0.14em] text-[#3B2418] uppercase transition-colors hover:bg-[#3B2418] hover:text-[#FFFBF5]"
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

      {/* CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45" role="dialog" aria-modal="true">
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#E8DACA] bg-[#FFFBF5]">
            <div className="flex h-16 items-center justify-between border-b border-[#E8DACA] px-6">
              <h2 className="font-store-serif text-xl">Your Bag ({itemCount})</h2>
              <button type="button" onClick={() => setIsCartOpen(false)} className="cursor-pointer text-xs underline underline-offset-4">Close</button>
            </div>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cartItems.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#7A5E4B]">Your bag is empty.</p>
              ) : (
                <div className="divide-y divide-[#E8DACA]">
                  {cartItems.map((i) => (
                    <div key={i.id} className="flex items-center gap-3 py-4">
                      <SafeImage src={i.src} fallback={i.fallback} alt={i.name} className="h-14 w-14 shrink-0 border border-[#E8DACA] object-cover" />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-store-serif truncate text-sm font-medium">{i.name}</h3>
                        <p className="text-xs text-[#7A5E4B]">₹{i.price} × {i.qty} = ₹{i.lineTotal}</p>
                        <div className="mt-1.5 inline-flex items-center border border-[#D8C7B4]">
                          <button type="button" onClick={() => updateQty(i.id, -1)} className="cursor-pointer px-2 text-xs">−</button>
                          <span className="px-2 text-xs tabular-nums">{i.qty}</span>
                          <button type="button" onClick={() => updateQty(i.id, 1)} className="cursor-pointer px-2 text-xs">+</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="border-t border-[#E8DACA] bg-white px-6 py-5">
                <div className="flex justify-between text-sm"><span>Subtotal</span><span className="tabular-nums">₹{subtotal}</span></div>
                <div className="mt-1 flex justify-between text-sm text-[#7A5E4B]"><span>Delivery</span><span>{deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}</span></div>
                <div className="mt-2 flex justify-between border-t border-[#E8DACA] pt-2 text-base font-semibold"><span>Total</span><span className="tabular-nums">₹{grandTotal}</span></div>
                <button
                  type="button"
                  onClick={() => { setIsCartOpen(false); setCheckoutError(''); setOrderWhatsAppUrl(''); setIsCheckoutOpen(true); }}
                  className="mt-4 w-full cursor-pointer bg-[#B86B35] py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#9E5929]"
                >
                  Proceed to Pay
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* DEMO CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto border border-[#3B2418] bg-[#FFFBF5]">
            <div className="flex items-center justify-between bg-[#3B2418] px-5 py-2.5 text-xs text-[#FFFBF5]">
              <span>DEMO ONLY — No real money is charged.</span>
              <button type="button" onClick={() => setIsCheckoutOpen(false)} className="cursor-pointer underline">Close</button>
            </div>
            <form onSubmit={handleConfirm} className="p-6" noValidate>
              <div className="flex items-baseline justify-between border-b border-[#E8DACA] pb-3">
                <h2 className="font-store-serif text-2xl">Checkout</h2>
                <span className="font-semibold tabular-nums">₹{grandTotal}</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input type="text" value={customerName} onChange={(e) => { setCustomerName(e.target.value); if (checkoutError) setCheckoutError(''); }} placeholder="Full Name" aria-label="Full Name" className="w-full border border-[#D8C7B4] bg-white px-3 py-2 text-sm focus:border-[#3B2418] focus:outline-none" />
                <input type="tel" value={customerPhone} onChange={(e) => { setCustomerPhone(e.target.value); if (checkoutError) setCheckoutError(''); }} placeholder="Phone Number" aria-label="Phone Number" className="w-full border border-[#D8C7B4] bg-white px-3 py-2 text-sm focus:border-[#3B2418] focus:outline-none" />
              </div>
              <input type="text" value={deliveryAddress} onChange={(e) => { setDeliveryAddress(e.target.value); if (checkoutError) setCheckoutError(''); }} placeholder="Delivery Address" aria-label="Delivery Address" className="mt-3 w-full border border-[#D8C7B4] bg-white px-3 py-2 text-sm focus:border-[#3B2418] focus:outline-none" />

              <div className="mt-6 flex gap-6 border-b border-[#E8DACA]">
                <button type="button" onClick={() => setPaymentTab('upi')} className={`cursor-pointer border-b-2 pb-2 text-xs font-semibold uppercase ${paymentTab === 'upi' ? 'border-[#B86B35] text-[#3B2418]' : 'border-transparent text-[#7A5E4B]'}`}>UPI Payment (Demo)</button>
                <button type="button" onClick={() => setPaymentTab('card')} className={`cursor-pointer border-b-2 pb-2 text-xs font-semibold uppercase ${paymentTab === 'card' ? 'border-[#B86B35] text-[#3B2418]' : 'border-transparent text-[#7A5E4B]'}`}>Card / Razorpay (Demo)</button>
              </div>

              {paymentTab === 'upi' ? (
                <div className="mt-4 flex flex-col items-start gap-4 border border-[#E8DACA] bg-white p-4 sm:flex-row sm:items-center">
                  <DemoQrMatrix />
                  <div>
                    <p className="text-[11px] uppercase text-[#7A5E4B]">Demo UPI ID</p>
                    <div className="mt-1 flex items-center gap-2">
                      <code className="text-sm font-semibold">{DEMO_UPI_ID}</code>
                      <button type="button" onClick={handleCopyUpi} className="cursor-pointer border border-[#3B2418] px-2 py-0.5 text-[11px]">{copiedUpi ? 'Copied' : 'Copy'}</button>
                    </div>
                    <p className="mt-2 text-xs text-[#7A5E4B]">Total: ₹{grandTotal}. In production, customers pay via GPay, PhonePe, or Paytm.</p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 border border-[#E8DACA] bg-white p-4 text-xs leading-relaxed text-[#5C4435]">
                  Live Razorpay / UPI / Card gateways can be connected directly to your verified business bank account during launch. No real card details are collected here.
                </div>
              )}

              {checkoutError && <p role="alert" className="mt-3 text-xs text-[#991B1B]">{checkoutError}</p>}
              <button type="submit" className="mt-5 w-full cursor-pointer bg-[#3B2418] py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#523322]">
                {paymentTab === 'upi' ? 'Confirm & Send Screenshot on WhatsApp' : 'Send Order Summary on WhatsApp'}
              </button>
              {orderWhatsAppUrl && (
                <p role="status" className="mt-3 text-xs">
                  Order ready: <a href={orderWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Open WhatsApp →</a>
                </p>
              )}
            </form>
          </div>
        </div>
      )}

      <footer className="border-t border-[#E8DACA] px-4 py-6 text-center text-xs text-[#7A5E4B]">
        D7 Store &amp; Bakery · Sample patisserie demo · No real money is charged
      </footer>
    </div>
  );
}
