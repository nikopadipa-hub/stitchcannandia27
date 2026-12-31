import { useEffect } from 'react';
import { MaterialIcon } from './MaterialIcon';
import { SmartImage } from './SmartImage';

export interface LightboxPayload {
  src: string;
  title: string;
  alt: string;
}

interface ImageLightboxProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export function ImageLightbox({ item, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-light-on-surface/95 flex flex-col justify-between p-gutter-sm"
    >
      <div
        className="flex items-center justify-between gap-gutter-sm px-gutter-xs pt-gutter-xs"
        onClick={(e) => e.stopPropagation()}
      >
        <p id="lightbox-title" className="font-title text-title-md text-light-on-primary truncate">
          {item.title || 'CANNANDIA'}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar imagen ampliada"
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest/20 text-light-on-primary hover:bg-light-surface-container-lowest/30 transition-colors duration-state-change ease-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-light-on-primary"
        >
          <MaterialIcon name="close" className="text-[22px]" />
        </button>
      </div>

      <div
        className="flex-1 flex items-center justify-center overflow-auto py-gutter-xs"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <SmartImage
          src={item.src}
          alt={item.alt || item.title || 'Imagen ampliada CANNANDIA'}
          fallbackLabel={item.title}
          className="w-full h-full max-h-[82vh] object-contain"
        />
      </div>

      <p className="text-center font-label text-label-sm text-light-on-primary/75 pb-gutter-xs">
        Pellizca para hacer zoom · Toca ✕ para cerrar
      </p>
    </div>
  );
}
