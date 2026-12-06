import { useEffect, useState } from 'react';
import { Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const badgeClasses =
    product.badgeVariant === 'secondary'
      ? 'bg-light-secondary text-light-on-secondary'
      : 'bg-light-primary text-light-on-primary';

  const handleAdd = () => {
    onAddToBag(product, quantity);
    setQuantity(1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 md:p-8 flex flex-col gap-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 font-mono text-mono-md tabular-nums ${badgeClasses}`}
            >
              {product.badgeText}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant uppercase">
              {product.packSummary}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border-2 border-light-outline-variant text-light-on-surface hover:border-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="rounded-md overflow-hidden border-2 border-light-surface-container">
            <ProductImage
              src={product.imageUrl}
              alt={product.imageAlt}
              fallbackTitle={product.name}
              accentColor={product.accentColor}
              className="w-full h-64 object-cover"
            />
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 id="product-modal-title" className="font-display text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                {product.name}
              </h3>
              <span className="font-mono text-title-lg text-light-primary tabular-nums">
                ${product.price}
              </span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {product.description}
            </p>

            <div className="rounded-md bg-light-surface-container-low border-2 border-light-outline-variant p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between border-b-2 border-light-outline-variant pb-2">
                <span className="font-headline text-title-md text-light-on-surface">
                  Nutrition Facts
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {product.servingSize}
                </span>
              </div>
              <dl className="grid grid-cols-2 gap-2 font-mono text-mono-md tabular-nums">
                {product.macros.map((macro) => (
                  <div
                    key={macro.label}
                    className="flex justify-between bg-light-surface-container-lowest rounded-sm px-3 py-1.5"
                  >
                    <dt className="text-light-on-surface-variant">{macro.label}</dt>
                    <dd className="text-light-on-surface">{macro.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                {product.ingredientsSummary}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t-2 border-light-surface-container">
          <div className="inline-flex items-center gap-2 rounded-full bg-light-surface-container-low border-2 border-light-outline-variant px-2 py-1">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
            >
              −
            </button>
            <span className="font-mono text-mono-md tabular-nums w-6 text-center">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary px-6 py-2.5 font-label text-label-lg hover:bg-cherry-pop transition-colors duration-state-change cursor-pointer tabular-nums"
          >
            <span>Add {quantity} to Bag · ${product.price * quantity}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
