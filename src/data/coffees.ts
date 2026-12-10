export type SensoryCategory =
  | 'Todos'
  | 'Frutado & Floral'
  | 'Chocolate & Caramelo'
  | 'Doce & Equilibrado';

export type BrewMethodId = 'v60' | 'french_press' | 'aeropress' | 'moka';

export type RoastTone = 'clara' | 'media-clara' | 'media' | 'media-escura';

export interface CoffeeLot {
  id: string;
  lotCode: string;
  region: string;
  cultivar: string;
  title: string;
  image: string;
  imageAlt: string;
  sensoryNotes: [string, string, string];
  categories: Exclude<SensoryCategory, 'Todos'>[];
  altitude: string;
  altitudeMeters: number;
  process: string;
  scaScore: number;
  roastLevel: string;
  roastTone: RoastTone;
  roastColorHex: string;
  harvest: string;
  producer: string;
  farm: string;
  price250g: number;
  attributes: {
    body: number; // 1 a 5
    acidity: number; // 1 a 5
    sweetness: number; // 1 a 5
  };
  editorialDescription: string;
  roastProfileNotes: string;
  recommendedMethod: BrewMethodId;
  recommendedVolumeMl: number;
  pairingSuggestion: string;
}

export const SENSORY_FILTERS: SensoryCategory[] = [
  'Todos',
  'Frutado & Floral',
  'Chocolate & Caramelo',
  'Doce & Equilibrado',
];

export const ROAST_SCALE: { tone: RoastTone; label: string; color: string }[] = [
  { tone: 'clara', label: 'Clara', color: '#9C6B43' },
  { tone: 'media-clara', label: 'Média-Clara', color: '#7D4E2D' },
  { tone: 'media', label: 'Média', color: '#5A341C' },
  { tone: 'media-escura', label: 'Média-Escura', color: '#3B2012' },
];

export const COFFEE_LOTS: CoffeeLot[] = [
  {
    id: 'serra-do-salitre',
    lotCode: 'Lote 014',
    region: 'Serra do Salitre',
    cultivar: 'Catuaí Vermelho',
    title: 'Serra do Salitre — Catuaí Vermelho',
    image: '/src/assets/images/lot_catuai_vermelho_1796872264952.jpg',
    imageAlt:
      'Extração de café especial em jarra de vidro com grãos torrados, favo de mel silvestre e casca de tangerina fresca',
    sensoryNotes: ['Mel silvestre', 'Tangerina', 'Caramelo'],
    categories: ['Frutado & Floral', 'Doce & Equilibrado'],
    altitude: '1.220m',
    altitudeMeters: 1220,
    process: 'Cereja Descascado',
    scaScore: 88,
    roastLevel: 'Torra Média-Clara',
    roastTone: 'media-clara',
    roastColorHex: '#7D4E2D',
    harvest: 'Safra 2026',
    producer: 'Família Rezende',
    farm: 'Fazenda Alto da Serra',
    price250g: 58,
    attributes: {
      body: 3,
      acidity: 4,
      sweetness: 5,
    },
    editorialDescription:
      'Cultivado nas encostas ventiladas da Serra do Salitre, este microlote de Catuaí Vermelho passa por despolpamento suave com mucilagem preservada, resultando em uma xícara luminosa, cítrica e naturalmente doce.',
    roastProfileNotes:
      'Desenvolvimento curto após o primeiro crack para preservar os ésteres cítricos da tangerina e o brilho sedoso de mel silvestre.',
    recommendedMethod: 'v60',
    recommendedVolumeMl: 300,
    pairingSuggestion: 'Queijo Minas artesanal curado ou bolo de fubá cremoso.',
  },
  {
    id: 'chapadao-de-ferro',
    lotCode: 'Lote 021',
    region: 'Chapadão de Ferro',
    cultivar: 'Bourbon Amarelo',
    title: 'Chapadão de Ferro — Bourbon Amarelo',
    image: '/src/assets/images/lot_bourbon_amarelo_1796872266326.jpg',
    imageAlt:
      'Xícara escura de café com crema dourada cercada por grãos torrados de Bourbon Amarelo, chocolate meio amargo e avelãs',
    sensoryNotes: ['Chocolate meio amargo', 'Avelã', 'Rapadura'],
    categories: ['Chocolate & Caramelo'],
    altitude: '1.180m',
    altitudeMeters: 1180,
    process: 'Natural',
    scaScore: 87.5,
    roastLevel: 'Torra Média',
    roastTone: 'media',
    roastColorHex: '#5A341C',
    harvest: 'Safra 2026',
    producer: 'Helena & Mateus Prado',
    farm: 'Sítio Pedra Alta',
    price250g: 54,
    attributes: {
      body: 5,
      acidity: 2,
      sweetness: 4,
    },
    editorialDescription:
      'Sobre solo vulcânico rico em minerais do Chapadão de Ferro, o Bourbon Amarelo seca lentamente em terreiro suspenso por 24 dias. Entrega textura aveludada, baixa adstringência e retrogosto prolongado de cacau.',
    roastProfileNotes:
      'Curva de torra média equilibrada, enfatizando a caramelização profunda dos açúcares e a estrutura cremosa em métodos de imersão.',
    recommendedMethod: 'french_press',
    recommendedVolumeMl: 300,
    pairingSuggestion: 'Torta de chocolate 70%, castanhas torradas ou pão de queijo.',
  },
  {
    id: 'alto-paranaiba',
    lotCode: 'Lote 008',
    region: 'Alto Paranaíba',
    cultivar: 'Gesha Reserva',
    title: 'Alto Paranaíba — Gesha Reserva',
    image: '/src/assets/images/lot_gesha_reserva_1796872265730.jpg',
    imageAlt:
      'Jarra de vidro com café filtrado dourado de Gesha Reserva, grãos de torra clara, flores de jasmim e fatia de pêssego branco',
    sensoryNotes: ['Jasmim', 'Pêssego branco', 'Chá preto'],
    categories: ['Frutado & Floral'],
    altitude: '1.300m',
    altitudeMeters: 1300,
    process: 'Fermentação Controlada',
    scaScore: 90,
    roastLevel: 'Torra Clara',
    roastTone: 'clara',
    roastColorHex: '#9C6B43',
    harvest: 'Micro-safra 2026',
    producer: 'Sérgio Alvarenga',
    farm: 'Estância Neblina',
    price250g: 86,
    attributes: {
      body: 3,
      acidity: 5,
      sweetness: 4,
    },
    editorialDescription:
      'Nossa reserva de maior altitude. Colhido exclusivamente à mão acima de 1.300 metros sob neblina matinal, este Gesha passa por fermentação anaeróbica monitorada por 48 horas para revelar camadas florais delicadas e finalização límpida.',
    roastProfileNotes:
      'Torra clara de precisão com transferência térmica gentil, mantendo intacta a complexidade aromática de flor de jasmim e frutas de caroço.',
    recommendedMethod: 'v60',
    recommendedVolumeMl: 250,
    pairingSuggestion: 'Apreciado puro, sem acompanhamentos, ou com pêssegos frescos.',
  },
  {
    id: 'vale-das-aguas',
    lotCode: 'Lote 019',
    region: 'Vale das Águas',
    cultivar: 'Mundo Novo',
    title: 'Vale das Águas — Mundo Novo',
    image: '/src/assets/images/lot_mundo_novo_1796872266908.jpg',
    imageAlt:
      'Xícara de cerâmica escura com café encorpado de crema acobreada, grãos Mundo Novo, açúcar mascavo, nozes e fava de baunilha',
    sensoryNotes: ['Açúcar mascavo', 'Nozes', 'Baunilha'],
    categories: ['Doce & Equilibrado', 'Chocolate & Caramelo'],
    altitude: '1.150m',
    altitudeMeters: 1150,
    process: 'Natural',
    scaScore: 86.5,
    roastLevel: 'Torra Média-Escura',
    roastTone: 'media-escura',
    roastColorHex: '#3B2012',
    harvest: 'Safra 2026',
    producer: 'Cooperativa Nascente',
    farm: 'Fazenda Vale das Águas',
    price250g: 49,
    attributes: {
      body: 4,
      acidity: 3,
      sweetness: 5,
    },
    editorialDescription:
      'Um clássico do Cerrado Mineiro reinterpretado com colheita seletiva e secagem uniforme. O Mundo Novo traz conforto imediato à xícara, combinando doçura de açúcar mascavo, notas amanteigadas de nozes e toque sutil de baunilha.',
    roastProfileNotes:
      'Torra média-escura controlada para versatilidade diária, brilhando tanto no coado encorpado quanto na cafeteira italiana e no espresso.',
    recommendedMethod: 'moka',
    recommendedVolumeMl: 200,
    pairingSuggestion: 'Broa de milho, doce de leite ou croissants amanteigados.',
  },
];
