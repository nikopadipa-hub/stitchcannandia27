import { useState } from 'react';
import {
  BRAND_LOGO_URL,
  DOSAGE_STEPS,
  FAQ_ITEMS,
  WHATSAPP_DISPLAY,
} from '../data/catalog';
import { MaterialIcon } from '../components/MaterialIcon';
import { SmartImage } from '../components/SmartImage';
import { FloatingWhatsAppBar } from '../components/FloatingWhatsAppBar';

interface DosageGuideScreenProps {
  onBack: () => void;
}

export function DosageGuideScreen({ onBack }: DosageGuideScreenProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
                Guía de dosificación
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                Uso seguro y progresivo
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0">
          <MaterialIcon name="verified" className="text-[15px] text-light-primary" />
          <span>+12 años</span>
        </span>
      </header>

      {/* Main Guide Content */}
      <main className="px-page-margin flex-1 flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Cómo iniciar tu tratamiento
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            Cada organismo es único. En CANNANDIA te acompañamos paso a paso para encontrar tu dosis ideal de forma gradual y segura.
          </p>
        </section>

        {/* Integral Medicine Philosophy */}
        <section
          aria-label="Filosofía de tratamiento integral"
          className="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-light-on-surface">
              Las gotas no trabajan solas
            </h2>
            <span className="font-price text-price-md text-light-primary tabular-nums whitespace-nowrap shrink-0">
              S/ 180
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
            Nuestras formulaciones son de alta pureza, pero si no cambiamos lo que comemos y no limpiamos el cuerpo, nada puede hacerse. Cada espectro conlleva su dieta y su protocolo de limpieza interna de cada sistema (hepático, nervioso, digestivo, glandular, cutáneo, etc.) diseñados de manera personalizada:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm pt-gutter-xs">
            <div className="rounded-md bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-sm">
              <MaterialIcon name="restaurant" className="text-[20px] text-light-primary shrink-0" />
              <div className="flex flex-col gap-gutter-xs">
                <h3 className="font-label text-label-md text-light-on-surface">
                  Dieta personalizada por espectro
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Plan alimentario terapéutico adaptado a tu espectro, síntomas y metabolismo.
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
                  Protocolos diseñados para el sistema hepático, nervioso, digestivo, glandular y cutáneo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dosage Steps */}
        <section aria-label="Protocolo de dosificación" className="flex flex-col gap-gutter-sm">
          {DOSAGE_STEPS.map((step) => (
            <article
              key={step.title}
              className="rounded-lg bg-light-surface-container-lowest p-gutter-md flex items-start gap-gutter-md"
            >
              <div className="w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary flex items-center justify-center shrink-0">
                <MaterialIcon name={step.icon} className="text-[20px]" />
              </div>
              <div className="flex-1 flex flex-col gap-gutter-xs min-w-0">
                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <h2 className="font-title text-title-md text-light-on-surface">
                    {step.title}
                  </h2>
                  <span className="font-price text-price-md text-light-primary tabular-nums whitespace-nowrap shrink-0">
                    {step.dose}
                  </span>
                </div>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </section>

        {/* FAQ Section */}
        <section
          aria-label="Preguntas frecuentes"
          className="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-sm"
        >
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Preguntas frecuentes
          </h2>

          <div className="flex flex-col gap-gutter-sm">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <button
                  key={item.question}
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left rounded-md bg-light-surface-container-lowest p-gutter-md flex flex-col gap-gutter-xs focus-visible:outline-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change hover:bg-light-surface-bright"
                >
                  <div className="w-full flex items-center justify-between gap-gutter-sm">
                    <span className="font-label text-label-lg text-light-on-surface">
                      {item.question}
                    </span>
                    <MaterialIcon
                      name={isOpen ? 'expand_less' : 'expand_more'}
                      className="text-[20px] text-light-primary shrink-0"
                    />
                  </div>
                  {isOpen && (
                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Founder & Lab Note */}
        <section className="rounded-lg bg-light-surface-container-lowest p-gutter-md flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Evaluación y seguimiento directo
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant">
              Ing. Químico Nikolai Díaz · Cusco, Perú
            </span>
          </div>
          <MaterialIcon name="spa" className="text-[24px] text-light-primary shrink-0" />
        </section>
      </main>

      <FloatingWhatsAppBar
        label="Consultar mi dosis por WhatsApp"
        sublabel={`Asesoría personalizada · ${WHATSAPP_DISPLAY}`}
        message="Hola CANNANDIA, quisiera orientación sobre mi dosificación personalizada."
      />
    </div>
  );
}
