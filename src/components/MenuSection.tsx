import { useEffect, useMemo, useState } from 'react';
import { Search, X, Maximize2 } from 'lucide-react';
import {
  MENU_CATEGORIES,
  ZAIKA_SPECIALITY_PRICING,
  DIETARY_LABELS,
  RESTAURANT_INFO,
  type DietaryCode,
} from '../data/menuData';
import { SpiceIndicator } from './SpiceIndicator';

type ViewMode = 'interactive' | 'flyers';

export function MenuSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('interactive');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<DietaryCode | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return MENU_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((category) => {
        const items = category.items.filter((item) => {
          const matchesDietary =
            !selectedDietary || (item.dietary && item.dietary.includes(selectedDietary));
          const matchesSearch =
            !normalizedQuery ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            (item.description && item.description.toLowerCase().includes(normalizedQuery)) ||
            category.title.toLowerCase().includes(normalizedQuery);
          return matchesDietary && matchesSearch;
        });
        return { ...category, items };
      })
      .filter((category) => category.items.length > 0);
  }, [selectedCategory, selectedDietary, normalizedQuery]);

  const totalVisibleDishes = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  const toggleDietary = (code: DietaryCode) => {
    setSelectedDietary((prev) => (prev === code ? null : code));
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedDietary(null);
    setSearchQuery('');
  };

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="menu" className="py-20 md:py-24 border-t border-[#D6B254]/15">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Heading & View Mode Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#D6B254]/15">
          <div>
            <p className="text-sm font-medium text-[#D6B254] mb-2">
              Full Kitchen Menu
            </p>
            <h2
              className="font-display text-3xl md:text-4xl font-semibold text-[#F3EFE6] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Crafted Spices &amp; Classic Recipes
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#0A2917] border border-[#D6B254]/20 rounded-md self-start md:self-auto"
            role="tablist"
            aria-label="Menu view options"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'interactive'}
              onClick={() => setViewMode('interactive')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                viewMode === 'interactive'
                  ? 'bg-[#D6B254] text-[#061E10]'
                  : 'text-[#C2C9BE] hover:text-[#F3EFE6]'
              }`}
            >
              Interactive Menu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'flyers'}
              onClick={() => setViewMode('flyers')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                viewMode === 'flyers'
                  ? 'bg-[#D6B254] text-[#061E10]'
                  : 'text-[#C2C9BE] hover:text-[#F3EFE6]'
              }`}
            >
              Printed Menu Flyers
            </button>
          </div>
        </div>

        {viewMode === 'interactive' ? (
          <>
            {/* Search & Dietary Filters */}
            <div className="pt-8 pb-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="relative flex-1 max-w-md">
                <Search
                  className="w-4 h-4 text-[#C2C9BE] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search dishes, spices, or ingredients..."
                  aria-label="Search menu dishes"
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#0A2917] text-[#F3EFE6] placeholder-[#94A190] border border-[#D6B254]/20 rounded-md focus:outline-none focus:border-[#D6B254] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#C2C9BE] hover:text-[#F3EFE6]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs text-[#94A190] mr-1">Dietary:</span>
                {(['v', 've', 'gf'] as DietaryCode[]).map((code) => {
                  const active = selectedDietary === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => toggleDietary(code)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                        active
                          ? 'bg-[#D6B254] text-[#061E10] border-[#D6B254]'
                          : 'bg-[#0A2917] text-[#C2C9BE] border-[#D6B254]/20 hover:border-[#D6B254]/50 hover:text-[#F3EFE6]'
                      }`}
                    >
                      {DIETARY_LABELS[code]} ({code})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Category Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-[#D6B254]/10"
              role="navigation"
              aria-label="Menu categories"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                  selectedCategory === 'all'
                    ? 'bg-[#D6B254] text-[#061E10]'
                    : 'bg-[#0A2917] text-[#C2C9BE] hover:text-[#F3EFE6]'
                }`}
              >
                All Categories
              </button>
              {MENU_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                    selectedCategory === category.id
                      ? 'bg-[#D6B254] text-[#061E10]'
                      : 'bg-[#0A2917] text-[#C2C9BE] hover:text-[#F3EFE6]'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>

            {/* Menu Legend Line */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10 text-xs text-[#C2C9BE]">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>
                  <strong className="text-[#D6B254] font-medium">v</strong> Vegetarian
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#D6B254] font-medium">ve</strong> Vegan
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-[#D6B254] font-medium">gf</strong> Gluten Free
                </span>
              </div>
              <span className="tabular-nums text-[#94A190]">
                Showing {totalVisibleDishes} {totalVisibleDishes === 1 ? 'dish' : 'dishes'}
              </span>
            </div>

            {/* Menu Categories */}
            {filteredCategories.length === 0 ? (
              <div className="bg-[#0A2917] border border-[#D6B254]/20 rounded-md p-10 text-center">
                <p className="font-display text-2xl text-[#F3EFE6] mb-2">
                  No matching dishes found
                </p>
                <p className="text-sm text-[#C2C9BE] mb-6">
                  Try clearing your search or dietary filter to view the complete Zaika menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 text-xs font-medium bg-[#D6B254] text-[#061E10] rounded-md hover:bg-[#E3C572] transition-colors whitespace-nowrap shrink-0"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-16">
                {filteredCategories.map((category) => (
                  <div key={category.id}>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#D6B254]/25">
                      <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#D6B254] tracking-wide">
                        {category.title}
                      </h3>
                      {category.subtitle && (
                        <p className="text-xs text-[#C2C9BE] max-w-xl">{category.subtitle}</p>
                      )}
                    </div>

                    {/* Special Protein Pricing Box for Zaika Specialities */}
                    {category.id === 'zaika-specialities' && (
                      <div className="mb-8 p-5 md:p-6 bg-[#0A2917] border border-[#D6B254]/20 rounded-md">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                          <span className="text-xs font-medium text-[#D6B254]">
                            All Zaika Specialities Available With
                          </span>
                          <span className="text-xs text-[#C2C9BE]">
                            All dishes are gluten free
                          </span>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                          {ZAIKA_SPECIALITY_PRICING.map((tier) => (
                            <div
                              key={tier.label}
                              className="flex items-baseline justify-between gap-2 border-b border-[#D6B254]/10 pb-2 lg:border-b-0 lg:pb-0"
                            >
                              <span className="text-sm text-[#F3EFE6]">
                                {tier.label}
                                {tier.dietary && (
                                  <span className="ml-1.5 text-xs text-[#D6B254]">
                                    {tier.dietary.join(', ')}
                                  </span>
                                )}
                              </span>
                              <span className="text-sm font-medium text-[#D6B254] tabular-nums">
                                {tier.price}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="mt-4 pt-3 border-t border-[#D6B254]/10 text-xs text-[#C2C9BE]">
                          Old Favourites: Traditional classics can also be ordered upon request.
                        </p>
                      </div>
                    )}

                    {/* Dish Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                      {category.items.map((item) => (
                        <article
                          key={item.id}
                          className="pb-4 border-b border-[#D6B254]/10 flex flex-col justify-between"
                        >
                          <div className="flex items-baseline justify-between gap-4">
                            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                              <h4 className="text-base font-medium text-[#F3EFE6]">
                                {item.name}
                              </h4>
                              {item.dietary && item.dietary.length > 0 && (
                                <span className="text-xs text-[#D6B254] font-medium">
                                  {item.dietary.join(' · ')}
                                </span>
                              )}
                            </div>
                            {item.price && (
                              <span className="text-sm font-medium text-[#D6B254] tabular-nums whitespace-nowrap shrink-0">
                                {item.price}
                              </span>
                            )}
                          </div>

                          {(item.description || item.spiceLevel || item.note) && (
                            <div className="mt-1.5 space-y-1.5">
                              {item.description && (
                                <p className="text-sm text-[#C2C9BE] leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                                {item.spiceLevel && <SpiceIndicator level={item.spiceLevel} />}
                                {item.note && (
                                  <span className="text-xs text-[#94A190]">{item.note}</span>
                                )}
                              </div>
                            </div>
                          )}
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Printed Flyers View */
          <div className="pt-8">
            <p className="text-sm text-[#C2C9BE] mb-6">
              Select either page below to view the full-resolution printed takeaway menu.
            </p>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {[
                {
                  key: 'page1',
                  src: RESTAURANT_INFO.assets.menuPage1,
                  title: 'Zaika Menu — Starters, Tandoori, Specialities, Balti, Biryani & Rice',
                  caption: 'Page 1 · Starters, Mains, Biryani & Rice',
                },
                {
                  key: 'page2',
                  src: RESTAURANT_INFO.assets.menuPage2,
                  title: 'Zaika Menu — Sides, Breads, Drinks, Tiffin & Hours',
                  caption: 'Page 2 · Sides, Breads, Tiffin & Delivery Info',
                },
              ].map((flyer) => (
                <div
                  key={flyer.key}
                  className="bg-[#0A2917] border border-[#D6B254]/20 rounded-md overflow-hidden"
                >
                  {failedImages[flyer.key] ? (
                    <div className="aspect-[4/3] flex flex-col items-center justify-center p-8 text-center bg-[#082213]">
                      <span className="font-display text-2xl text-[#D6B254] mb-2">
                        Zaika Menu Sheet
                      </span>
                      <p className="text-xs text-[#C2C9BE]">{flyer.caption}</p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightboxImage({ src: flyer.src, title: flyer.title })}
                      className="group relative w-full block text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254]"
                      aria-label={`Enlarge ${flyer.caption}`}
                    >
                      <img
                        src={flyer.src}
                        alt={flyer.title}
                        referrerPolicy="no-referrer"
                        onError={() => markImageFailed(flyer.key)}
                        className="w-full h-auto object-cover"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#061E10]/90 text-[#F3EFE6] border border-[#D6B254]/30 rounded-md group-hover:border-[#D6B254] transition-colors">
                        <Maximize2 className="w-3.5 h-3.5 text-[#D6B254]" aria-hidden="true" />
                        <span>Enlarge</span>
                      </span>
                    </button>
                  )}
                  <div className="px-5 py-3.5 border-t border-[#D6B254]/15 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#C2C9BE]">{flyer.caption}</span>
                    {!failedImages[flyer.key] && (
                      <button
                        type="button"
                        onClick={() => setLightboxImage({ src: flyer.src, title: flyer.title })}
                        className="text-xs font-medium text-[#D6B254] hover:underline whitespace-nowrap shrink-0"
                      >
                        View Full Size
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal for Printed Flyers */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-6xl w-full max-h-[90vh] flex flex-col bg-[#061E10] border border-[#D6B254]/30 rounded-md overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-[#D6B254]/20">
              <span className="text-xs font-medium text-[#F3EFE6] truncate">
                {lightboxImage.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close full-size menu"
                className="p-2 text-[#C2C9BE] hover:text-[#F3EFE6] rounded-md focus-visible:outline-2 focus-visible:outline-[#D6B254]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-auto p-3 flex items-center justify-center">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[78vh] w-auto h-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
