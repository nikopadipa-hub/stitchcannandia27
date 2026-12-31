import { useMemo, useRef, useState } from 'react';
import {
  BRAND_LOGO_URL,
  FIVE_SPECTRUMS_GUIDE_URL,
  PRODUCTS,
  Product,
  ProductCategory,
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
import { ProductModal } from '../components/ProductModal';

interface CatalogScreenProps {
  onOpenSpectrum: (key?: SpectrumKey) => void;
  onOpenDosage: () => void;
  onOpenSymptoms: (query: string) => void;
  onOpenEvaluation: () => void;
  onExpandImage: (payload: LightboxPayload) => void;
}

export function CatalogScreen({
  onOpenSpectrum,
  onOpenDosage,
  onOpenSymptoms,
  onOpenEvaluation,
  onExpandImage,
}: CatalogScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todos');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const trimmedQuery = searchQuery.trim();
  const normalizedQuery = normalizeText(trimmedQuery);

  const { matchedRule, hasPain } = useMemo(
    () => matchSymptoms(trimmedQuery, true),
    [trimmedQuery]
  );

  const showRecommendation = normalizedQuery.length >= 2 && Boolean(matchedRule || hasPain);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const searchable = normalizeText(`${product.name} ${product.material} ${product.desc}`);
      const matchesCat = activeCategory === 'todos' || product.category === activeCategory;
      const matchesDirect = normalizedQuery === '' || searchable.includes(normalizedQuery);
      const matchesRecOil = Boolean(matchedRule && product.name === matchedRule.productName);
      const matchesPainCream = hasPain && product.name === 'Crema Antiinflamatoria';
      return matchesCat && (matchesDirect || matchesRecOil || matchesPainCream);
    });
  }, [activeCategory, normalizedQuery, matchedRule, hasPain]);

  const recommendationWaUrl = useMemo(() => {
    if (!showRecommendation) return buildWhatsAppUrl('Hola CANNANDIA, quiero orientación.');
    const oilLabel = matchedRule
      ? matchedRule.label
      : 'Espectro Tipo 2 · Antiinflamatorio (20 ml)';
    const creamSuffix = hasPain ? ' + Crema Antiinflamatoria y Analgésica (60 ml).' : '.';
    return buildWhatsAppUrl(
      `Hola CANNANDIA, quiero tratar: ${trimmedQuery}. Me interesa su recomendación: ${oilLabel}${creamSuffix}`
    );
  }, [showRecommendation, trimmedQuery, matchedRule, hasPain]);

  const handleReset = () => {
    setSearchQuery('');
    setActiveCategory('todos');
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    inputRef.current?.focus();
  };

  const categoryChipClass = (cat: ProductCategory) =>
    activeCategory === cat
      ? 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change'
      : 'inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high';

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col pb-28">
      {/* Top Brand Header */}
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <div className="relative w-20 h-20 shrink-0 flex items-center justify-center group">
              <span
                aria-hidden="true"
                className="brand-logo-glow absolute inset-1 rounded-full bg-light-primary/15 blur-md pointer-events-none"
              />
              <SmartImage
                src={BRAND_LOGO_URL}
                alt="Logo oficial CANNANDIA"
                isLogo
                className="brand-logo-float relative w-20 h-20 object-contain drop-shadow-md transition-transform duration-state-change ease-state-change group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-headline-md text-light-on-surface leading-tight tracking-tight truncate">
                CANNANDIA
              </span>
              <span className="font-label text-label-md text-light-primary leading-snug truncate">
                Podemos vivir mejor
              </span>
            </div>
          </div>

          <span className="self-start inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm">
            <MaterialIcon name="verified" className="text-[15px] text-light-primary shrink-0" />
            <span>12 años acompañándote en tu búsqueda de equilibrio y salud</span>
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Medicina Cannábica Integral
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            Ciencia, naturaleza y acompañamiento humano. Explora nuestras formulaciones personalizadas y consulta por WhatsApp.
          </p>
        </div>
      </header>

      {/* Search & Category Filters */}
      <section aria-label="Buscar y filtrar productos" className="px-page-margin flex flex-col gap-gutter-md pb-gutter-md">
        <div className="rounded-xl bg-light-primary p-gutter-lg text-light-on-primary shadow-md flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="catalog-symptom-search"
              className="font-headline text-headline-md text-light-on-primary leading-tight"
            >
              ¿Qué quieres tratar hoy?
            </label>
            <p className="font-body text-body-sm text-light-on-primary/85">
              Escribe tus síntomas y te sugerimos al instante el espectro ideal para ti.
            </p>
          </div>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              if (trimmedQuery.length >= 2) {
                onOpenSymptoms(trimmedQuery);
              } else {
                inputRef.current?.focus();
              }
            }}
            className="relative flex items-center w-full bg-light-surface-container-lowest rounded-full p-1.5 pl-gutter-sm shadow-sm focus-within:ring-2 focus-within:ring-light-secondary-container transition-shadow duration-state-change ease-state-change"
          >
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-variant text-light-primary mr-gutter-sm shrink-0"
            >
              <MaterialIcon name="search" className="text-[20px]" />
            </span>
            <input
              id="catalog-symptom-search"
              ref={inputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="¿Qué quieres tratar hoy? Escribe tus síntomas"
              placeholder="Ej: ansiedad, artritis, insomnio, dolor..."
              className="w-full min-w-0 bg-transparent border-0 p-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant/80 focus:ring-0 focus:outline-none"
            />
            {normalizedQuery.length > 0 && (
              <button
                type="button"
                onClick={handleClearSearch}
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

          <div className="flex items-center gap-gutter-xs overflow-x-auto no-scrollbar">
            <span className="font-label text-label-sm text-light-on-primary/75 whitespace-nowrap shrink-0 mr-1">
              Frecuentes:
            </span>
            {['Ansiedad', 'Artritis', 'Insomnio', 'Diabetes', 'Dolor muscular', 'Migraña'].map(
              (term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="px-gutter-md py-1 rounded-full bg-light-on-primary/15 text-light-on-primary font-label text-label-sm hover:bg-light-on-primary/25 transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                >
                  {term}
                </button>
              )
            )}
          </div>
        </div>

        {/* Category & Navigation Chips */}
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto no-scrollbar py-gutter-xs"
          role="group"
          aria-label="Categorías"
        >
          <button
            type="button"
            aria-pressed={activeCategory === 'todos'}
            onClick={() => setActiveCategory('todos')}
            className={categoryChipClass('todos')}
          >
            <span>Todos</span>
          </button>

          <button
            type="button"
            aria-pressed={activeCategory === 'espectros'}
            onClick={() => setActiveCategory('espectros')}
            className={categoryChipClass('espectros')}
          >
            <span>5 Espectros</span>
          </button>

          <button
            type="button"
            aria-pressed={activeCategory === 'cremas'}
            onClick={() => setActiveCategory('cremas')}
            className={categoryChipClass('cremas')}
          >
            <span>Cremas</span>
          </button>

          <button
            type="button"
            onClick={onOpenDosage}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary/10 text-light-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant"
          >
            <MaterialIcon name="water_drop" className="text-[16px]" />
            <span>Guía de dosis</span>
          </button>

          <button
            type="button"
            onClick={onOpenEvaluation}
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary/10 text-light-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change hover:bg-light-surface-variant"
          >
            <MaterialIcon name="assignment" className="text-[16px]" />
            <span>Evaluación</span>
          </button>
        </div>

        {/* Dynamic Symptom Recommendation Banner */}
        {showRecommendation && (
          <div
            aria-live="polite"
            className="rounded-lg bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm"
          >
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-xs">
                <MaterialIcon name="medical_services" className="text-[18px] text-light-primary shrink-0" />
                <p className="font-label text-label-md text-light-on-surface">
                  Recomendación para &ldquo;{trimmedQuery}&rdquo;
                </p>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap shrink-0">
                Sugerencia
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <p className="font-body text-body-md text-light-on-surface">
                {matchedRule
                  ? `Aceite recomendado: ${matchedRule.label} — ${matchedRule.reason}`
                  : 'Aceite recomendado: Espectro Tipo 2 · Antiinflamatorio (20 ml) — ayuda a reducir la inflamación y el dolor.'}
              </p>
              <p className="font-body text-body-sm text-light-primary">
                {hasPain
                  ? '+ Complemento para el dolor: Crema Antiinflamatoria y Analgésica (60 ml · S/ 70) de aplicación tópica.'
                  : '¿Presentas dolor localizado? Si hay dolor, podemos sumar nuestra Crema Antiinflamatoria y Analgésica (60 ml · S/ 70).'}
              </p>
            </div>

            <a
              href={recommendationWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
            >
              <MaterialIcon name="chat" className="text-[16px]" />
              <span>Consultar recomendación por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenSymptoms(trimmedQuery)}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
            >
              <MaterialIcon name="search" className="text-[15px]" />
              <span>Ver resultados detallados por síntomas</span>
            </button>
          </div>
        )}
      </section>

      {/* Main Product Catalog */}
      <main className="px-page-margin flex-1 flex flex-col gap-gutter-lg">
        <div className="flex items-center justify-between">
          <p className="font-label text-label-md text-light-on-surface-variant tabular-nums">
            {filteredProducts.length === 1
              ? '1 formulación disponible'
              : `${filteredProducts.length} formulaciones disponibles`}
          </p>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Toca para ver detalles
          </span>
        </div>

        {/* 2-Column Mobile / 4-Column Desktop Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md items-stretch">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="h-full rounded-lg bg-light-surface-container-lowest p-gutter-md flex flex-col justify-between gap-gutter-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-sm"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="relative w-full aspect-[4/3] rounded-md bg-light-surface-container-low overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-light-primary"
                  >
                    <SmartImage
                      src={product.img}
                      alt={product.imgAlt}
                      fallbackLabel={product.cardTitle}
                      className={`w-full h-full object-cover ${product.cropObjectPosition ?? ''}`}
                    />
                    {product.badge && (
                      <span className="absolute top-2 left-2 px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                        {product.badge}
                      </span>
                    )}
                  </button>

                  <header className="flex flex-col gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-left focus-visible:outline-2 focus-visible:outline-light-primary rounded-sm"
                    >
                      <h2 className="font-title text-title-md text-light-on-surface text-balance">
                        {product.cardTitle}
                      </h2>
                    </button>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {product.cardSubtitle}
                    </p>
                  </header>
                </div>

                <footer className="flex items-center justify-between gap-gutter-xs pt-gutter-xs">
                  <span className="font-price text-price-md text-light-on-surface tabular-nums whitespace-nowrap">
                    {product.priceAmount}
                  </span>
                  <a
                    href={buildWhatsAppUrl(product.whatsappMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
                  >
                    <MaterialIcon name="chat" className="text-[14px]" />
                    <span>Pedir</span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-light-surface-container-low p-gutter-xl flex flex-col items-center text-center gap-gutter-sm my-gutter-lg">
            <MaterialIcon name="inventory_2" className="text-[32px] text-light-on-surface-variant" />
            <p className="font-title text-title-md text-light-on-surface">
              No encontramos esa formulación
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Prueba con otra palabra o escríbenos por WhatsApp para orientarte según tu necesidad.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
            >
              <span>Ver todo el catálogo</span>
            </button>
          </div>
        )}

        {/* Brand Philosophy & 3 Pillars */}
        <section
          aria-label="Nuestra filosofía y metodología"
          className="mt-gutter-md rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                Verdadera medicina: más allá de las gotas
              </h2>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary/10 text-light-primary font-label text-label-sm whitespace-nowrap shrink-0 tabular-nums">
                Terapia S/ 180
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              Nuestras formulaciones son de alta pureza, pero si no cambiamos lo que comemos y no limpiamos el cuerpo, nada puede hacerse. Cada espectro conlleva su dieta y su protocolo de limpieza interna de cada sistema (hepático, nervioso, digestivo, glandular, cutáneo, etc.) diseñados de manera personalizada:
            </p>
          </div>

          <figure className="rounded-md bg-light-surface-container-lowest overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() =>
                onExpandImage({
                  src: FIVE_SPECTRUMS_GUIDE_URL,
                  title: 'Guía de los 5 Espectros CANNANDIA',
                  alt: 'Guía visual de los 5 Espectros CANNANDIA: Tipo 1 Neurológico, Tipo 2 Antiinflamatorio, Tipo 3 Metabólico, Tipo 4 Antidegenerativo y Tipo 5 Oncológico',
                })
              }
              aria-label="Ampliar guía visual de los 5 Espectros CANNANDIA a pantalla completa"
              className="relative w-full text-left focus-visible:outline-2 focus-visible:outline-light-primary group"
            >
              <SmartImage
                src={FIVE_SPECTRUMS_GUIDE_URL}
                alt="Guía visual de los 5 Espectros CANNANDIA: Tipo 1 Neurológico, Tipo 2 Antiinflamatorio, Tipo 3 Metabólico, Tipo 4 Antidegenerativo y Tipo 5 Oncológico"
                fallbackLabel="Guía de los 5 Espectros CANNANDIA"
                fallbackIcon="science"
                className="w-full h-auto min-h-[160px] object-contain"
              />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full bg-light-on-surface/75 text-light-on-primary font-label text-label-sm">
                <MaterialIcon name="zoom_in" className="text-[15px]" />
                <span>Ampliar</span>
              </span>
            </button>
            <figcaption className="px-gutter-md py-gutter-sm font-body text-body-sm text-light-on-surface-variant">
              Nuestros 5 espectros medicinales 100% orgánicos (20 ml), cada uno acompañado de su dieta y protocolo de limpieza interna personalizado.
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-sm">
            <div className="rounded-md bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <MaterialIcon name="restaurant" className="text-[20px] text-light-primary shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-md text-light-on-surface">
                  Dieta por cada espectro
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Diseño alimentario personalizado según tu espectro y condición como base real de sanación.
                </p>
              </div>
            </div>

            <div className="rounded-md bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <MaterialIcon name="cleaning_services" className="text-[20px] text-light-primary shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-md text-light-on-surface">
                  Limpieza interna por sistemas
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Protocolos personalizados para sistema hepático, nervioso, digestivo, glandular y cutáneo.
                </p>
              </div>
            </div>

            <div className="rounded-md bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <MaterialIcon name="psychology" className="text-[20px] text-light-primary shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-md text-light-on-surface">
                  Reactivación glandular
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Gotas y cremas personalizadas que apoyan la autorregulación y equilibrio químico natural.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
            <p className="font-label text-label-sm text-light-on-surface-variant">
              Ing. Químico Nikolai Díaz · Fundador · Cusco, Perú
            </p>
            <div className="flex flex-wrap items-center gap-gutter-xs">
              <button
                type="button"
                onClick={onOpenEvaluation}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <MaterialIcon name="assignment" className="text-[15px]" />
                <span>Evaluación inicial</span>
              </button>
              <button
                type="button"
                onClick={onOpenDosage}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <MaterialIcon name="water_drop" className="text-[15px]" />
                <span>Guía de dosificación</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenSpectrum('tipo1')}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
              >
                <MaterialIcon name="science" className="text-[15px]" />
                <span>Ver 5 Espectros</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <FloatingWhatsAppBar
        label={`Atención por WhatsApp · ${WHATSAPP_DISPLAY}`}
        sublabel="Asesoría personalizada y pedidos"
        message="Hola CANNANDIA, quiero información sobre sus formulaciones."
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onExpandImage={onExpandImage}
        onOpenSpectrum={(key) => onOpenSpectrum(key)}
      />
    </div>
  );
}
