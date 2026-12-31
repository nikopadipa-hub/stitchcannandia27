import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BRAND_LOGO_URL,
  PAIN_CREAM_IMAGE_URL,
  QUICK_SYMPTOMS,
  SYMPTOM_RULES,
  SpectrumKey,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  matchSymptoms,
  normalizeText,
} from '../data/catalog';
import { MaterialIcon } from '../components/MaterialIcon';
import { SmartImage } from '../components/SmartImage';
import { FloatingWhatsAppBar } from '../components/FloatingWhatsAppBar';
import { LightboxPayload } from '../components/ImageLightbox';

interface SymptomResultsScreenProps {
  initialQuery?: string;
  onBack: () => void;
  onOpenSpectrum: (key: SpectrumKey) => void;
  onExpandImage: (payload: LightboxPayload) => void;
}

export function SymptomResultsScreen({
  initialQuery,
  onBack,
  onOpenSpectrum,
  onExpandImage,
}: SymptomResultsScreenProps) {
  const [query, setQuery] = useState(initialQuery?.trim() || 'Artritis y dolor');
  const [manualPainConfirmed, setManualPainConfirmed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setQuery(initialQuery.trim());
      setManualPainConfirmed(false);
    }
  }, [initialQuery]);

  const trimmed = query.trim();
  const normalized = normalizeText(trimmed);

  const { matchedRule, hasPain: keywordPain } = useMemo(
    () => matchSymptoms(trimmed, false),
    [trimmed]
  );

  // Faithful default fallback from Stitch script: rules[4] (Tipo 2) when query >= 2 chars
  const activeRule = matchedRule ?? SYMPTOM_RULES[4];
  const hasPain = manualPainConfirmed || keywordPain;
  const hasValidQuery = normalized.length >= 2;

  const comboWaMessage = hasPain
    ? `Hola CANNANDIA, quiero tratar: ${trimmed}. Me interesa el ${activeRule.title} + Crema Antiinflamatoria y Analgésica (60 ml).`
    : `Hola CANNANDIA, quiero tratar: ${trimmed}. Me interesa el ${activeRule.title}.`;

  const handleQuickSelect = (symptom: string) => {
    setManualPainConfirmed(false);
    setQuery(symptom);
  };

  const handleClear = () => {
    setManualPainConfirmed(false);
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col pb-28">
      {/* Contextual Header */}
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
                Resultados por síntomas
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                Orientación personalizada
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0">
          <MaterialIcon name="verified" className="text-[15px] text-light-primary" />
          <span>Cusco</span>
        </span>
      </header>

      {/* Searchbar & Quick Symptom Chips */}
      <section aria-label="Buscar por síntomas" className="px-page-margin flex flex-col gap-gutter-md pb-gutter-md">
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!hasValidQuery) inputRef.current?.focus();
          }}
          className="relative flex items-center w-full bg-light-surface-container-lowest rounded-full border-2 border-light-primary/25 p-1.5 pl-gutter-sm shadow-md focus-within:border-light-primary focus-within:ring-2 focus-within:ring-light-primary/15 transition-all duration-state-change ease-state-change"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-variant text-light-primary mr-gutter-sm shrink-0"
          >
            <MaterialIcon name="search" className="text-[20px]" />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => {
              setManualPainConfirmed(false);
              setQuery(e.target.value);
            }}
            aria-label="¿Qué quieres tratar hoy? Escribe tus síntomas"
            placeholder="¿Qué quieres tratar hoy? Escribe tus síntomas..."
            className="w-full min-w-0 bg-transparent border-0 p-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:ring-0 focus:outline-none"
          />
          {normalized.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Limpiar búsqueda"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change mr-1 shrink-0"
            >
              <MaterialIcon name="close" className="text-[18px]" />
            </button>
          )}
          <button
            type="submit"
            className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm min-h-[40px] rounded-full bg-light-secondary text-light-on-secondary font-label text-label-md hover:bg-light-on-secondary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Buscar
          </button>
        </form>

        <div
          className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-gutter-xs"
          role="group"
          aria-label="Síntomas frecuentes"
        >
          {QUICK_SYMPTOMS.map((symptom) => {
            const isSelected = normalizeText(symptom) === normalized;
            return (
              <button
                key={symptom}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleQuickSelect(symptom)}
                className={
                  isSelected
                    ? 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change'
                    : 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high'
                }
              >
                <span>{symptom}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Results Main */}
      <main className="px-page-margin flex-1 flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h1 className="font-headline text-headline-md text-light-on-surface text-balance">
            {hasValidQuery ? `Recomendación para «${trimmed}»` : 'Busca tus síntomas'}
          </h1>
        </div>

        {hasValidQuery ? (
          <>
            {/* Primary Recommended Oil Card */}
            <article className="rounded-xl bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-start gap-gutter-md">
                <button
                  type="button"
                  onClick={() =>
                    onExpandImage({
                      src: activeRule.img,
                      title: activeRule.title,
                      alt: `${activeRule.title} CANNANDIA`,
                    })
                  }
                  aria-label="Ampliar imagen del espectro a pantalla completa"
                  className="relative w-24 h-24 rounded-md bg-light-surface-container-low overflow-hidden shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <SmartImage
                    src={activeRule.img}
                    alt={`${activeRule.title} CANNANDIA`}
                    fallbackLabel={activeRule.title}
                    className="w-full h-full object-cover object-[82%_40%]"
                  />
                  <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-light-on-surface/75 text-light-on-primary inline-flex items-center justify-center">
                    <MaterialIcon name="zoom_in" className="text-[14px]" />
                  </span>
                </button>
                <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
                  <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                    Aceite recomendado
                  </span>
                  <h2 className="font-title text-title-md text-light-on-surface text-balance">
                    {activeRule.title}
                  </h2>
                  <span className="font-price text-price-md text-light-primary tabular-nums">
                    S/ 180 · 20 ml
                  </span>
                </div>
              </div>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {activeRule.desc}
              </p>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenSpectrum(activeRule.key)}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change"
                >
                  <MaterialIcon name="info" className="text-[16px]" />
                  <span>Ver espectro</span>
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hola CANNANDIA, quiero pedir el ${activeRule.title} (20 ml).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                >
                  <MaterialIcon name="chat" className="text-[16px]" />
                  <span>Pedir aceite</span>
                </a>
              </div>
            </article>

            {/* Interactive Pain Question Card OR Conditional Pain Relief Cream Card */}
            {!hasPain ? (
              <section
                aria-label="Pregunta sobre dolor"
                className="rounded-xl bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-xs">
                    <MaterialIcon name="help" className="text-[20px] text-light-primary shrink-0" />
                    <h2 className="font-title text-title-md text-light-on-surface">
                      ¿Presentas dolor localizado?
                    </h2>
                  </div>
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary font-label text-label-sm whitespace-nowrap shrink-0">
                    Uso tópico
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  Si sientes dolor articular, muscular o localizado, te recomendamos complementar tu espectro con nuestra Crema Antiinflamatoria y Analgésica (60 ml · S/ 70).
                </p>
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setManualPainConfirmed(true)}
                    className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                  >
                    <MaterialIcon name="add_circle" className="text-[16px]" />
                    <span>Sí, tengo dolor · Recomendar crema</span>
                  </button>
                </div>
              </section>
            ) : (
              <article className="rounded-xl bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-md">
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
                    className="relative w-24 h-24 rounded-md bg-light-surface-container-lowest overflow-hidden shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    <SmartImage
                      src={PAIN_CREAM_IMAGE_URL}
                      alt="Crema Antiinflamatoria y Analgésica CANNANDIA de 60ml"
                      fallbackIcon="healing"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-light-on-surface/75 text-light-on-primary inline-flex items-center justify-center">
                      <MaterialIcon name="zoom_in" className="text-[14px]" />
                    </span>
                  </button>
                  <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
                    <span className="self-start px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary font-label text-label-sm">
                      Si hay dolor · Uso tópico
                    </span>
                    <h2 className="font-title text-title-md text-light-on-surface text-balance">
                      Crema Antiinflamatoria y Analgésica
                    </h2>
                    <span className="font-price text-price-md text-light-primary tabular-nums">
                      S/ 70 · 60 ml
                    </span>
                  </div>
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Complemento tópico ideal para aplicar en articulaciones y músculos adoloridos, potenciando el efecto del espectro oral.
                </p>

                <a
                  href={buildWhatsAppUrl(
                    'Hola CANNANDIA, me interesa pedir la Crema Antiinflamatoria y Analgésica de 60ml.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
                >
                  <MaterialIcon name="chat" className="text-[16px]" />
                  <span>Pedir crema analgésica</span>
                </a>
              </article>
            )}
          </>
        ) : (
          <div className="rounded-lg bg-light-surface-container-low p-gutter-xl flex flex-col items-center text-center gap-gutter-sm">
            <MaterialIcon name="medical_services" className="text-[32px] text-light-on-surface-variant" />
            <p className="font-title text-title-md text-light-on-surface">
              Cuéntanos qué deseas tratar
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Escribe síntomas como ansiedad, insomnio, dolor articular, diabetes o elige una opción arriba para ver nuestra recomendación.
            </p>
          </div>
        )}

        {/* Professional Guidance Note */}
        <section className="rounded-lg bg-light-surface-container-lowest p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Dosificación personalizada
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Te orientamos según tu edad, síntomas y evolución · Ing. Químico Nikolai Díaz
            </span>
          </div>
          <MaterialIcon name="spa" className="text-[24px] text-light-primary shrink-0" />
        </section>
      </main>

      <FloatingWhatsAppBar
        label="Consultar recomendación por WhatsApp"
        sublabel={`${hasPain ? 'Aceite + Crema analgésica' : 'Asesoría personalizada'} · ${WHATSAPP_DISPLAY}`}
        message={comboWaMessage}
      />
    </div>
  );
}
