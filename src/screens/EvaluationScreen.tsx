import { useMemo, useState } from 'react';
import {
  BRAND_LOGO_URL,
  SPECTRUMS,
  SpectrumKey,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/catalog';
import { MaterialIcon } from '../components/MaterialIcon';
import { SmartImage } from '../components/SmartImage';
import { FloatingWhatsAppBar } from '../components/FloatingWhatsAppBar';

interface EvaluationScreenProps {
  onBack: () => void;
  onOpenSpectrum: (key: SpectrumKey) => void;
}

const GOAL_OPTIONS: Array<{ key: SpectrumKey; label: string; hint: string }> = [
  { key: 'tipo1', label: 'Ansiedad, sueño o estrés', hint: 'Sistema nervioso y descanso' },
  { key: 'tipo2', label: 'Inflamación o dolor crónico', hint: 'Artritis, fibromialgia, autoinmune' },
  { key: 'tipo3', label: 'Metabolismo y hormonas', hint: 'Diabetes, tiroides, SOP, menopausia' },
  { key: 'tipo4', label: 'Salud integral y vitalidad', hint: 'Cardiovascular, digestivo, artrosis' },
  { key: 'tipo5', label: 'Soporte oncológico', hint: 'Quimioterapia, apetito y bienestar' },
];

export function EvaluationScreen({ onBack, onOpenSpectrum }: EvaluationScreenProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [selectedGoal, setSelectedGoal] = useState<SpectrumKey>('tipo1');
  const [hasLocalizedPain, setHasLocalizedPain] = useState(false);
  const [notes, setNotes] = useState('');

  const recommended = SPECTRUMS[selectedGoal];

  const waMessage = useMemo(() => {
    const lines = [
      'Hola CANNANDIA, completé mi evaluación inicial rápida:',
      name.trim() ? `Nombre: ${name.trim()}` : null,
      age.trim() ? `Edad: ${age.trim()} años` : null,
      `Motivo principal: ${GOAL_OPTIONS.find((g) => g.key === selectedGoal)?.label ?? ''}`,
      `Dolor localizado: ${hasLocalizedPain ? 'Sí (interesa Crema Analgésica 60 ml)' : 'No'}`,
      notes.trim() ? `Notas / medicación actual: ${notes.trim()}` : null,
      `Espectro sugerido: ${recommended.title} (20 ml)${hasLocalizedPain ? ' + Crema Antiinflamatoria y Analgésica (60 ml)' : ''}.`,
    ].filter(Boolean);
    return lines.join('\n');
  }, [name, age, selectedGoal, hasLocalizedPain, notes, recommended]);

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col pb-28">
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
                Evaluación inicial
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                Orientación personalizada
              </span>
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-sm whitespace-nowrap shrink-0">
          <MaterialIcon name="assignment" className="text-[15px] text-light-primary" />
          <span>2 min</span>
        </span>
      </header>

      <main className="px-page-margin flex-1 flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Evaluación inicial rápida
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-2xl">
            Cuéntanos brevemente qué necesitas tratar para preparar tu consulta personalizada por WhatsApp con nuestro equipo.
          </p>
        </section>

        <section className="rounded-lg bg-light-surface-container-lowest p-gutter-lg flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Tu nombre (opcional)
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. María Quispe"
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Edad (opcional)
              </span>
              <input
                type="number"
                min="1"
                max="120"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Ej. 42"
                className="rounded-md bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary tabular-nums"
              />
            </label>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface">
              ¿Qué deseas priorizar?
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm" role="radiogroup" aria-label="Motivo principal">
              {GOAL_OPTIONS.map((goal) => {
                const selected = selectedGoal === goal.key;
                return (
                  <button
                    key={goal.key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedGoal(goal.key)}
                    className={
                      selected
                        ? 'rounded-md bg-light-primary text-light-on-primary p-gutter-md text-left flex flex-col gap-gutter-xs transition-colors duration-state-change ease-state-change'
                        : 'rounded-md bg-light-surface-container-low text-light-on-surface p-gutter-md text-left flex flex-col gap-gutter-xs hover:bg-light-surface-container-high transition-colors duration-state-change ease-state-change'
                    }
                  >
                    <span className="font-label text-label-lg">{goal.label}</span>
                    <span
                      className={`font-body text-body-sm ${
                        selected ? 'text-light-on-primary/85' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {goal.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-md bg-light-surface-container-low p-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                ¿Presentas dolor muscular o articular localizado?
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Incluiremos la Crema Antiinflamatoria y Analgésica (60 ml · S/ 70)
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={hasLocalizedPain}
              onClick={() => setHasLocalizedPain((prev) => !prev)}
              className={`px-gutter-lg py-gutter-sm rounded-full font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change ease-state-change ${
                hasLocalizedPain
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              {hasLocalizedPain ? 'Sí' : 'No'}
            </button>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface">
              Otros síntomas o medicación actual (opcional)
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Indica si tomas medicamentos o si tienes alguna consulta específica..."
              className="rounded-md bg-light-surface-container-low border border-light-outline-variant/60 px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary resize-none"
            />
          </label>
        </section>

        {/* Live Recommendation Summary */}
        <section className="rounded-lg bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-sm flex-wrap">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary">
                Orientación sugerida
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {recommended.title}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {recommended.subtitle}
                {hasLocalizedPain ? ' Complementado con Crema Analgésica tópica (60 ml).' : ''}
              </p>
            </div>
            <span className="font-price text-price-md text-light-primary tabular-nums whitespace-nowrap shrink-0">
              {hasLocalizedPain ? 'S/ 250' : 'S/ 180'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={() => onOpenSpectrum(recommended.key)}
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-md hover:bg-light-surface-variant transition-colors duration-state-change ease-state-change"
            >
              <MaterialIcon name="info" className="text-[16px]" />
              <span>Ver ficha del espectro</span>
            </button>
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change ease-state-change"
            >
              <MaterialIcon name="chat" className="text-[16px]" />
              <span>Enviar evaluación</span>
            </a>
          </div>
        </section>
      </main>

      <FloatingWhatsAppBar
        label="Enviar evaluación por WhatsApp"
        sublabel={`Atención directa · ${WHATSAPP_DISPLAY}`}
        message={waMessage}
      />
    </div>
  );
}
