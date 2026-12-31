import {
  BRAND_LOGO_URL,
  PAIN_CREAM_IMAGE_URL,
  SPECTRUMS,
  SPECTRUM_ORDER,
  SpectrumKey,
  WHATSAPP_DISPLAY,
} from '../data/catalog';
import { MaterialIcon } from '../components/MaterialIcon';
import { SmartImage } from '../components/SmartImage';
import { FloatingWhatsAppBar } from '../components/FloatingWhatsAppBar';
import { LightboxPayload } from '../components/ImageLightbox';

interface SpectrumDetailScreenProps {
  activeSpectrum: SpectrumKey;
  onSelectSpectrum: (key: SpectrumKey) => void;
  onBack: () => void;
  onExpandImage: (payload: LightboxPayload) => void;
}

export function SpectrumDetailScreen({
  activeSpectrum,
  onSelectSpectrum,
  onBack,
  onExpandImage,
}: SpectrumDetailScreenProps) {
  const detail = SPECTRUMS[activeSpectrum] ?? SPECTRUMS.tipo1;

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col pb-28">
      {/* Contextual Detail Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Volver al catálogo"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change shrink-0"
          >
            <MaterialIcon name="arrow_back" className="text-[20px]" />
          </button>
          <div className="flex items-center gap-gutter-xs min-w-0">
            <SmartImage
              src={BRAND_LOGO_URL}
              alt="Logo oficial CANNANDIA"
              isLogo
              className="w-8 h-8 object-contain shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface leading-tight truncate">
                Detalle de producto
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                CANNANDIA · 5 Espectros
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0">
          <MaterialIcon name="verified" className="text-[15px] text-light-primary" />
          <span>20 ml</span>
        </span>
      </header>

      {/* Spectrum Switcher Chips */}
      <section aria-label="Seleccionar espectro" className="px-page-margin pb-gutter-md">
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-gutter-xs"
          role="group"
          aria-label="Espectros personalizados"
        >
          {SPECTRUM_ORDER.map((key) => {
            const item = SPECTRUMS[key];
            const isSelected = key === activeSpectrum;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectSpectrum(key)}
                className={
                  isSelected
                    ? 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change'
                    : 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high'
                }
              >
                <span>{item.chipLabel}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Product Detail */}
      <main className="px-page-margin flex-1 flex flex-col gap-gutter-lg">
        {/* Product Hero Image & Title */}
        <section className="rounded-xl bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-md">
          <button
            type="button"
            onClick={() =>
              onExpandImage({
                src: detail.img,
                title: detail.title,
                alt: detail.alt,
              })
            }
            aria-label="Ampliar imagen a pantalla completa"
            className="relative w-full aspect-[4/5] max-h-[540px] rounded-lg bg-light-surface-container-low overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <SmartImage
              src={detail.img}
              alt={detail.alt}
              fallbackLabel={detail.title}
              className="w-full h-full object-contain"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full bg-light-on-surface/75 text-light-on-primary font-label text-label-sm">
              <MaterialIcon name="zoom_in" className="text-[15px]" />
              <span>Ampliar</span>
            </span>
          </button>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
                {detail.title}
              </h1>
              <span className="font-price text-price-md text-light-primary tabular-nums whitespace-nowrap shrink-0">
                {detail.price}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {detail.subtitle}
            </p>
          </div>
        </section>

        {/* Spectrum Description */}
        <section className="rounded-lg bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Descripción del espectro
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {detail.description}
          </p>

          <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
            <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Presentación
              </span>
              <span className="font-label text-label-lg text-light-on-surface">
                Frasco gotero 20 ml
              </span>
            </div>
            <div className="rounded-md bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Pureza
              </span>
              <span className="font-label text-label-lg text-light-on-surface">
                100% Orgánico
              </span>
            </div>
          </div>
        </section>

        {/* Indications List */}
        <section className="rounded-lg bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              ¿Qué ayuda a tratar?
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Cada frasco se adapta según tus síntomas y evolución.
            </p>
          </div>

          <ul className="flex flex-col gap-gutter-sm">
            {detail.indications.map((indication) => (
              <li
                key={indication.text}
                className="rounded-md bg-light-surface-container-low p-gutter-md flex items-center gap-gutter-sm"
              >
                <MaterialIcon name={indication.icon} className="text-[20px] text-light-primary shrink-0" />
                <span className="font-body text-body-md text-light-on-surface">
                  {indication.text}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Personalized Diet & Internal Cleansing Protocol */}
        <section
          aria-label="Dieta y protocolo de limpieza interna"
          className="rounded-lg bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Dieta y limpieza interna
              </h2>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary font-label text-label-sm whitespace-nowrap shrink-0">
                Diseño personalizado
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              Cada espectro conlleva su dieta y su protocolo de limpieza interna de cada sistema (hepático, nervioso, digestivo, glandular, cutáneo, etc.), diseñados de manera personalizada.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            <div className="rounded-md bg-light-surface-container-low p-gutter-md flex items-start gap-gutter-sm">
              <MaterialIcon name="cleaning_services" className="text-[20px] text-light-primary shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-md text-light-on-surface">
                  Limpieza interna por sistema
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {detail.protocolSystems}
                </p>
              </div>
            </div>

            <div className="rounded-md bg-light-surface-container-low p-gutter-md flex items-start gap-gutter-sm">
              <MaterialIcon name="restaurant" className="text-[20px] text-light-primary shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-md text-light-on-surface">
                  Dieta terapéutica personalizada
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {detail.protocolDiet}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Topical Pain Complement Callout */}
        <section className="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start gap-gutter-md">
            <button
              type="button"
              onClick={() =>
                onExpandImage({
                  src: PAIN_CREAM_IMAGE_URL,
                  title: 'Crema Antiinflamatoria y Analgésica · 60 ml',
                  alt: 'Crema Antiinflamatoria y Analgésica CANNANDIA de 60ml',
                })
              }
              aria-label="Ampliar imagen de la crema analgésica a pantalla completa"
              className="relative w-16 h-16 rounded-md bg-light-surface-container-lowest overflow-hidden shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <SmartImage
                src={PAIN_CREAM_IMAGE_URL}
                alt="Crema Antiinflamatoria y Analgésica CANNANDIA de 60ml"
                fallbackIcon="healing"
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-0.5 right-0.5 w-5 h-5 rounded-full bg-light-on-surface/75 text-light-on-primary inline-flex items-center justify-center">
                <MaterialIcon name="zoom_in" className="text-[12px]" />
              </span>
            </button>
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-light-on-surface">
                ¿Presentas dolor localizado?
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                Combina tu espectro con nuestra Crema Antiinflamatoria y Analgésica (60 ml · S/ 70) para alivio muscular y articular directo.
              </p>
            </div>
          </div>
        </section>

        {/* Trust & Origin Footer */}
        <section className="rounded-lg bg-light-surface-container-lowest p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Acompañamiento profesional
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Ing. Químico Nikolai Díaz · +12 años · Cusco, Perú
            </span>
          </div>
          <MaterialIcon name="spa" className="text-[24px] text-light-primary shrink-0" />
        </section>
      </main>

      <FloatingWhatsAppBar
        label={detail.cta}
        sublabel={`Asesoría personalizada · ${WHATSAPP_DISPLAY}`}
        message={`Hola CANNANDIA, quisiera pedir el ${detail.title} (20 ml).`}
      />
    </div>
  );
}
