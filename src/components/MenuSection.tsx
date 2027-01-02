import { useMemo, useState } from 'react';
import { Download, ExternalLink, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  ZAIKA_SPECIALITY_PRICING,
  OLD_FAVOURITES_PRICING,
  DIETARY_LABELS,
  RESTAURANT_INFO,
  type DietaryCode,
  type MenuItem,
} from '../data/menuData';
import { SpiceIndicator } from './SpiceIndicator';

type ViewMode = 'interactive' | 'pdf';

function groupItemsBySubgroup(items: MenuItem[]): { title: string | null; items: MenuItem[] }[] {
  const hasSubgroups = items.some((item) => Boolean(item.subgroup));
  if (!hasSubgroups) {
    return [{ title: null, items }];
  }

  const groups: { title: string | null; items: MenuItem[] }[] = [];
  for (const item of items) {
    const groupTitle = item.subgroup ?? null;
    const existing = groups.find((g) => g.title === groupTitle);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ title: groupTitle, items: [item] });
    }
  }
  return groups;
}

export function MenuSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('interactive');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<DietaryCode | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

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
            (item.subgroup && item.subgroup.toLowerCase().includes(normalizedQuery)) ||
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
            className="inline-flex items-center p-1 bg-[#042E05] border border-[#D6B254]/20 rounded-md self-start md:self-auto"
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
                  ? 'bg-[#D6B254] text-[#012302]'
                  : 'text-[#C2C9BE] hover:text-[#F3EFE6]'
              }`}
            >
              Interactive Menu
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'pdf'}
              onClick={() => setViewMode('pdf')}
              className={`px-4 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                viewMode === 'pdf'
                  ? 'bg-[#D6B254] text-[#012302]'
                  : 'text-[#C2C9BE] hover:text-[#F3EFE6]'
              }`}
            >
              PDF Takeaway Menu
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
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-[#042E05] text-[#F3EFE6] placeholder-[#94A190] border border-[#D6B254]/20 rounded-md focus:outline-none focus:border-[#D6B254] transition-colors"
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
                          ? 'bg-[#D6B254] text-[#012302] border-[#D6B254]'
                          : 'bg-[#042E05] text-[#C2C9BE] border-[#D6B254]/20 hover:border-[#D6B254]/50 hover:text-[#F3EFE6]'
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
              className="flex flex-wrap items-center gap-2 pb-4 mb-10 border-b border-[#D6B254]/10"
              role="navigation"
              aria-label="Menu categories"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B254] ${
                  selectedCategory === 'all'
                    ? 'bg-[#D6B254] text-[#012302]'
                    : 'bg-[#042E05] text-[#C2C9BE] hover:text-[#F3EFE6]'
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
                      ? 'bg-[#D6B254] text-[#012302]'
                      : 'bg-[#042E05] text-[#C2C9BE] hover:text-[#F3EFE6]'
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
              <div className="bg-[#042E05] border border-[#D6B254]/20 rounded-md p-10 text-center">
                <p className="font-display text-2xl text-[#F3EFE6] mb-2">
                  No matching dishes found
                </p>
                <p className="text-sm text-[#C2C9BE] mb-6">
                  Try clearing your search or dietary filter to view the complete Zaika menu.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 text-xs font-medium bg-[#D6B254] text-[#012302] rounded-md hover:bg-[#E3C572] transition-colors whitespace-nowrap shrink-0"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-16">
                {filteredCategories.map((category) => {
                  const subgroups = groupItemsBySubgroup(category.items);

                  return (
                    <div key={category.id}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-6 border-b border-[#D6B254]/25">
                        <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#D6B254] tracking-wide">
                          {category.title}
                        </h3>
                        {category.subtitle && (
                          <p className="text-xs text-[#C2C9BE] max-w-xl">{category.subtitle}</p>
                        )}
                      </div>

                      {/* Protein Pricing Box for Zaika Specialities */}
                      {category.id === 'zaika-specialities' && (
                        <div className="mb-8 p-5 md:p-6 bg-[#042E05] border border-[#D6B254]/20 rounded-md">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                            <span className="text-xs font-medium text-[#D6B254]">
                              All Zaika Specialities Available With
                            </span>
                            <span className="text-xs text-[#C2C9BE]">
                              All dishes are gluten free
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {ZAIKA_SPECIALITY_PRICING.map((tier) => (
                              <div
                                key={tier.label}
                                className="flex items-baseline justify-between gap-3 border-b border-[#D6B254]/10 pb-2 lg:border-b-0 lg:pb-0"
                              >
                                <span className="text-sm text-[#F3EFE6]">{tier.label}</span>
                                <span className="text-sm font-medium text-[#D6B254] tabular-nums whitespace-nowrap shrink-0">
                                  {tier.price}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Dedicated Layout for Old Favourites */}
                      {category.id === 'old-favourites' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                          {/* Traditional Indian Dishes List */}
                          <div className="lg:col-span-7 bg-[#042E05] border border-[#D6B254]/20 rounded-md p-6 md:p-8 flex flex-col justify-between">
                            <div>
                              <p className="text-xs font-medium text-[#D6B254] mb-4">
                                Traditional Indian Dishes
                              </p>
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4">
                                {category.items.map((dish) => (
                                  <div
                                    key={dish.id}
                                    className="pb-2.5 border-b border-[#D6B254]/15"
                                  >
                                    <h4 className="font-display text-xl font-semibold text-[#F3EFE6]">
                                      {dish.name}
                                    </h4>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <p className="mt-6 text-xs text-[#C2C9BE]">
                              Choose your favourite dish and your preferred option.
                            </p>
                          </div>

                          {/* Your Choice of Meat or Vegetable Pricing Table */}
                          <div className="lg:col-span-5 bg-[#042E05] border border-[#D6B254]/20 rounded-md p-6 md:p-8">
                            <p className="text-xs font-medium text-[#D6B254] mb-4">
                              Your Choice of Meat or Vegetable
                            </p>
                            <div className="space-y-3">
                              {OLD_FAVOURITES_PRICING.map((tier) => (
                                <div
                                  key={tier.label}
                                  className="flex items-baseline justify-between gap-4 pb-2.5 border-b border-[#D6B254]/15 last:border-b-0 last:pb-0"
                                >
                                  <span className="text-sm font-medium text-[#F3EFE6]">
                                    {tier.label}
                                  </span>
                                  <span className="text-sm font-semibold text-[#D6B254] tabular-nums whitespace-nowrap shrink-0">
                                    {tier.price}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Standard Dish Grid (with optional Subgroups) */
                        <div className="space-y-10">
                          {subgroups.map((group) => (
                            <div key={group.title ?? 'default'}>
                              {group.title && (
                                <h4 className="text-sm font-medium text-[#D6B254] mb-5 pb-2 border-b border-[#D6B254]/15">
                                  {group.title}
                                </h4>
                              )}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                                {group.items.map((item) => (
                                  <article
                                    key={item.id}
                                    className="pb-4 border-b border-[#D6B254]/10 flex flex-col justify-between"
                                  >
                                    <div className="flex items-baseline justify-between gap-4">
                                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                        <h5 className="text-base font-medium text-[#F3EFE6]">
                                          {item.name}
                                        </h5>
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
                                          {item.spiceLevel && (
                                            <SpiceIndicator level={item.spiceLevel} />
                                          )}
                                          {item.note && (
                                            <span className="text-xs text-[#94A190]">
                                              {item.note}
                                            </span>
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
                    </div>
                  );
                })}
              </div>
            )}
          </>
        ) : (
          /* PDF Takeaway Menu View */
          <div className="pt-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#042E05] border border-[#D6B254]/20 rounded-md p-5">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#F3EFE6]">
                  Official Zaika Takeaway Menu (PDF)
                </h3>
                <p className="text-xs text-[#C2C9BE] mt-1">
                  View the latest printed takeaway brochure below or download a copy to keep.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={RESTAURANT_INFO.assets.menuPdf}
                  download="Zaika-Indian-Kitchen-Menu.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#D6B254] text-[#012302] rounded-md hover:bg-[#E3C572] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <a
                  href={RESTAURANT_INFO.assets.menuPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F3EFE6] border border-[#D6B254]/30 rounded-md hover:border-[#D6B254] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#D6B254]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="bg-[#042E05] border border-[#D6B254]/20 rounded-md overflow-hidden">
              <iframe
                src={RESTAURANT_INFO.assets.menuPdf}
                title="Zaika Indian Kitchen Official Takeaway Menu PDF"
                className="w-full h-[760px] bg-[#012302]"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
