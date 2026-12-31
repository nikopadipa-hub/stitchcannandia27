import { useCallback, useEffect, useState } from 'react';
import { SPECTRUM_ORDER, SpectrumKey } from './data/catalog';
import { ImageLightbox, LightboxPayload } from './components/ImageLightbox';
import { CatalogScreen } from './screens/CatalogScreen';
import { SpectrumDetailScreen } from './screens/SpectrumDetailScreen';
import { DosageGuideScreen } from './screens/DosageGuideScreen';
import { SymptomResultsScreen } from './screens/SymptomResultsScreen';
import { EvaluationScreen } from './screens/EvaluationScreen';

type AppRoute =
  | { view: 'catalog' }
  | { view: 'detail'; spectrum: SpectrumKey }
  | { view: 'dosage' }
  | { view: 'symptoms'; query: string }
  | { view: 'evaluation' };

function isSpectrumKey(value: string): value is SpectrumKey {
  return (SPECTRUM_ORDER as string[]).includes(value);
}

function parseHash(hash: string): AppRoute {
  const raw = hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const path = pathPart.replace(/\/+$/, '') || '/';

  if (path.startsWith('/producto/')) {
    const key = path.replace('/producto/', '');
    return { view: 'detail', spectrum: isSpectrumKey(key) ? key : 'tipo1' };
  }

  if (path === '/producto') {
    return { view: 'detail', spectrum: 'tipo1' };
  }

  if (path === '/dosificacion') {
    return { view: 'dosage' };
  }

  if (path === '/sintomas') {
    const params = new URLSearchParams(queryPart);
    return { view: 'symptoms', query: params.get('q') ?? '' };
  }

  if (path === '/evaluacion') {
    return { view: 'evaluation' };
  }

  return { view: 'catalog' };
}

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'catalog':
      return '#/';
    case 'detail':
      return `#/producto/${route.spectrum}`;
    case 'dosage':
      return '#/dosificacion';
    case 'symptoms':
      return route.query.trim()
        ? `#/sintomas?q=${encodeURIComponent(route.query.trim())}`
        : '#/sintomas';
    case 'evaluation':
      return '#/evaluacion';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHash(window.location.hash));
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    const nextHash = routeToHash(next);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const goCatalog = useCallback(() => navigate({ view: 'catalog' }), [navigate]);
  const goSpectrum = useCallback(
    (key: SpectrumKey = 'tipo1') => navigate({ view: 'detail', spectrum: key }),
    [navigate]
  );
  const goDosage = useCallback(() => navigate({ view: 'dosage' }), [navigate]);
  const goSymptoms = useCallback(
    (query = '') => navigate({ view: 'symptoms', query }),
    [navigate]
  );
  const goEvaluation = useCallback(() => navigate({ view: 'evaluation' }), [navigate]);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body antialiased">
      {route.view === 'catalog' && (
        <CatalogScreen
          onOpenSpectrum={goSpectrum}
          onOpenDosage={goDosage}
          onOpenSymptoms={goSymptoms}
          onOpenEvaluation={goEvaluation}
          onExpandImage={setLightboxItem}
        />
      )}

      {route.view === 'detail' && (
        <SpectrumDetailScreen
          activeSpectrum={route.spectrum}
          onSelectSpectrum={goSpectrum}
          onBack={goCatalog}
          onExpandImage={setLightboxItem}
        />
      )}

      {route.view === 'dosage' && <DosageGuideScreen onBack={goCatalog} />}

      {route.view === 'symptoms' && (
        <SymptomResultsScreen
          initialQuery={route.query}
          onBack={goCatalog}
          onOpenSpectrum={goSpectrum}
          onExpandImage={setLightboxItem}
        />
      )}

      {route.view === 'evaluation' && (
        <EvaluationScreen onBack={goCatalog} onOpenSpectrum={goSpectrum} />
      )}

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
