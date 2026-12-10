import { BrewMethodId } from './coffees';

export interface BrewStep {
  id: string;
  title: string;
  timeMark: string;
  targetSeconds: number;
  getInstruction: (coffeeGrams: number, waterMl: number) => string;
}

export interface BrewingMethod {
  id: BrewMethodId;
  name: string;
  shortName: string;
  subtitle: string;
  ratio: number; // 1 : ratio (e.g. 15 means 1g coffee per 15ml water)
  waterTempC: number;
  grindLabel: string;
  grindLevel: 1 | 2 | 3 | 4 | 5; // 1 = Fina, 5 = Grossa
  grindComparison: string;
  totalTimeSeconds: number;
  totalTimeFormatted: string;
  sensoryResult: string;
  steps: BrewStep[];
}

export const VOLUME_PRESETS = [150, 300, 500] as const;

export const GRIND_SCALE_LABELS = [
  { level: 1, label: 'Fina' },
  { level: 2, label: 'Média-Fina' },
  { level: 3, label: 'Média' },
  { level: 4, label: 'Média-Grossa' },
  { level: 5, label: 'Grossa' },
] as const;

export const BREWING_METHODS: Record<BrewMethodId, BrewingMethod> = {
  v60: {
    id: 'v60',
    name: 'Hario V60',
    shortName: 'Hario V60',
    subtitle: 'Filtragem cônica de alta clareza aromática e acidez brilhante.',
    ratio: 15,
    waterTempC: 93,
    grindLabel: 'Média-Fina',
    grindLevel: 2,
    grindComparison: 'Textura semelhante a sal refinado grosso',
    totalTimeSeconds: 165,
    totalTimeFormatted: '02:45',
    sensoryResult: 'Xícara limpa, notas florais e cítricas em evidência.',
    steps: [
      {
        id: 'v60-1',
        title: 'Escaldar filtro e pré-aquecer',
        timeMark: '00:00',
        targetSeconds: 0,
        getInstruction: () =>
          'Enxágue o filtro de papel com água quente para eliminar o sabor residual de celulose e aqueça a jarra. Descarte essa água.',
      },
      {
        id: 'v60-2',
        title: 'Pré-infusão (Bloom)',
        timeMark: '00:00 – 00:40',
        targetSeconds: 40,
        getInstruction: (coffeeGrams) => {
          const bloomWater = Math.round(coffeeGrams * 2.5);
          return `Adicione ${coffeeGrams}g de café moído. Despeje ${bloomWater}ml de água em movimentos espirais do centro para as bordas e aguarde 40s para liberar o CO₂.`;
        },
      },
      {
        id: 'v60-3',
        title: 'Primeiro ataque contínuo',
        timeMark: '00:40 – 01:30',
        targetSeconds: 90,
        getInstruction: (_coffeeGrams, waterMl) => {
          const firstPourTarget = Math.round(waterMl * 0.65);
          return `Despeje lentamente em fluxo constante e circular até atingir ${firstPourTarget}ml na balança, mantendo o nível de água estável sem lavar as paredes do filtro.`;
        },
      },
      {
        id: 'v60-4',
        title: 'Despejo final e drenagem',
        timeMark: '01:30 – 02:45',
        targetSeconds: 165,
        getInstruction: (_coffeeGrams, waterMl) =>
          `Complete o volume total até ${waterMl}ml com um fio suave no centro. Faça um leve giro na jarra (swirl) para nivelar a cama de café e aguarde a filtragem completa.`,
      },
    ],
  },
  french_press: {
    id: 'french_press',
    name: 'Prensa Francesa',
    shortName: 'Prensa Francesa',
    subtitle: 'Imersão integral sem filtro de papel, preservando óleos naturais.',
    ratio: 12,
    waterTempC: 94,
    grindLabel: 'Grossa',
    grindLevel: 5,
    grindComparison: 'Grânulos visíveis, similar a sal marinho grosso',
    totalTimeSeconds: 240,
    totalTimeFormatted: '04:00',
    sensoryResult: 'Corpo denso, textura licorosa e doçura envolvente.',
    steps: [
      {
        id: 'fp-1',
        title: 'Aquecer o recipiente e dosar',
        timeMark: '00:00',
        targetSeconds: 0,
        getInstruction: (coffeeGrams) =>
          `Pré-aqueça a prensa com água morna, descarte e adicione ${coffeeGrams}g de café em moagem grossa uniforme.`,
      },
      {
        id: 'fp-2',
        title: 'Infusão total',
        timeMark: '00:00 – 01:00',
        targetSeconds: 60,
        getInstruction: (_coffeeGrams, waterMl) =>
          `Despeje todos os ${waterMl}ml de água a 94°C de forma firme para saturar todo o pó. Deixe a tampa apenas apoiada sem pressionar o êmbolo.`,
      },
      {
        id: 'fp-3',
        title: 'Quebra da crosta e limpeza',
        timeMark: '04:00',
        targetSeconds: 240,
        getInstruction: () =>
          'Aos 4 minutos, mexa suavemente a superfície com duas colheres para que o pó decante e retire a espuma clara que permanecer no topo.',
      },
      {
        id: 'fp-4',
        title: 'Prensagem suave e serviço',
        timeMark: '04:00 – 04:30',
        targetSeconds: 270,
        getInstruction: () =>
          'Aguarde 30 segundos para assentamento e abaixe o êmbolo com pressão leve apenas até a superfície do líquido. Sirva imediatamente para não superextrair.',
      },
    ],
  },
  aeropress: {
    id: 'aeropress',
    name: 'Aeropress',
    shortName: 'Aeropress',
    subtitle: 'Extração versátil sob pressão suave, equilibrando doçura e corpo.',
    ratio: 14,
    waterTempC: 91,
    grindLabel: 'Média-Fina',
    grindLevel: 2,
    grindComparison: 'Entre areia fina e açúcar cristal',
    totalTimeSeconds: 120,
    totalTimeFormatted: '02:00',
    sensoryResult: 'Equilíbrio preciso, doçura acentuada e final limpo.',
    steps: [
      {
        id: 'ap-1',
        title: 'Preparar câmara e filtro',
        timeMark: '00:00',
        targetSeconds: 0,
        getInstruction: (coffeeGrams) =>
          `Posicione o filtro na tampa, escalde-o com água quente e encaixe na câmara tradicional sobre a caneca. Adicione ${coffeeGrams}g de café.`,
      },
      {
        id: 'ap-2',
        title: 'Saturação e agitação',
        timeMark: '00:00 – 00:30',
        targetSeconds: 30,
        getInstruction: (coffeeGrams, waterMl) => {
          const bloom = Math.round(coffeeGrams * 2);
          return `Adicione ${bloom}ml de água para umedecer o pó, mexa suavemente 3 vezes com a espátula e complete até ${waterMl}ml.`;
        },
      },
      {
        id: 'ap-3',
        title: 'Vedação e infusão',
        timeMark: '00:30 – 01:30',
        targetSeconds: 90,
        getInstruction: () =>
          'Encaixe o êmbolo no topo em cerca de 1 cm para criar vácuo e evitar gotejamento prematuro. Aguarde a infusão até 01:30.',
      },
      {
        id: 'ap-4',
        title: 'Prensagem constante',
        timeMark: '01:30 – 02:00',
        targetSeconds: 120,
        getInstruction: () =>
          'Pressione o êmbolo de forma contínua e moderada durante 30 segundos até ouvir o som suave de ar escapando. Não force além do necessário.',
      },
    ],
  },
  moka: {
    id: 'moka',
    name: 'Cafeteira Italiana (Moka)',
    shortName: 'Moka Italiana',
    subtitle: 'Extração intensa por pressão de vapor, ideal para notas achocolatadas.',
    ratio: 10,
    waterTempC: 88,
    grindLabel: 'Fina-Média',
    grindLevel: 1,
    grindComparison: 'Um ponto mais grossa que espresso tradicional',
    totalTimeSeconds: 180,
    totalTimeFormatted: '03:00',
    sensoryResult: 'Bebida concentrada, intensa, com crema dourada leve.',
    steps: [
      {
        id: 'mk-1',
        title: 'Água pré-aquecida na caldeira',
        timeMark: '00:00',
        targetSeconds: 0,
        getInstruction: (_coffeeGrams, waterMl) =>
          `Preencha a base da Moka com ${waterMl}ml de água já aquecida a 88°C (sempre abaixo da válvula de segurança) para evitar cozimento do pó.`,
      },
      {
        id: 'mk-2',
        title: 'Dosagem nivelada sem compactar',
        timeMark: '00:20',
        targetSeconds: 20,
        getInstruction: (coffeeGrams) =>
          `Preencha o funil com ${coffeeGrams}g de café e nivele suavemente com o dedo. Nunca aperte ou compacte o pó como no espresso.`,
      },
      {
        id: 'mk-3',
        title: 'Extração em fogo mínimo',
        timeMark: '00:20 – 02:30',
        targetSeconds: 150,
        getInstruction: () =>
          'Rosqueie a parte superior usando um pano, leve ao fogo mais baixo possível com a tampa aberta e acompanhe a subida lenta do café.',
      },
      {
        id: 'mk-4',
        title: 'Interrupção térmica',
        timeMark: '02:30 – 03:00',
        targetSeconds: 180,
        getInstruction: () =>
          'Assim que o fluxo clarear e começar a borbulhar, retire do fogo imediatamente e resfrie a base sob água corrente fria para interromper a extração.',
      },
    ],
  },
};

export function calculateRecipe(methodId: BrewMethodId, waterMl: number) {
  const method = BREWING_METHODS[methodId];
  const coffeeGrams = Math.max(8, Math.round((waterMl / method.ratio) * 10) / 10);
  const roundedCoffeeGrams = Math.round(coffeeGrams);
  return {
    method,
    waterMl,
    coffeeGrams: roundedCoffeeGrams,
    ratioText: `1:${method.ratio}`,
  };
}
