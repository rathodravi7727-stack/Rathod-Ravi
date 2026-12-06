import { useState } from 'react';
import { Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  onAddToBag: (product: Product) => void;
  onInspect: (product: Product) => void;
}

export function ProductCard({ product, onAddToBag, onInspect }: ProductCardProps) {
  const [showMacros, setShowMacros] = useState(false);

  const badgeClasses =
    product.badgeVariant === 'secondary'
      ? 'bg-light-secondary text-light-on-secondary'
      : 'bg-light-primary text-light-on-primary';

  const servingToneClass =
    product.badgeVariant === 'secondary' ? 'text-light-secondary' : 'text-light-primary';

  return (
    <article className="h-full rounded-xl bg-light-surface-container-lowest border-2 border-light-outline-variant p-5 flex flex-col justify-between gap-4 transition-transform duration-state-change ease-state-change hover:-translate-y-1 hover:border-light-primary">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`rounded-full px-3 py-1 font-mono text-mono-md tabular-nums whitespace-nowrap shrink-0 ${badgeClasses}`}
          >
            {product.badgeText}
          </span>
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
            ${product.price}
          </span>
        </div>

        {!showMacros ? (
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="block w-full text-left rounded-md overflow-hidden border-2 border-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer group"
              aria-label={`Inspect ${product.name}`}
            >
              <ProductImage
                src={product.imageUrl}
                alt={product.imageAlt}
                fallbackTitle={product.name}
                accentColor={product.accentColor}
                className="w-full h-52 object-cover transition-transform duration-state-change ease-state-change group-hover:scale-[1.02]"
              />
            </button>
            <header className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => onInspect(product)}
                className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm cursor-pointer"
              >
                <h4 className="font-headline text-headline-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change">
                  {product.name}
                </h4>
              </button>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {product.description}
              </p>
            </header>
          </div>
        ) : (
          <div className="rounded-md bg-light-surface-container-low border-2 border-light-outline-variant p-4 flex flex-col gap-3 min-h-[19.5rem] justify-between">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b-2 border-light-outline-variant pb-2">
                <span className="font-headline text-title-lg text-light-on-surface">
                  Nutrition Facts
                </span>
                <span className={`font-mono text-mono-md tabular-nums ${servingToneClass}`}>
                  {product.servingSize}
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-2 font-mono text-mono-md tabular-nums">
                {product.macros.map((macro) => {
                  const valueToneClass =
                    macro.tone === 'primary'
                      ? 'text-light-primary'
                      : macro.tone === 'secondary'
                        ? 'text-light-secondary'
                        : 'text-light-on-surface';

                  return (
                    <div
                      key={macro.label}
                      className="flex justify-between bg-light-surface-container-lowest rounded-sm px-3 py-2"
                    >
                      <dt className="text-light-on-surface-variant">{macro.label}</dt>
                      <dd className={valueToneClass}>{macro.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {product.ingredientsSummary}
            </p>
          </div>
        )}
      </div>

      <footer className="flex items-center justify-between gap-3 pt-3 border-t-2 border-light-surface-container">
        <button
          type="button"
          onClick={() => setShowMacros((prev) => !prev)}
          aria-pressed={showMacros}
          className="inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-low text-light-on-surface border-2 border-light-outline-variant px-4 py-2 font-label text-label-sm hover:border-light-primary transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            autorenew
          </span>
          <span>{showMacros ? 'Photo' : 'Macros'}</span>
        </button>
        <button
          type="button"
          onClick={() => onAddToBag(product)}
          className="inline-flex items-center gap-1.5 rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary px-5 py-2 font-label text-label-lg hover:bg-cherry-pop transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
        >
          <span>Add to Bag</span>
        </button>
      </footer>
    </article>
  );
}
