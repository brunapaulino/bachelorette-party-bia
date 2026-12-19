import { useState } from 'react';
import { ImageIcon } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
  onClick?: () => void;
}

export function SmartImage({
  src,
  alt,
  className,
  fallbackTitle,
  loading = 'lazy',
  objectPosition,
  onClick,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="smart-img-fallback" role="img" aria-label={alt}>
        <ImageIcon size={28} strokeWidth={1.5} className="smart-img-fallback__icon" />
        <p className="smart-img-fallback__title">{fallbackTitle}</p>
        <span className="smart-img-fallback__path">{src.replace('./', 'public/')}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => setHasError(true)}
      onClick={onClick}
    />
  );
}
