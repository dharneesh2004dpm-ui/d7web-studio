import { useMemo, useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const CATEGORIES = ['All', 'Staples', 'Fresh', 'Dairy', 'Combos'];

const ITEMS = [
  { id: 'rice', cat: 'Staples', name: 'Ponni Boiled Rice (Aged)', unit: '5 kg', price: 340, src: '/images/photos/mart-rice.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'oil', cat: 'Staples', name: 'Cold-Pressed Gingelly Oil', unit: '1 L', price: 365, src: '/images/photos/mart-oil.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'eggs', cat: 'Dairy', name: 'Farm Brown Eggs', unit: '12 pcs', price: 126, src: '/images/photos/mart-eggs.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'veggies', cat: 'Fresh', name: 'Fresh Seasonal Vegetable Box', unit: '2.5 kg', price: 195, src: '/images/photos/mart-veggies.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'dal', cat: 'Staples', name: 'Unpolished Toor Dal', unit: '1 kg', price: 168, src: '/images/photos/mart-dal.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'milk', cat: 'Dairy', name: 'Fresh Farm Milk & Curd Pack', unit: '1 L + 500g', price: 108, src: '/images/photos/mart-dairy.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'dryfruits', cat: 'Fresh', name: 'Almonds & Panruti Cashews', unit: '500 g', price: 540, src: '/images/photos/mart-dryfruits.jpg', fallback: '/images/mart-hero.jpg' },
  { id: 'combo', cat: 'Combos', name: 'Monthly Family Maligai Combo', unit: '24 items', price: 3250, src: '/images/mart-hero.jpg', fallback: '/images/photos/mart-veggies.jpg' },
];

export default function MartPage() {
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');
  const [basket, setBasket] = useState({});

  const updateQty = (id, delta) => {
    setBasket((prev) => {
      const next = (prev[id] || 0) + delta;
      if (next <= 0) { const c = { ...prev }; delete c[id]; return c; }
      return { ...prev, [id]: next };
    });
  };

  const filtered = useMemo(() => {
    return ITEMS.filter((item) => {
      const matchCat = activeCat === 'All' || item.cat === activeCat;
      const matchQuery = !query.trim() || item.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchCat && matchQuery;
    });
  }, [activeCat, query]);

  const selected = useMemo(
    () => ITEMS.filter((i) => basket[i.id] > 0).map((i) => ({ ...i, qty: basket[i.id], total: i.price * basket[i.id] })),
    [basket]
  );
  const totalCount = useMemo(() => selected.reduce((s, i) => s + i.qty, 0), [selected]);
  const subtotal = useMemo(() => selected.reduce((s, i) => s + i.total, 0), [selected]);

  const waUrl = useMemo(() => {
    if (!selected.length) return buildWhatsAppUrl('Hello D7 Mart, I would like to share my grocery list for doorstep delivery.');
    const lines = selected.map((i) => `- ${i.name} (${i.unit}) × ${i.qty} = ₹${i.total}`).join('\n');
    return buildWhatsAppUrl(`Hello D7 Mart, please deliver:\n${lines}\n\nItems: ${totalCount}\nSubtotal: ₹${subtotal}`);
  }, [selected, totalCount, subtotal]);

  return (
    <div className="font-mart-sans min-h-screen bg-[#FFFFFF] pb-20 text-[#1A202C]">
      {/* COMPACT PROMO BANNER STRIP */}
      <div className="bg-[#E9B949] px-4 py-1.5 text-center text-xs font-semibold text-[#1B3A26]">
        Same-day doorstep delivery · Free delivery on orders above ₹500
      </div>

      {/* PRACTICAL STICKY SEARCH + CATEGORY HEADER */}
      <header className="sticky top-9 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#1B5E3A]" />
            <span className="text-lg font-extrabold tracking-tight whitespace-nowrap text-[#1B5E3A]">D7 Mart</span>
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rice, oil, eggs, vegetables..."
            aria-label="Search groceries"
            className="order-3 w-full rounded-[6px] border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2 text-xs focus:border-[#1B5E3A] focus:outline-none sm:order-2 sm:max-w-md sm:text-sm"
          />

          <div className="order-2 rounded-[6px] bg-[#1B5E3A] px-3.5 py-1.5 text-xs font-bold whitespace-nowrap text-white tabular-nums sm:order-3">
            {totalCount} items · ₹{subtotal}
          </div>
        </div>

        {/* Category Strip */}
        <div className="no-scrollbar mx-auto flex max-w-7xl gap-2 overflow-x-auto border-t border-[#F1F5F9] px-4 py-2 sm:px-6 lg:px-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`shrink-0 cursor-pointer rounded-[4px] px-3.5 py-1.5 text-xs font-semibold transition-colors ${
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

      {/* TIGHT, PRACTICAL E-COMMERCE AISLE GRID (real photo on EVERY item) */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6 flex items-baseline justify-between gap-2">
          <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
            {activeCat === 'All' ? 'Daily Groceries & Pantry' : `${activeCat} Aisle`}
          </h1>
          <span className="text-xs text-[#64748B]">{filtered.length} products</span>
        </div>

        {filtered.length === 0 ? (
          <p className="border border-[#E2E8F0] py-14 text-center text-sm text-[#64748B]">
            No items match “{query}”. Clear search to view all groceries.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {filtered.map((item) => {
              const qty = basket[item.id] || 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-white transition-colors hover:border-[#1B5E3A]"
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
                    <span className="text-[10px] font-bold tracking-wider text-[#1B5E3A] uppercase">{item.cat}</span>
                    <h2 className="mt-1 line-clamp-2 text-xs leading-snug font-bold text-[#0F172A] sm:text-sm">
                      {item.name}
                    </h2>
                    <p className="mt-1 text-[11px] text-[#64748B]">{item.unit}</p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                      <span className="text-sm font-extrabold text-[#0F172A] tabular-nums sm:text-base">₹{item.price}</span>

                      {qty > 0 ? (
                        <div className="inline-flex items-center rounded-[4px] bg-[#1B5E3A] text-white">
                          <button type="button" onClick={() => updateQty(item.id, -1)} className="cursor-pointer px-2 py-1 text-xs font-bold">−</button>
                          <span className="px-1.5 text-xs font-bold tabular-nums">{qty}</span>
                          <button type="button" onClick={() => updateQty(item.id, 1)} className="cursor-pointer px-2 py-1 text-xs font-bold">+</button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="cursor-pointer rounded-[4px] border border-[#1B5E3A] px-3 py-1 text-xs font-bold text-[#1B5E3A] transition-colors hover:bg-[#1B5E3A] hover:text-white"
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

      <footer className="border-t border-[#E2E8F0] px-4 py-6 text-center text-xs text-[#64748B]">
        D7 Mart · Neighbourhood Maligai &amp; Supermarket
      </footer>

      {/* STICKY BOTTOM WHATSAPP ORDER BAR */}
      <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#1B5E3A] bg-[#1B5E3A] text-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-medium tabular-nums sm:text-sm">
            {totalCount === 0 ? 'Add groceries to build your list' : `${totalCount} items · Subtotal ₹${subtotal}`}
          </div>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-[4px] bg-[#E9B949] px-4 py-2 text-xs font-bold whitespace-nowrap text-[#1B3A26] hover:bg-[#DFAD3A] sm:text-sm"
          >
            Send Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
