import { useEffect, useState } from 'react';
import { MaterialIcon } from './MaterialIcon';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackIcon?: string;
  isLogo?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackIcon = 'spa',
  isLogo = false,
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    if (isLogo) {
      return (
        <div
          className={`flex items-center justify-center rounded-full bg-light-primary text-light-on-primary font-headline font-bold ${className}`}
          aria-label={alt}
        >
          <span>C</span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-light-surface-variant to-light-surface-container-low text-light-primary p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <MaterialIcon name={fallbackIcon} className="text-[28px] opacity-80" />
        {fallbackLabel && (
          <span className="font-label text-label-sm text-light-on-surface-variant line-clamp-2">
            {fallbackLabel}
          </span>
        )}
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
