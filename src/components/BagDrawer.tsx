import { useCallback, useEffect, useState } from 'react';
import { Product } from '../data/catalog';
import { ProductImage } from './ProductImage';

export interface BagItem {
  product: Product;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: BagItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 75;

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderNumber: string;
    total: number;
    itemCount: number;
  } | null>(null);

  const handleClose = useCallback(() => {
    setOrderConfirmed(null);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  if (!isOpen) {
    return null;
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const shippingCost = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 6;
  const orderTotal = subtotal + shippingCost;

  const handleCheckout = () => {
    const randomOrderNum = Math.floor(4100 + Math.random() * 899);
    setOrderConfirmed({
      orderNumber: `PX-${randomOrderNum}`,
      total: orderTotal,
      itemCount: totalCount,
    });
    onClearBag();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      onClick={handleClose}
    >
      <aside
        className="w-full max-w-md h-full bg-light-surface border-l-2 border-light-outline-variant flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b-2 border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-light-secondary text-headline-md" aria-hidden="true">
              shopping_bag
            </span>
            <h2 id="bag-drawer-title" className="font-display text-headline-md text-light-on-surface">
              Your Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border-2 border-light-outline-variant text-light-on-surface hover:border-light-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-4">
          {orderConfirmed ? (
            <div className="rounded-xl bg-light-surface-container-lowest border-2 border-light-secondary p-6 flex flex-col gap-4 my-auto">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-secondary-container text-light-secondary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  check_circle
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  ORDER #{orderConfirmed.orderNumber} CONFIRMED
                </span>
                <h3 className="font-display text-headline-md text-light-on-surface">
                  Your bakery protein drop is queued.
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {orderConfirmed.itemCount} item{orderConfirmed.itemCount === 1 ? '' : 's'} totaling{' '}
                  <span className="font-mono font-semibold text-light-on-surface tabular-nums">
                    ${orderConfirmed.total}
                  </span>{' '}
                  will ship in compostable, chilled-safe packaging.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary px-6 py-3 font-label text-label-lg hover:bg-cherry-pop transition-colors duration-state-change cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-xl bg-light-surface-container-lowest border-2 border-light-outline-variant p-6 flex flex-col items-start gap-4 my-auto">
              <span className="font-mono text-mono-md text-light-primary">BAG IS EMPTY</span>
              <h3 className="font-display text-headline-md text-light-on-surface">
                No bars or tubs packed yet.
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Pick your favorite bakery-coded bars or velvet-smooth daily supplements from Drop 04.
              </p>
              <a
                href="#catalog"
                onClick={handleClose}
                className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary px-5 py-2.5 font-label text-label-lg hover:bg-cherry-pop transition-colors duration-state-change"
              >
                Browse the Lineup
              </a>
            </div>
          ) : (
            <>
              {/* Free shipping progress */}
              <div className="rounded-md bg-light-surface-container-low border-2 border-light-outline-variant p-3.5 flex flex-col gap-2">
                <div className="flex items-center justify-between font-mono text-mono-sm tabular-nums">
                  <span className="text-light-on-surface">
                    {remainingForFreeShipping === 0
                      ? 'FREE CHILLED SHIPPING UNLOCKED'
                      : `ADD $${remainingForFreeShipping} FOR FREE SHIPPING`}
                  </span>
                  <span className="text-light-secondary">
                    ${Math.min(subtotal, FREE_SHIPPING_THRESHOLD)} / ${FREE_SHIPPING_THRESHOLD}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className="h-full bg-light-secondary transition-all duration-surface-enter"
                    style={{
                      width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Itemized list */}
              <div className="flex flex-col gap-3">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="rounded-md bg-light-surface-container-lowest border-2 border-light-outline-variant p-3.5 flex items-center gap-3.5"
                  >
                    <ProductImage
                      src={product.imageUrl}
                      alt={product.imageAlt}
                      fallbackTitle={product.name}
                      accentColor={product.accentColor}
                      className="w-16 h-16 rounded-sm object-cover border border-light-surface-container shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-headline text-title-md text-light-on-surface truncate">
                          {product.name}
                        </h4>
                        <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                          ${product.price * quantity}
                        </span>
                      </div>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {product.packSummary}
                      </span>
                      <div className="flex items-center justify-between pt-1">
                        <div className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, -1)}
                            aria-label={`Decrease ${product.name} quantity`}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                          >
                            −
                          </button>
                          <span className="font-mono text-mono-sm tabular-nums w-5 text-center">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 1)}
                            aria-label={`Increase ${product.name} quantity`}
                            className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-light-surface-container text-light-on-surface cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id)}
                          className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !orderConfirmed && (
          <div className="px-6 py-5 border-t-2 border-light-outline-variant bg-light-surface-container-lowest flex flex-col gap-4">
            <div className="flex flex-col gap-1.5 font-mono text-mono-md tabular-nums">
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-light-on-surface-variant">
                <span>Shipping</span>
                <span>{shippingCost === 0 ? 'FREE' : `$${shippingCost}`}</span>
              </div>
              <div className="flex justify-between text-title-md text-light-on-surface pt-2 border-t border-light-surface-container">
                <span className="font-headline">Total</span>
                <span>${orderTotal}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary border-2 border-light-primary px-6 py-3 font-label text-label-lg hover:bg-cherry-pop transition-colors duration-state-change cursor-pointer"
            >
              <span>Checkout · ${orderTotal}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
