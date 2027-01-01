import { useState } from 'react';
import { Phone } from 'lucide-react';
import { RESTAURANT_INFO } from './data/menuData';
import { MenuSection } from './components/MenuSection';
import { TiffinAndOffer } from './components/TiffinAndOffer';
import { VisitFooter } from './components/VisitFooter';

export function App() {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <div className="min-h-screen bg-[#012302] text-[#F3EFE6] flex flex-col">
      {/* Top Bar — 3-zone contract */}
      <header className="sticky top-0 z-40 bg-[#012302]/95 backdrop-blur-sm border-b border-[#D6B254]/15">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#overview"
            className="font-display text-2xl font-semibold tracking-tight text-[#D6B254] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B254]"
          >
            {RESTAURANT_INFO.name}
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C2C9BE]"
            aria-label="Primary navigation"
          >
            <a
              href="#overview"
              className="hover:text-[#F3EFE6] hover:underline underline-offset-4 decoration-[#D6B254]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Overview
            </a>
            <a
              href="#menu"
              className="hover:text-[#F3EFE6] hover:underline underline-offset-4 decoration-[#D6B254]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Menu
            </a>
            <a
              href="#tiffin"
              className="hover:text-[#F3EFE6] hover:underline underline-offset-4 decoration-[#D6B254]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Tiffin
            </a>
            <a
              href="#visit"
              className="hover:text-[#F3EFE6] hover:underline underline-offset-4 decoration-[#D6B254]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Visit Us
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="#notify"
              className="px-4 py-2 text-xs font-medium bg-[#D6B254] text-[#012302] rounded-md hover:bg-[#E3C572] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254]"
            >
              Get Notified
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="overview" className="pt-12 pb-16 md:pt-16 md:pb-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Copy */}
              <div className="lg:col-span-6 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#D6B254] mb-4">
                  <span>Come and celebrate with us!</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#C2C9BE]">4 Bush Hill Parade, London N9 9JS</span>
                </div>

                <h1
                  className="font-display text-[clamp(2.5rem,4.5vw,4rem)] leading-[1.06] font-semibold text-[#F3EFE6] tracking-tight mb-5"
                  style={{ textWrap: 'balance' }}
                >
                  We&rsquo;re Opening!
                </h1>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-4 mb-6 border-y border-[#D6B254]/25">
                  <span className="font-display text-2xl md:text-3xl font-semibold text-[#D6B254]">
                    Wednesday 13th January
                  </span>
                  <span className="text-[#D6B254]/60" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-display text-2xl md:text-3xl font-semibold text-[#F3EFE6] tabular-nums">
                    5:00 PM
                  </span>
                </div>

                <p className="text-base md:text-lg text-[#C2C9BE] leading-relaxed max-w-xl mb-8">
                  We&rsquo;re looking forward to welcoming you and serving you delicious food.
                  We can&rsquo;t wait to see you!
                </p>

                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#menu"
                    className="px-6 py-3 text-sm font-medium bg-[#D6B254] text-[#012302] rounded-md hover:bg-[#E3C572] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254]"
                  >
                    Explore the Menu
                  </a>
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#F3EFE6] hover:text-[#D6B254] transition-colors tabular-nums whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#D6B254]" aria-hidden="true" />
                    <span>Call {RESTAURANT_INFO.phone}</span>
                  </a>
                </div>
              </div>

              {/* Right Logo Showcase */}
              <div className="lg:col-span-6 flex">
                <div className="w-full bg-[#012302] rounded-md overflow-hidden flex items-center justify-center p-4 md:p-6">
                  {logoFailed ? (
                    <div className="py-16 px-8 text-center">
                      <p className="font-display text-5xl font-semibold text-[#D6B254] mb-2">
                        Zaika
                      </p>
                      <p className="text-sm tracking-[0.22em] text-[#E3C572]">
                        Indian Kitchen
                      </p>
                    </div>
                  ) : (
                    <img
                      src={RESTAURANT_INFO.assets.logo}
                      alt="Zaika Indian Kitchen official lotus and gold crest logo"
                      referrerPolicy="no-referrer"
                      onError={() => setLogoFailed(true)}
                      className="w-full h-full max-h-[400px] object-contain"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* 4-Column Essential Details Strip */}
            <div className="mt-12 md:mt-14 pt-8 border-t border-[#D6B254]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              <div>
                <p className="text-xs font-medium text-[#D6B254] mb-1.5">Opening Hours</p>
                <p className="text-sm text-[#F3EFE6] tabular-nums">
                  Sun–Thu: 5.00pm – 10.00pm
                </p>
                <p className="text-sm text-[#C2C9BE] tabular-nums">
                  Fri–Sat: 5.00pm – 10.30pm
                </p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#D6B254] mb-1.5">Address</p>
                <p className="text-sm text-[#F3EFE6] leading-snug">
                  4 Bush Hill Parade, Church Street
                </p>
                <p className="text-sm text-[#C2C9BE]">London, N9 9JS</p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#D6B254] mb-1.5">
                  Collection &amp; Delivery
                </p>
                <p className="text-sm text-[#F3EFE6]">Free delivery within 3 miles</p>
                <p className="text-sm text-[#C2C9BE] tabular-nums">Minimum order £20</p>
              </div>

              <div>
                <p className="text-xs font-medium text-[#D6B254] mb-1.5">Telephone Orders</p>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  className="text-base font-semibold text-[#F3EFE6] hover:text-[#D6B254] transition-colors tabular-nums"
                >
                  {RESTAURANT_INFO.phone}
                </a>
                <p className="text-sm text-[#C2C9BE]">20% off online orders over £25 soon</p>
              </div>
            </div>
          </div>
        </section>

        {/* Full Interactive Menu & Flyers */}
        <MenuSection />

        {/* Tiffin Special & Online Launch Notification */}
        <TiffinAndOffer />
      </main>

      {/* Location, Hours, Allergy Notice & Footer */}
      <VisitFooter />
    </div>
  );
}

export default App;
