import { useEffect, useRef, useState } from 'react';
import { BagDrawer, BagItem } from './components/BagDrawer';
import { ProductCard } from './components/ProductCard';
import { ProductImage } from './components/ProductImage';
import { ProductModal } from './components/ProductModal';
import {
  HERO_IMAGE,
  MISSION_METRICS,
  MISSION_PILLARS,
  Product,
  ProductCategory,
  PRODUCTS,
} from './data/catalog';

type FilterCategory = 'all' | ProductCategory;

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('all');
  const [bagItems, setBagItems] = useState<BagItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleAddToBag = (product: Product, quantity = 1) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`Added ${product.name} to bag`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearBag = () => {
    setBagItems([]);
  };

  const navigateToCategory = (category: ProductCategory) => {
    setSelectedCategory('all');
    const targetId = category === 'bars' ? 'bars-section' : 'supplements-section';
    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const barProducts = PRODUCTS.filter((p) => p.category === 'bars');
  const supplementProducts = PRODUCTS.filter((p) => p.category === 'supplements');

  const filterOptions: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: `All Drops (${PRODUCTS.length})` },
    { id: 'bars', label: `Protein Bars (${barProducts.length})` },
    { id: 'supplements', label: `Supplements (${supplementProducts.length})` },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Top Navigation */}
      <header className="sticky top-0 z-40 bg-light-surface border-b-2 border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex items-center justify-between gap-8">
          <a
            href="#top"
            className="inline-flex items-center gap-gutter-sm group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-full"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary font-display text-title-lg transition-transform duration-state-change ease-state-change group-hover:rotate-12">
              X
            </span>
            <span className="font-display text-headline-md text-light-on-surface tracking-tight">
              ProteinX
            </span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-lg">
            <a
              href="#mission"
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Our Mission
            </a>
            <a
              href="#bars-section"
              onClick={() => setSelectedCategory('all')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Protein Bars
            </a>
            <a
              href="#supplements-section"
              onClick={() => setSelectedCategory('all')}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              Supplements
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary border-2 border-light-secondary px-5 py-2.5 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                shopping_bag
              </span>
              <span>
                Bag (<span className="tabular-nums">{totalBagCount}</span>)
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Section: Oversized Typographic Hero + Stacked Product Showcase */}
        <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Column: Oversized Headline & CTAs */}
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <span className="inline-flex items-center gap-2 rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-secondary px-4 py-1.5 font-mono text-mono-md tabular-nums">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  auto_awesome
                </span>
                DROP 04 · NOW LIVE
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
                Dessert-coded protein. Zero chalk.
              </h1>

              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                ProteinX builds ultra-indulgent protein bars and velvet-smooth daily supplements for
                people who want real bakery flavor and clean macros—without the dusty gym-bro
                energy.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#catalog"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary px-6 py-3 font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-cherry-pop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary whitespace-nowrap shrink-0"
                >
                  <span>Explore the Lineup</span>
                </a>

                <a
                  href="#mission"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline-variant px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change hover:border-light-primary hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary whitespace-nowrap shrink-0"
                >
                  <span>Read Our Mission</span>
                </a>
              </div>

              {/* Macro Quick Strip */}
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-sm">
                <span className="rounded-full bg-light-surface-container-low border-2 border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                  22–25G PROTEIN
                </span>
                <span className="rounded-full bg-light-surface-container-low border-2 border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                  1G SUGAR
                </span>
                <span className="rounded-full bg-light-surface-container-low border-2 border-light-outline-variant px-3.5 py-1.5 font-mono text-mono-md text-light-on-surface tabular-nums">
                  PLANT + WHEY
                </span>
              </div>
            </div>

            {/* Right Column: Stacked Product Showcase */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="rounded-xl bg-light-surface-container-lowest border-2 border-light-outline-variant p-gutter-md">
                <ProductImage
                  src={HERO_IMAGE.url}
                  alt={HERO_IMAGE.alt}
                  fallbackTitle="ProteinX Drop 04"
                  className="w-full h-80 object-cover rounded-md"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <a
                  href="#bars-section"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToCategory('bars');
                  }}
                  className="rounded-xl bg-light-surface-variant text-light-on-surface-variant border-2 border-light-primary p-5 flex flex-col gap-2 transition-transform duration-state-change ease-state-change hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                >
                  <header className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Signature Bars
                    </h2>
                    <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                      arrow_outward
                    </span>
                  </header>
                  <p className="font-mono text-mono-md text-light-primary tabular-nums">
                    3 BAKERY FLAVORS · 22G
                  </p>
                </a>

                <a
                  href="#supplements-section"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToCategory('supplements');
                  }}
                  className="rounded-xl bg-light-secondary-container text-light-on-secondary-container border-2 border-light-secondary p-5 flex flex-col gap-2 transition-transform duration-state-change ease-state-change hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
                >
                  <header className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      Daily Powders
                    </h2>
                    <span
                      className="material-symbols-outlined text-light-secondary"
                      aria-hidden="true"
                    >
                      arrow_outward
                    </span>
                  </header>
                  <p className="font-mono text-mono-md text-light-secondary tabular-nums">
                    3 SMOOTH TUBS · 25G
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Impact Split Section */}
        <section id="mission" className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section">
          <div className="rounded-xl bg-light-surface-container-lowest border-2 border-light-outline-variant p-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Mission Statement */}
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span className="inline-flex self-start items-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-1.5 font-mono text-mono-md">
                  OUR MISSION
                </span>
                <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
                  Killing the boring, chalky protein era.
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Protein shouldn’t taste like drywall or feel like a punishment. ProteinX aspires
                  to turn daily nutrition into a genuine craving—combining transparent bio-fermented
                  &amp; grass-fed proteins with real dessert craft and zero-waste packaging.
                </p>

                {/* Impact Metrics */}
                <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm">
                  {MISSION_METRICS.map((metric) => {
                    const valueToneClass =
                      metric.tone === 'primary'
                        ? 'text-light-primary'
                        : metric.tone === 'secondary'
                          ? 'text-light-secondary'
                          : 'text-light-on-surface';

                    return (
                      <div
                        key={metric.label}
                        className="rounded-md bg-light-surface-container-low border-2 border-light-outline-variant p-gutter-md flex flex-col gap-1"
                      >
                        <span
                          className={`font-display text-headline-lg-mobile tabular-nums ${valueToneClass}`}
                        >
                          {metric.value}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {metric.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3-Pillar Mission Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
                {MISSION_PILLARS.map((pillar) => {
                  const numberBadgeClasses =
                    pillar.numberTone === 'secondary'
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'bg-light-surface-variant text-light-on-surface-variant';
                  const kickerColorClass =
                    pillar.numberTone === 'secondary'
                      ? 'text-light-secondary'
                      : 'text-light-primary';

                  return (
                    <article
                      key={pillar.number}
                      className="h-full rounded-xl bg-light-surface-container-low border-2 border-light-outline-variant p-6 flex flex-col justify-between gap-4"
                    >
                      <div className="flex flex-col gap-4">
                        <header className="flex items-center justify-between gap-2">
                          <h3 className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
                            {pillar.title}
                          </h3>
                          <span
                            className={`rounded-full px-3 py-1 font-mono text-mono-md tabular-nums shrink-0 ${numberBadgeClasses}`}
                          >
                            {pillar.number}
                          </span>
                        </header>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          {pillar.description}
                        </p>
                      </div>
                      <span className={`font-mono text-mono-md ${kickerColorClass}`}>
                        {pillar.kicker}
                      </span>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Product Catalog Section */}
        <section
          id="catalog"
          className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section flex flex-col gap-gutter-xl"
        >
          {/* Catalog Header + Filter Pills */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                The Full Lineup
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant">
                Tap <span className="font-mono text-mono-md text-light-primary">Macros</span> on any
                product card to flip for full nutrition facts.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Filter products by category"
            >
              {filterOptions.map((option) => {
                const isSelected = selectedCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(option.id)}
                    className={`inline-flex items-center gap-2 rounded-full border-2 px-5 py-2 font-label text-label-lg transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary border-light-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary hover:text-light-primary'
                    }`}
                  >
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 1: Signature Protein Bars */}
          {(selectedCategory === 'all' || selectedCategory === 'bars') && (
            <div id="bars-section" className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between border-b-2 border-light-outline-variant pb-gutter-sm gap-4">
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Signature Protein Bars
                </h3>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                  12 BARS PER BOX
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {barProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToBag={handleAddToBag}
                    onInspect={setInspectedProduct}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Row 2: Daily Protein Supplements */}
          {(selectedCategory === 'all' || selectedCategory === 'supplements') && (
            <div id="supplements-section" className="flex flex-col gap-gutter-md pt-gutter-md">
              <div className="flex items-center justify-between border-b-2 border-light-outline-variant pb-gutter-sm gap-4">
                <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  Daily Protein Supplements
                </h3>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                  30 SERVINGS PER TUB
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
                {supplementProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToBag={handleAddToBag}
                    onInspect={setInspectedProduct}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t-2 border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-display text-title-md">
                X
              </span>
              <span className="font-display text-headline-md">ProteinX</span>
            </div>
            <p className="font-body text-body-md text-light-inverse-on-surface opacity-80">
              Dessert-coded nutrition for the post-boring era.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg font-label text-label-lg">
            <a
              href="#mission"
              className="hover:text-light-inverse-primary transition-colors duration-state-change"
            >
              Mission
            </a>
            <a
              href="#bars-section"
              onClick={() => setSelectedCategory('all')}
              className="hover:text-light-inverse-primary transition-colors duration-state-change"
            >
              Bars
            </a>
            <a
              href="#supplements-section"
              onClick={() => setSelectedCategory('all')}
              className="hover:text-light-inverse-primary transition-colors duration-state-change"
            >
              Supplements
            </a>
            <span className="font-mono text-mono-md text-light-inverse-primary">@proteinx.club</span>
          </div>
        </div>
      </footer>

      {/* Live Bag Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-40 rounded-full bg-light-inverse-surface text-light-inverse-on-surface border-2 border-light-primary px-5 py-3 font-label text-label-lg flex items-center gap-3 shadow-lg"
        >
          <span className="material-symbols-outlined text-light-secondary" aria-hidden="true">
            check_circle
          </span>
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsBagOpen(true);
            }}
            className="font-mono text-mono-sm text-light-inverse-primary underline underline-offset-4 hover:text-white cursor-pointer whitespace-nowrap"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Product Detail Quick-View Modal */}
      <ProductModal
        key={inspectedProduct?.id ?? 'closed'}
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      {/* Slide-Over Bag Drawer */}
      <BagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
      />
    </div>
  );
}
