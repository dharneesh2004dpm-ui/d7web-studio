import { useState } from 'react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import SafeImage from '../components/SafeImage';

const MENU_CATEGORIES = ['Coffee', 'Pastries', 'Desserts'];

const MENU_ITEMS = {
  Coffee: [
    { name: 'Brass Filter Coffee', price: '₹90', desc: 'Traditional Chikmagalur decoction & frothy farm milk.' },
    { name: 'D7 Roast Cold Brew', price: '₹160', desc: '18-hour cold steep served over crystal ice.' },
    { name: 'Pour-Over Single Origin', price: '₹190', desc: 'Washed Arabica, notes of cocoa and toasted almond.' },
    { name: 'Hazelnut Cappuccino', price: '₹180', desc: 'Double espresso, velvet microfoam, house hazelnut.' },
    { name: 'Dark Mocha Latte', price: '₹210', desc: '70% couverture cocoa melted into fresh espresso.' },
    { name: 'Espresso Tonic', price: '₹170', desc: 'Botanical tonic, bright espresso, orange zest.' },
  ],
  Pastries: [
    { name: 'French Butter Croissant', price: '₹140', desc: '27-layer laminated pastry baked fresh at 7:30 AM.' },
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

export default function CafePage() {
  const [activeCategory, setActiveCategory] = useState('Coffee');
  const orderUrl = buildWhatsAppUrl('Hello D7 Cafe, I would like to place an order.');

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#231815]">
      {/* Vintage European Espresso Bar — Centered Emblem Header */}
      <header className="border-b border-[#D8CDBE] bg-[#F4EFE6]">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 sm:px-6 lg:px-8">
          <nav aria-label="Left cafe links" className="flex items-center gap-4 sm:gap-6">
            <a href="#story" className="text-xs tracking-[0.14em] text-[#6B5449] uppercase transition-colors hover:text-[#9C4A33]">
              Story
            </a>
            <a href="#menu" className="text-xs tracking-[0.14em] text-[#6B5449] uppercase transition-colors hover:text-[#9C4A33]">
              Menu
            </a>
          </nav>

          <div className="text-center">
            <span className="font-cafe-serif text-2xl font-semibold tracking-[0.06em] whitespace-nowrap text-[#231815] sm:text-3xl">
              D7 CAFE
            </span>
          </div>

          <div className="flex items-center justify-end gap-4 sm:gap-6">
            <a href="#visit" className="hidden text-xs tracking-[0.14em] text-[#6B5449] uppercase transition-colors hover:text-[#9C4A33] sm:inline">
              Visit
            </a>
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium tracking-[0.12em] whitespace-nowrap text-[#9C4A33] uppercase underline underline-offset-4"
            >
              Order
            </a>
          </div>
        </div>
      </header>

      {/* FULL-BLEED ATMOSPHERIC BANNER HERO with centered serif title */}
      <section className="relative flex min-h-[72vh] w-full items-center justify-center overflow-hidden bg-[#1B120F]">
        <SafeImage
          src="/images/cafe-hero.jpg"
          fallback="/images/cafe-story-1.jpg"
          alt="Warm espresso bar latte art and croissant at D7 Cafe"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1A100C]/55"
        />
        <div className="relative z-10 mx-auto max-w-2xl px-6 text-center text-[#F4EFE6]">
          <p className="text-[11px] font-medium tracking-[0.26em] text-[#E6D5C3] uppercase">
            Specialty Coffee Roasters · Since 2021
          </p>
          <h1 className="font-cafe-serif mt-4 text-6xl leading-[0.98] font-medium tracking-[0.01em] text-[#FAF6F0] sm:text-7xl lg:text-8xl">
            D7 Cafe
          </h1>
          <p className="font-cafe-serif mx-auto mt-5 max-w-lg text-xl leading-relaxed text-[#F0E5D7] italic sm:text-2xl">
            Small-batch espresso, brass-davara filter coffee, and warm morning bakes.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
            <a
              href="#menu"
              className="rounded-[2px] bg-[#9C4A33] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#823C29]"
            >
              Explore the Menu
            </a>
            <a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[2px] border border-[#E6D5C3]/70 px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#FAF6F0] hover:text-[#231815]"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ASYMMETRIC STORY STRIP — 2 vertical editorial photos */}
      <section id="story" className="scroll-mt-12 mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9C4A33] uppercase">
              Our Roasting Bar
            </p>
            <h2 className="font-cafe-serif mt-4 text-4xl leading-[1.08] font-medium text-[#231815] sm:text-5xl">
              Roasted slow, poured unhurried.
            </h2>
            <p className="mt-5 text-sm leading-[1.85] text-[#5C483E]">
              Every morning begins with medium-roast Chikmagalur Arabica dialed in
              for both classic South Indian filter decoction and European espresso.
              Our pastry table comes straight from the oven at half past seven.
            </p>
            <p className="mt-5 border-t border-[#D8CDBE] pt-4 text-xs tracking-[0.12em] text-[#6B5449] uppercase">
              Open Daily · 8:00 AM – 10:30 PM
            </p>
          </div>

          <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-8 lg:pl-8">
            <figure>
              <div className="overflow-hidden border border-[#D8CDBE]">
                <SafeImage
                  src="/images/cafe-story-1.jpg"
                  fallback="/images/cafe-hero.jpg"
                  alt="Barista pouring hot water into a ceramic pour-over dripper"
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
                  alt="Freshly roasted coffee beans on dark wooden table"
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

      {/* PRINTED MENU with Featured Photo Thumbnails */}
      <section id="menu" className="scroll-mt-12 border-t border-[#D8CDBE] bg-[#EDE6DA] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#9C4A33] uppercase">
              From the Counter
            </p>
            <h2 className="font-cafe-serif mt-2 text-4xl font-medium text-[#231815] sm:text-5xl">
              The Daily Menu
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

          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Two-column printed list */}
            <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:col-span-8">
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

            {/* Featured Photo Thumbnails Rail */}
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
                    className="group block border border-[#CFC2B0] bg-[#F4EFE6]"
                  >
                    <div className="aspect-square overflow-hidden">
                      <SafeImage
                        src={fav.src}
                        fallback={fav.fallback}
                        alt={fav.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-2 text-center">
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
        </div>
      </section>

      {/* Quiet Editorial Visit Footer */}
      <footer id="visit" className="scroll-mt-12 border-t border-[#D8CDBE] bg-[#231815] px-4 py-14 text-center text-[#E8DDD0]">
        <p className="font-cafe-serif text-3xl tracking-wide text-[#FAF6F0]">D7 Cafe</p>
        <p className="mt-3 text-xs tracking-[0.14em] text-[#C8B8A6] uppercase">
          Main Road · Open Daily · Takeaway &amp; Dine-in
        </p>
        <p className="mt-2 text-xs text-[#C8B8A6]">
          Mon–Fri 8:00 AM – 10:30 PM · Sat–Sun 7:30 AM – 11:30 PM
        </p>
        <a
          href={orderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-block rounded-[2px] border border-[#9C4A33] bg-[#9C4A33] px-7 py-3 text-xs font-medium tracking-[0.16em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#823C29]"
        >
          Order Ahead on WhatsApp
        </a>
      </footer>
    </div>
  );
}
