export const WHATSAPP_NUMBER = '51984118322';
export const WHATSAPP_DISPLAY = '+51 984 118 322';

export const BRAND_LOGO_URL =
  './assets/aistudio/LOGO_CANNANDIA_SIN_FONDO_a0ccec8b.png';

export const FIVE_SPECTRUMS_GUIDE_URL =
  './assets/aistudio/Captura_de_pantalla_2026-06-03_a_la_s__11.04.49_8b1f3740.png';

export const PAIN_CREAM_IMAGE_URL =
  './assets/aistudio/Crema_Cannandia_en_Paisaje_Andino_2f2d5fd0.png';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type SpectrumKey = 'tipo1' | 'tipo2' | 'tipo3' | 'tipo4' | 'tipo5';
export type ProductCategory = 'todos' | 'espectros' | 'cremas';

export interface Product {
  id: string;
  spectrumKey?: SpectrumKey;
  category: 'espectros' | 'cremas';
  name: string;
  cardTitle: string;
  cardSubtitle: string;
  badge?: string;
  priceAmount: string;
  priceFull: string;
  material: string;
  size: string;
  desc: string;
  img: string;
  imgAlt: string;
  cropObjectPosition?: string;
  whatsappMsg: string;
}

export interface SpectrumIndication {
  icon: string;
  text: string;
}

export interface SpectrumDetail {
  key: SpectrumKey;
  chipLabel: string;
  badge: string;
  title: string;
  price: string;
  volume: string;
  subtitle: string;
  description: string;
  img: string;
  alt: string;
  cta: string;
  protocolSystems: string;
  protocolDiet: string;
  indications: SpectrumIndication[];
  symptomDesc: string;
}

export interface SymptomRule {
  key: SpectrumKey;
  productName: string;
  label: string;
  title: string;
  reason: string;
  desc: string;
  img: string;
  keywords: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'espectro-1',
    spectrumKey: 'tipo1',
    category: 'espectros',
    name: 'Espectro Tipo 1 · Neurológico',
    cardTitle: 'Neurológico',
    cardSubtitle: 'Ansiedad, sueño y estrés',
    badge: 'Tipo 1',
    priceAmount: 'S/ 180',
    priceFull: 'S/ 180 · Frasco 20 ml',
    material: 'Apoyo: Ansiedad, estrés, insomnio, migrañas, neuropatías, Parkinson y Alzheimer',
    size: 'Formulación personalizada · Frasco gotero 20 ml',
    desc: 'Apoyo integral para el sistema nervioso y la salud mental. Formulación personalizada para acompañarte hacia el equilibrio físico, emocional y mental.',
    img: './assets/aistudio/Copia_de_Captura_de_pantalla_2026-06-03_a_la_s__10.57.48_4681c7d7.png',
    imgAlt: 'Frasco gotero Espectro Tipo 1 Neurológico de 20ml',
    cropObjectPosition: 'object-[82%_40%]',
    whatsappMsg: 'Hola CANNANDIA, quisiera información sobre el Espectro Tipo 1 (Neurológico).',
  },
  {
    id: 'espectro-2',
    spectrumKey: 'tipo2',
    category: 'espectros',
    name: 'Espectro Tipo 2 · Antiinflamatorio',
    cardTitle: 'Antiinflamatorio',
    cardSubtitle: 'Artritis y dolor crónico',
    badge: 'Tipo 2',
    priceAmount: 'S/ 180',
    priceFull: 'S/ 180 · Frasco 20 ml',
    material: 'Apoyo: Artritis, fibromialgia, lupus, psoriasis, colitis, dolor crónico y postoperatorio',
    size: 'Formulación personalizada · Frasco gotero 20 ml',
    desc: 'Ayuda a reducir la inflamación y el dolor crónico de forma natural, brindando alivio en procesos autoinmunes y articulares.',
    img: './assets/aistudio/Copia_de_Captura_de_pantalla_2026-06-03_a_la_s__10.58.01_036b7426.png',
    imgAlt: 'Frasco gotero Espectro Tipo 2 Antiinflamatorio de 20ml',
    cropObjectPosition: 'object-[82%_40%]',
    whatsappMsg: 'Hola CANNANDIA, quisiera información sobre el Espectro Tipo 2 (Antiinflamatorio).',
  },
  {
    id: 'espectro-3',
    spectrumKey: 'tipo3',
    category: 'espectros',
    name: 'Espectro Tipo 3 · Metabólico',
    cardTitle: 'Metabólico',
    cardSubtitle: 'Equilibrio hormonal',
    badge: 'Tipo 3',
    priceAmount: 'S/ 180',
    priceFull: 'S/ 180 · Frasco 20 ml',
    material: 'Apoyo: Diabetes tipo 1 y 2, hipotiroidismo, SOP, endometriosis y menopausia',
    size: 'Formulación personalizada · Frasco gotero 20 ml',
    desc: 'Apoya el equilibrio metabólico y hormonal del organismo, acompañándote en cada etapa de tu vida.',
    img: './assets/aistudio/Copia_de_Captura_de_pantalla_2026-06-03_a_la_s__10.58.13_3b2a17ee.png',
    imgAlt: 'Frasco gotero Espectro Tipo 3 Metabólico de 20ml',
    cropObjectPosition: 'object-[82%_40%]',
    whatsappMsg: 'Hola CANNANDIA, quisiera información sobre el Espectro Tipo 3 (Metabólico).',
  },
  {
    id: 'espectro-4',
    spectrumKey: 'tipo4',
    category: 'espectros',
    name: 'Espectro Tipo 4 · Antidegenerativo',
    cardTitle: 'Antidegenerativo',
    cardSubtitle: 'Bienestar y vitalidad',
    badge: 'Tipo 4',
    priceAmount: 'S/ 180',
    priceFull: 'S/ 180 · Frasco 20 ml',
    material: 'Apoyo: Salud cardiovascular, respiratoria, digestiva, articular y neurovisual',
    size: 'Formulación personalizada · Frasco gotero 20 ml',
    desc: 'Favorece la salud integral y el envejecimiento saludable: circulación, digestión, artrosis, lumbalgia y cuidado neurovisual.',
    img: './assets/aistudio/Copia_de_Captura_de_pantalla_2026-06-03_a_la_s__10.58.23_ab01192f.png',
    imgAlt: 'Frasco gotero Espectro Tipo 4 Antidegenerativo de 20ml',
    cropObjectPosition: 'object-[82%_40%]',
    whatsappMsg: 'Hola CANNANDIA, quisiera información sobre el Espectro Tipo 4 (Antidegenerativo).',
  },
  {
    id: 'espectro-5',
    spectrumKey: 'tipo5',
    category: 'espectros',
    name: 'Espectro Tipo 5 · Oncológico',
    cardTitle: 'Oncológico',
    cardSubtitle: 'Calidad de vida',
    badge: 'Tipo 5',
    priceAmount: 'S/ 180',
    priceFull: 'S/ 180 · Frasco 20 ml',
    material: 'Apoyo: Control del dolor, náuseas y vómitos, apetito y soporte en quimioterapia',
    size: 'Formulación personalizada · Frasco gotero 20 ml',
    desc: 'Acompañamiento empático y profesional durante procesos oncológicos para aliviar molestias y mejorar la calidad de vida.',
    img: './assets/aistudio/Copia_de_Captura_de_pantalla_2026-06-03_a_la_s__10.58.33_357229db.png',
    imgAlt: 'Frasco gotero Espectro Tipo 5 Oncológico de 20ml',
    cropObjectPosition: 'object-[82%_40%]',
    whatsappMsg: 'Hola CANNANDIA, quisiera información sobre el Espectro Tipo 5 (Oncológico).',
  },
  {
    id: 'crema-dermo',
    category: 'cremas',
    name: 'Crema Dermo Cosmética',
    cardTitle: 'Dermo Cosmética',
    cardSubtitle: 'Piel hidratada · 50 ml',
    priceAmount: 'S/ 80',
    priceFull: 'S/ 80 · Frasco 50 ml',
    material: 'Extracto de cannabis y activos botánicos hidratantes',
    size: 'Frasco 50 ml · Todo tipo de piel',
    desc: 'Nutre, hidrata y protege la piel. Su fórmula natural ayuda a mantenerla suave, saludable y equilibrada.',
    img: './assets/aistudio/Crema_facial_dermocosmetica_dd179f89.png',
    imgAlt: 'Crema Dermo Cosmética CANNANDIA de 50ml',
    whatsappMsg: 'Hola CANNANDIA, me interesa pedir la Crema Dermo Cosmética de 50ml.',
  },
  {
    id: 'crema-antiaging',
    category: 'cremas',
    name: 'Crema Anti-Aging',
    cardTitle: 'Crema Anti-Aging',
    cardSubtitle: 'Firmeza facial · 50 ml',
    priceAmount: 'S/ 80',
    priceFull: 'S/ 80 · Frasco 50 ml',
    material: 'Extracto de cannabis y antioxidantes naturales',
    size: 'Frasco 50 ml · Rostro y cuello',
    desc: 'Ayuda a mejorar la elasticidad y firmeza de la piel, atenuando los signos de la edad para una apariencia luminosa y revitalizada.',
    img: './assets/aistudio/Crema_facial_CANNANDIA_con_aloe_y_lavanda_27b914ea.png',
    imgAlt: 'Crema Anti-Aging CANNANDIA de 50ml',
    whatsappMsg: 'Hola CANNANDIA, me interesa pedir la Crema Anti-Aging de 50ml.',
  },
  {
    id: 'crema-antiinflamatoria',
    category: 'cremas',
    name: 'Crema Antiinflamatoria',
    cardTitle: 'Alivio Muscular',
    cardSubtitle: 'Dolor muscular · 60 ml',
    priceAmount: 'S/ 70',
    priceFull: 'S/ 70 · Frasco 60 ml',
    material: 'Extracto de cannabis y activos calmantes naturales',
    size: 'Frasco 60 ml · Músculos y articulaciones',
    desc: 'Alivio natural para molestias musculares y articulares. Su acción antiinflamatoria ayuda a reducir el dolor y recuperar tu bienestar.',
    img: PAIN_CREAM_IMAGE_URL,
    imgAlt: 'Crema Antiinflamatoria y Analgésica CANNANDIA de 60ml',
    whatsappMsg: 'Hola CANNANDIA, me interesa pedir la Crema Antiinflamatoria de 60ml.',
  },
];

export const SPECTRUMS: Record<SpectrumKey, SpectrumDetail> = {
  tipo1: {
    key: 'tipo1',
    chipLabel: 'Tipo 1 · Neurológico',
    badge: 'Espectro Tipo 1',
    title: 'Espectro Tipo 1 · Neurológico',
    price: 'S/ 180',
    volume: '20 ml',
    subtitle: 'Apoyo para el sistema nervioso y la salud mental.',
    description:
      'Formulación personalizada 100% orgánica diseñada para acompañar el equilibrio entre cuerpo, mente y emociones. Actúa sobre el sistema endocannabinoide para favorecer la calma, el descanso reparador y la protección neurológica.',
    img: PRODUCTS[0].img,
    alt: 'Espectro Tipo 1 Neurológico CANNANDIA de 20ml',
    cta: 'Pedir Tipo 1 por WhatsApp',
    protocolSystems:
      'Depuración enfocada en sistema nervioso, hepático y digestivo para potenciar la calma y el descanso.',
    protocolDiet:
      'Plan alimentario antiinflamatorio libre de estimulantes, adaptado a tu evolución neurológica y sueño.',
    symptomDesc:
      'Apoyo integral para el sistema nervioso, ansiedad, estrés, insomnio, migrañas y salud mental.',
    indications: [
      { icon: 'psychology', text: 'Ansiedad y estrés cotidiano o crónico' },
      { icon: 'bedtime', text: 'Insomnio y trastornos del sueño' },
      { icon: 'neurology', text: 'Migrañas, cefaleas y neuropatías' },
      { icon: 'favorite', text: 'Acompañamiento en Parkinson, Alzheimer y demencias' },
    ],
  },
  tipo2: {
    key: 'tipo2',
    chipLabel: 'Tipo 2 · Antiinflamatorio',
    badge: 'Espectro Tipo 2',
    title: 'Espectro Tipo 2 · Antiinflamatorio',
    price: 'S/ 180',
    volume: '20 ml',
    subtitle: 'Ayuda a reducir la inflamación y el dolor crónico.',
    description:
      'Extracto orgánico de espectro específico orientado a modular la respuesta inflamatoria del organismo y aliviar dolores persistentes articulares, musculares y autoinmunes.',
    img: PRODUCTS[1].img,
    alt: 'Espectro Tipo 2 Antiinflamatorio y Analgésico CANNANDIA de 20ml',
    cta: 'Pedir Tipo 2 por WhatsApp',
    protocolSystems:
      'Limpieza interna enfocada en sistema hepático, digestivo y cutáneo para reducir la carga inflamatoria.',
    protocolDiet:
      'Dieta alcalina y antiinflamatoria personalizada para aliviar articulaciones, piel y respuesta autoinmune.',
    symptomDesc:
      'Indicado para reducir la inflamación, aliviar el dolor crónico y acompañar procesos articulares y autoinmunes como artritis y fibromialgia.',
    indications: [
      { icon: 'healing', text: 'Artritis, artritis reumatoide y fibromialgia' },
      { icon: 'shield', text: 'Lupus y enfermedades autoinmunes' },
      { icon: 'dermatology', text: 'Psoriasis, dermatitis atópica y asma inflamatoria' },
      { icon: 'bolt', text: 'Colitis, Crohn, dolor neuropático y postoperatorio' },
    ],
  },
  tipo3: {
    key: 'tipo3',
    chipLabel: 'Tipo 3 · Metabólico',
    badge: 'Espectro Tipo 3',
    title: 'Espectro Tipo 3 · Metabólico',
    price: 'S/ 180',
    volume: '20 ml',
    subtitle: 'Apoya el equilibrio metabólico y hormonal del organismo.',
    description:
      'Fórmula personalizada orientada a acompañar la regulación metabólica, la sensibilidad a la insulina y el bienestar hormonal en cada etapa de la vida.',
    img: PRODUCTS[2].img,
    alt: 'Espectro Tipo 3 Metabólico CANNANDIA de 20ml',
    cta: 'Pedir Tipo 3 por WhatsApp',
    protocolSystems:
      'Protocolo de limpieza para sistema glandular, hepático y digestivo que apoya el equilibrio hormonal.',
    protocolDiet:
      'Diseño nutricional personalizado de bajo índice glucémico para regular insulina, tiroides y metabolismo.',
    symptomDesc:
      'Apoya el equilibrio metabólico, glucosa, función tiroidea y bienestar hormonal (SOP, endometriosis, menopausia).',
    indications: [
      { icon: 'water_drop', text: 'Diabetes tipo 1 y 2 y resistencia a la insulina' },
      { icon: 'monitor_weight', text: 'Obesidad y síndrome metabólico' },
      { icon: 'balance', text: 'Hipotiroidismo y enfermedades tiroideas autoinmunes' },
      { icon: 'favorite', text: 'SOP, endometriosis, dismenorrea y menopausia' },
    ],
  },
  tipo4: {
    key: 'tipo4',
    chipLabel: 'Tipo 4 · Antidegenerativo',
    badge: 'Espectro Tipo 4',
    title: 'Espectro Tipo 4 · Antidegenerativo',
    price: 'S/ 180',
    volume: '20 ml',
    subtitle: 'Favorece la salud integral y el envejecimiento saludable.',
    description:
      'Formulación integral diseñada para proteger los sistemas cardiovascular, respiratorio, digestivo y musculoesquelético, promoviendo vitalidad diaria.',
    img: PRODUCTS[3].img,
    alt: 'Espectro Tipo 4 Antidegenerativo CANNANDIA de 20ml',
    cta: 'Pedir Tipo 4 por WhatsApp',
    protocolSystems:
      'Depuración integral de sistema digestivo, hepático, nervioso y glandular para frenar el desgaste celular.',
    protocolDiet:
      'Plan alimentario antioxidante y regenerativo diseñado a medida para fortalecer vitalidad y circulación.',
    symptomDesc:
      'Favorece la salud cardiovascular, respiratoria, digestiva y articular (lumbalgia, artrosis, colon irritable).',
    indications: [
      { icon: 'cardiology', text: 'Salud cardiovascular, presión y circulación' },
      { icon: 'pulmonology', text: 'Apoyo respiratorio en EPOC, asma y fibrosis' },
      { icon: 'gastroenterology', text: 'Colon irritable, reflujo y salud digestiva' },
      { icon: 'visibility', text: 'Lumbalgia, artrosis y salud neurovisual (glaucoma)' },
    ],
  },
  tipo5: {
    key: 'tipo5',
    chipLabel: 'Tipo 5 · Oncológico',
    badge: 'Espectro Tipo 5',
    title: 'Espectro Tipo 5 · Oncológico',
    price: 'S/ 180',
    volume: '20 ml',
    subtitle: 'Acompañamiento en procesos oncológicos y calidad de vida.',
    description:
      'Fórmula personalizada elaborada con empatía, ciencia y naturaleza para brindar soporte integral durante todas las etapas del tratamiento oncológico.',
    img: PRODUCTS[4].img,
    alt: 'Espectro Tipo 5 Oncológico CANNANDIA de 20ml',
    cta: 'Pedir Tipo 5 por WhatsApp',
    protocolSystems:
      'Limpieza suave y personalizada de sistema hepático, digestivo y glandular para cuidar el organismo.',
    protocolDiet:
      'Nutrición terapéutica personalizada de fácil asimilación para sostener defensas, apetito y bienestar.',
    symptomDesc:
      'Acompañamiento empático y profesional durante procesos oncológicos, quimioterapia, apetito y control del dolor.',
    indications: [
      { icon: 'volunteer_activism', text: 'Acompañamiento integral durante el tratamiento' },
      { icon: 'healing', text: 'Control del dolor crónico y malestar general' },
      { icon: 'restaurant', text: 'Reduce náuseas y vómitos y estimula el apetito' },
      { icon: 'favorite', text: 'Apoyo en quimioterapia y bienestar emocional' },
    ],
  },
};

export const SPECTRUM_ORDER: SpectrumKey[] = ['tipo1', 'tipo2', 'tipo3', 'tipo4', 'tipo5'];

export const SYMPTOM_RULES: SymptomRule[] = [
  {
    key: 'tipo5',
    productName: 'Espectro Tipo 5 · Oncológico',
    label: 'Espectro Tipo 5 · Oncológico (20 ml)',
    title: 'Espectro Tipo 5 · Oncológico',
    reason: 'acompañamiento integral en procesos oncológicos, apetito y quimioterapia.',
    desc: SPECTRUMS.tipo5.symptomDesc,
    img: SPECTRUMS.tipo5.img,
    keywords: [
      'cancer',
      'oncologico',
      'oncologia',
      'quimioterapia',
      'quimio',
      'nauseas',
      'vomitos',
      'apetito',
      'tumor',
      'metastasis',
      'leucemia',
      'linfoma',
    ],
  },
  {
    key: 'tipo4',
    productName: 'Espectro Tipo 4 · Antidegenerativo',
    label: 'Espectro Tipo 4 · Antidegenerativo (20 ml)',
    title: 'Espectro Tipo 4 · Antidegenerativo',
    reason: 'favorece la salud cardiovascular, respiratoria, digestiva y articular.',
    desc: SPECTRUMS.tipo4.symptomDesc,
    img: SPECTRUMS.tipo4.img,
    keywords: [
      'corazon',
      'presion',
      'circulacion',
      'cardiovascular',
      'epoc',
      'respiratoria',
      'colon',
      'reflujo',
      'digestiva',
      'artrosis',
      'lumbalgia',
      'cervicalgia',
      'glaucoma',
      'retinopatia',
      'envejecimiento',
      'antidegenerativo',
    ],
  },
  {
    key: 'tipo3',
    productName: 'Espectro Tipo 3 · Metabólico',
    label: 'Espectro Tipo 3 · Metabólico (20 ml)',
    title: 'Espectro Tipo 3 · Metabólico',
    reason: 'apoya el equilibrio metabólico, glucosa, tiroides y salud hormonal.',
    desc: SPECTRUMS.tipo3.symptomDesc,
    img: SPECTRUMS.tipo3.img,
    keywords: [
      'diabetes',
      'insulina',
      'glucosa',
      'obesidad',
      'metabolico',
      'tiroides',
      'hipotiroidismo',
      'ovario',
      'sop',
      'endometriosis',
      'menopausia',
      'osteoporosis',
      'hormonal',
    ],
  },
  {
    key: 'tipo1',
    productName: 'Espectro Tipo 1 · Neurológico',
    label: 'Espectro Tipo 1 · Neurológico (20 ml)',
    title: 'Espectro Tipo 1 · Neurológico',
    reason: 'ideal para el sistema nervioso, ansiedad, estrés, insomnio y migrañas.',
    desc: SPECTRUMS.tipo1.symptomDesc,
    img: SPECTRUMS.tipo1.img,
    keywords: [
      'ansiedad',
      'estres',
      'insomnio',
      'sueno',
      'dormir',
      'migrana',
      'cefalea',
      'cabeza',
      'neuropatia',
      'parkinson',
      'alzheimer',
      'demencia',
      'nervios',
      'depresion',
      'neurologico',
    ],
  },
  {
    key: 'tipo2',
    productName: 'Espectro Tipo 2 · Antiinflamatorio',
    label: 'Espectro Tipo 2 · Antiinflamatorio (20 ml)',
    title: 'Espectro Tipo 2 · Antiinflamatorio',
    reason: 'indicado para reducir inflamación, dolor crónico y procesos autoinmunes.',
    desc: SPECTRUMS.tipo2.symptomDesc,
    img: SPECTRUMS.tipo2.img,
    keywords: [
      'artritis',
      'reumatoide',
      'fibromialgia',
      'lupus',
      'psoriasis',
      'asma',
      'colitis',
      'crohn',
      'inflamacion',
      'dolor',
      'dolor cronico',
      'postoperatorio',
      'muscular',
      'articulaciones',
      'espalda',
      'rodilla',
      'antiinflamatorio',
      'analgesico',
    ],
  },
];

export const PAIN_KEYWORDS = [
  'dolor',
  'artritis',
  'fibromialgia',
  'lumbalgia',
  'cervicalgia',
  'artrosis',
  'muscular',
  'articulaciones',
  'inflamacion',
  'postoperatorio',
  'espalda',
  'rodilla',
  'calambre',
  'neuropatia',
];

export const QUICK_SYMPTOMS = [
  'Artritis y dolor',
  'Ansiedad e insomnio',
  'Diabetes y tiroides',
  'Lumbalgia',
  'Quimioterapia',
];

export const DOSAGE_STEPS = [
  {
    icon: 'water_drop',
    title: 'Inicio gradual · Días 1 a 3',
    dose: '2 gotas',
    description:
      'Coloca las gotas debajo de la lengua, mantén 60 segundos antes de pasar y observa cómo responde tu cuerpo.',
  },
  {
    icon: 'trending_up',
    title: 'Ajuste progresivo · Días 4 a 7',
    dose: '+1 gota',
    description:
      'Sube de forma paulatina cada 3 días según tus síntomas hasta alcanzar el punto de equilibrio y bienestar.',
  },
  {
    icon: 'healing',
    title: 'Uso tópico · Cremas 50–60 ml',
    dose: '2–3x / día',
    description:
      'Aplica una pequeña cantidad sobre la piel limpia con masaje suave hasta su absorción en zonas de dolor o cuidado.',
  },
];

export const FAQ_ITEMS = [
  {
    question: '¿En cuánto tiempo siento el efecto?',
    answer:
      'Por vía sublingual suele percibirse entre 15 y 30 minutos; el bienestar integral se consolida de forma progresiva entre los 7 y 14 días de uso constante.',
  },
  {
    question: '¿Puedo combinar aceite y crema?',
    answer:
      'Sí. Cuando existe dolor muscular o articular, combinar el Espectro oral con la Crema Antiinflamatoria y Analgésica potencia el alivio local.',
  },
  {
    question: '¿Cómo debo conservar mi frasco?',
    answer:
      'Guárdalo bien cerrado en un lugar fresco, seco y protegido de la luz solar directa para preservar todos sus activos orgánicos.',
  },
];

export function normalizeText(str: string): string {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function matchSymptoms(rawQuery: string, partialMatch = false): {
  matchedRule: SymptomRule | null;
  hasPain: boolean;
} {
  const query = normalizeText(rawQuery.trim());
  if (query.length < 2) {
    return { matchedRule: null, hasPain: false };
  }

  let matchedRule: SymptomRule | null = null;
  for (const rule of SYMPTOM_RULES) {
    const found = rule.keywords.some((kw) =>
      partialMatch ? query.includes(kw) || kw.includes(query) : query.includes(kw)
    );
    if (found) {
      matchedRule = rule;
      break;
    }
  }

  const hasPain = PAIN_KEYWORDS.some((kw) => query.includes(kw));
  return { matchedRule, hasPain };
}
