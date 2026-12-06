import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accentColor?: string;
}

export function ProductImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'ProteinX',
  accentColor = '#95002A',
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container-low text-light-on-surface-variant p-6 text-center ${className}`}
      >
        <span
          className="inline-flex items-center justify-center w-12 h-12 rounded-full text-white font-display text-title-lg"
          style={{ backgroundColor: accentColor }}
        >
          X
        </span>
        <span className="font-headline text-title-md text-light-on-surface">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
