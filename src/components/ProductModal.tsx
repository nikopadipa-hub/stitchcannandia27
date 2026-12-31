import { useEffect } from 'react';
import { MaterialIcon } from './MaterialIcon';
import { SmartImage } from './SmartImage';
import { Product, SpectrumKey, buildWhatsAppUrl } from '../data/catalog';
import { LightboxPayload } from './ImageLightbox';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onExpandImage: (payload: LightboxPayload) => void;
  onOpenSpectrum: (key: SpectrumKey) => void;
}

export function ProductModal({
  product,
  onClose,
  onExpandImage,
  onOpenSpectrum,
}: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const waUrl = buildWhatsAppUrl(
    `Hola CANNANDIA, me interesa pedir: ${product.name} (${product.priceFull}).`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-30 flex items-end md:items-center justify-center bg-light-on-surface/50 p-0 md:p-gutter-lg"
    >
      <div className="animate-sheet-enter w-full max-w-md bg-light-surface-container-lowest rounded-t-xl md:rounded-xl p-gutter-lg flex flex-col gap-gutter-md shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs min-w-0">
            <h2 id="modal-title" className="font-headline text-headline-md text-light-on-surface text-balance">
              {product.name}
            </h2>
            <span className="font-price text-price-md text-light-primary tabular-nums">
              {product.priceFull}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar detalle"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>

        <button
          type="button"
          onClick={() =>
            onExpandImage({
              src: product.img,
              title: product.name,
              alt: product.imgAlt,
            })
          }
          aria-label="Ampliar imagen a pantalla completa"
          className="relative w-full aspect-[4/3] rounded-lg bg-light-surface-container-low overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-light-primary shrink-0"
        >
          <SmartImage
            src={product.img}
            alt={product.name}
            fallbackLabel={product.name}
            className="w-full h-full object-contain"
          />
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full bg-light-on-surface/75 text-light-on-primary font-label text-label-sm">
            <MaterialIcon name="zoom_in" className="text-[15px]" />
            <span>Ampliar</span>
          </span>
        </button>

        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {product.desc}
        </p>

        <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
          <div className="flex items-start gap-gutter-sm">
            <MaterialIcon name="science" className="text-[18px] text-light-primary shrink-0 mt-0.5" />
            <span className="font-body text-body-sm text-light-on-surface">{product.material}</span>
          </div>
          <div className="flex items-start gap-gutter-sm">
            <MaterialIcon name="water_drop" className="text-[18px] text-light-primary shrink-0 mt-0.5" />
            <span className="font-body text-body-sm text-light-on-surface">{product.size}</span>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
          >
            <MaterialIcon name="chat" className="text-[20px]" />
            <span>Pedir por WhatsApp</span>
          </a>

          {product.spectrumKey && (
            <button
              type="button"
              onClick={() => {
                const key = product.spectrumKey!;
                onClose();
                onOpenSpectrum(key);
              }}
              className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-xl py-gutter-sm rounded-full bg-light-surface-container-low text-light-primary font-label text-label-md hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
            >
              <MaterialIcon name="info" className="text-[18px]" />
              <span>Ver ficha completa del espectro</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
