export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  alt: string;
  objectPosition?: string;
  note?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  timeLabel: string;
  title: string;
  description: string;
  icon: 'sun' | 'waves' | 'utensils' | 'sparkles' | 'flame' | 'coffee';
}

export interface DynamicItem {
  id: string;
  title: string;
  tag: string;
  isAdult?: boolean;
  summary: string;
  details: string[];
  highlight?: string;
  icon: 'heart' | 'mail' | 'dice' | 'lock' | 'gift';
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint: string;
}

export interface AmenityItem {
  id: string;
  label: string;
  category: 'lazer' | 'estrutura' | 'conforto';
}

export const EVENT_META = {
  eyebrow: 'Você está convidada',
  title: 'Despedida de Solteira',
  subtitle: 'Bianca — Futura Sra. Birais',
  signature: 'Futura Sra. Birais',
  dateRangeShort: '23 e 24 de janeiro de 2027',
  dateHeroLabel: 'Sábado, 23 de janeiro de 2027 · a partir das 10h00',
  overnightLabel: 'Pernoite opcional até a manhã de 24/01',
  venueName: 'Chácara Caracol',
  streetAddress: 'Avenida Alto da Serra, 491',
  cityStateZip: 'Ribeirão Pires - SP · CEP 09445-110',
  fullAddress: 'Avenida Alto da Serra, 491, Ribeirão Pires - SP, CEP 09445-110',
  dressCode: 'Roupas confortáveis + traje de banho (piscina)',
  lingerieSize: 'P/M',
  musicEras: ['Anos 70', 'Anos 80', 'Anos 90', 'Anos 2000'],
  instagramUrl: 'https://www.instagram.com/oficial_chacaracaracol/',
  airbnbUrl:
    'https://www.airbnb.com.br/rooms/835467272466320549?source_impression_id=p3_1797546819_P3UwS_LIDtGc0uNe',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Avenida+Alto+da+Serra,+491,+Ribeirao+Pires+-+SP,+09445-110',
  wazeUrl:
    'https://waze.com/ul?q=Avenida%20Alto%20da%20Serra%2C%20491%2C%20Ribeir%C3%A3o%20Pires%20-%20SP%2C%2009445-110&navigate=yes',
  heroImage: {
    src: './assets/7a727e37-6c45-48da-98f4-a2fd6cb03404.jpg',
    alt: 'Bianca vestida de noiva em moldura em arco com flores rosadas e folhagens de eucalipto',
  },
  storyImages: {
    ruins: {
      src: './assets/phoebe-monica-flowers.jpg',
      alt: 'Friends',
      caption: 'Ensaio oficial do buquê: toda noiva merece amigas que entram na loucura junto',
    },
    highland: {
      src: './assets/officer.jpg',
      alt: 'Friends',
      caption: 'Officer GoodBody aprovou essa despedida',
    },
    party: {
      src: './assets/phoebe-monica-rachel.jpg',
      alt: 'Friends',
      caption: 'Treino oficial: relaxando antes do grande Sim!',
    },
    celebration: {
      src: './assets/reachel-wedding-dress.jpg',
      alt: 'Friends',
      caption: 'Proibido fugir no estilo Rachel!',
    },
    celebration1: {
      src: './assets/monica-phoebe-dress.jpg',
      alt: 'Friends',
      caption: 'Quando as amigas topam qualquer caos de vestido de noiva',
    },
    celebration2: {
      src: './assets/monica-cleaning-dress.jpg',
      alt: 'Friends',
      caption: 'Quando a ansiedade pro casamento bate até na hora da louça',
    },
    celebration3: {
      src: './assets/monica-dress.jpg',
      alt: 'Friends',
      caption: 'Aprovação final da melhor amiga antes do grande Sim',
    },
  },
} as const;

export const VENUE_SPECS = [
  { value: '3.200 m²', label: 'Área total verde' },
  { value: '2 piscinas', label: 'Adulto e infantil com cascata' },
  { value: '72 m²', label: 'Salão e cozinha (até 30 pessoas)' },
  { value: '14 vagas', label: 'Estacionamento interno' },
] as const;

export const VENUE_AMENITIES: AmenityItem[] = [
  { id: 'pool', label: '2 piscinas com cascata (adulto e infantil)', category: 'lazer' },
  { id: 'games', label: 'Salão de jogos: sinuca (snooker), pebolim e ping pong', category: 'lazer' },
  { id: 'field', label: 'Campo gramado e área verde arborizada', category: 'lazer' },
  { id: 'lakes', label: '2 lagos (pesca esportiva e aves)', category: 'lazer' },
  { id: 'firepit', label: 'Espaço dedicado para fogueira', category: 'lazer' },
  { id: 'hammocks', label: 'Redes para descanso e sala com TV', category: 'conforto' },
  { id: 'hall', label: 'Salão de 72 m² com churrasqueira e TV 40"', category: 'estrutura' },
  {
    id: 'kitchen',
    label: 'Cozinha equipada: 2 geladeiras, freezer, 2 fogões, micro-ondas e forno elétrico',
    category: 'estrutura',
  },
  { id: 'ext-bbq', label: 'Churrasqueira externa', category: 'estrutura' },
  { id: 'bedrooms', label: '3 quartos disponíveis para o pernoite', category: 'conforto' },
  { id: 'sound', label: 'Caixas de som já instaladas (salão de festas e jogos)', category: 'estrutura' },
  { id: 'access', label: 'Fácil acesso, próxima à rodovia e comércio local', category: 'conforto' },
];

/**
 * Fotos reais da Chácara Caracol (9 fotos únicas).
 * Nota: image_c421fb.jpg foi omitida por ser duplicata idêntica de image_c42182.jpg.
 * Basta adicionar novas fotos em public/assets/ e incluir um item nesta lista.
 */
export const CHACARA_GALLERY: GalleryItem[] = [
  {
    id: 'pool',
    src: './assets/image_c41e3f.jpg',
    title: 'Piscinas com cascata',
    caption: 'Área principal cercada pela mata, com piscina adulto, cascata de pedra e área infantil.',
    alt: 'Piscina azul da Chácara Caracol com cascatas de pedra e vegetação ao redor',
    objectPosition: 'center 55%',
  },
  {
    id: 'entrance',
    src: './assets/image_c4212a.jpg',
    title: 'Entrada arborizada e campo',
    caption: 'Alameda de palmeiras com acesso ao estacionamento interno (14 veículos) e campo gramado.',
    alt: 'Alameda arborizada com trilho de concreto levando ao portão de madeira e campo gramado ao lado',
    objectPosition: 'center center',
  },
  {
    id: 'overview',
    src: './assets/image_c42182.jpg',
    title: 'Vista panorâmica do terreno',
    caption: 'São 3.200 m² de área verde em condomínio de chácaras, com caminhos pavimentados e vista para o lago.',
    alt: 'Vista elevada do amplo terreno arborizado da Chácara Caracol com caminhos e lago ao fundo',
    objectPosition: 'center center',
  },
  {
    id: 'walkway',
    src: './assets/image_c42149.jpg',
    title: 'Passeios sombreados',
    caption: 'Caminhos cimentados entre árvores e jardins para circular com conforto durante todo o dia.',
    alt: 'Passeio cimentado sinuoso entre árvores e canteiros verdes da chácara',
    objectPosition: 'center center',
  },
  {
    id: 'lake',
    src: './assets/image_c421c6.jpg',
    title: 'Lago da propriedade',
    caption: 'Um dos dois lagos da chácara, perfeito para relaxar e tirar fotos no fim da tarde.',
    alt: 'Lago cercado por grade branca, bancos e gramado verde na Chácara Caracol',
    objectPosition: 'center 45%',
    note: 'Dica: se quiser nivelar esta foto depois, basta substituir o arquivo image_c421c6.jpg em public/assets/.',
  },
  {
    id: 'birds',
    src: './assets/image_c42166.jpg',
    title: 'Aves da chácara',
    caption: 'Espaço das aves com patos, gansos e galinhas — um charme rural no meio da serra.',
    alt: 'Pátio rural com patos brancos, gansos, marrecos e galinhas da chácara',
    objectPosition: 'center center',
  },
  {
    id: 'firepit',
    src: './assets/image_c421a5.jpg',
    title: 'Área da fogueira',
    caption: 'Espaço ao ar livre perfeito para estender a conversa quando a noite cair.',
    alt: 'Fogueira acesa à noite em mureta circular de pedra na Chácara Caracol',
    objectPosition: 'center 45%',
  },
  {
    id: 'garden-dusk',
    src: './assets/image_c4223d.jpg',
    title: 'Jardim ao entardecer',
    caption: 'Iluminação cênica no jardim e nos acessos que conectam as áreas externas à casa.',
    alt: 'Jardim iluminado ao anoitecer com cactos, palmeiras e escultura de garça',
    objectPosition: 'center center',
  },
  {
    id: 'garden-night',
    src: './assets/image_c424ec.jpg',
    title: 'Área externa iluminada',
    caption: 'Clima acolhedor à noite próximo às fontes decorativas e à casa principal.',
    alt: 'Palmeiras iluminadas em verde ao lado de quiosque, fontes e fachada da casa à noite',
    objectPosition: 'center center',
  },
];

export const WEEKEND_TIMELINE: TimelineItem[] = [
  {
    id: 'arrival',
    period: 'Sábado · Manhã (23/01)',
    timeLabel: '10h00',
    title: 'Chegada e boas-vindas',
    description:
      'Recepção na Chácara Caracol, acomodação das malas nos quartos para quem for dormir e primeiros drinks.',
    icon: 'sun',
  },
  {
    id: 'pool',
    period: 'Sábado · Final da manhã',
    timeLabel: 'Manhã / Início da tarde',
    title: 'Piscina, sol e trilha sonora retrô',
    description:
      'Mergulho nas piscinas com cascata e clima leve ao som dos hits dos anos 70, 80, 90 e 2000.',
    icon: 'waves',
  },
  {
    id: 'food',
    period: 'Sábado · Almoço e petiscos',
    timeLabel: 'Tarde livre',
    title: 'Comes & bebes liberados',
    description:
      'Teremos comes e bebes inclusos no salão de 72 m². Se quiser, fique à vontade para trazer seu prato ou bebida favorita.',
    icon: 'utensils',
  },
  {
    id: 'dynamics',
    period: 'Sábado · Tarde',
    timeLabel: 'Momento principal',
    title: 'Chá de Lingerie, jogos e dinâmicas',
    description:
      'Roda especial da lingerie, Caixa do Tempo, disputas de sinuca, pebolim, truco e Uno — além das surpresas e da dinâmica +18.',
    icon: 'sparkles',
  },
  {
    id: 'night',
    period: 'Sábado · Noite',
    timeLabel: 'Sem hora para acabar',
    title: 'Fogueira, pijama e pernoite',
    description:
      'Para quem ficar para dormir, clima aconchegante de pijama, conversa boa e som em volume moderado em respeito à vizinhança.',
    icon: 'flame',
  },
  {
    id: 'morning-after',
    period: 'Domingo · Manhã (24/01)',
    timeLabel: 'Manhã seguinte',
    title: 'Café leve e despedida',
    description:
      'Manhã tranquila para arrumar as coisas com calma e encerrar o encontro com a Futura Sra. Birais.',
    icon: 'coffee',
  },
];

export const DYNAMICS_LIST: DynamicItem[] = [
  {
    id: 'lingerie',
    title: 'Chá de Lingerie',
    tag: 'Opcional · Tam. P/M',
    summary: 'Uma roda divertida para presentear a Bianca com muito bom humor.',
    details: [
      'A participação é totalmente opcional — leve apenas se quiser participar.',
      'Tamanho da Bianca: P/M.',
      'Faremos a roda de abertura dos presentes juntas durante a tarde.',
    ],
    highlight: 'Tamanho oficial da noiva: P/M',
    icon: 'heart',
  },
  {
    id: 'time-capsule',
    title: 'Caixa do Tempo',
    tag: 'Emocionante',
    summary: 'Recados e conselhos escritos pelas convidadas para datas marcantes do casamento.',
    details: [
      'Cada convidada escreve uma mensagem especial durante a despedida.',
      'Os envelopes são lacrados para a Bianca abrir em momentos futuros: 1 ano de casados, primeira briga boba e outras datas definidas na hora.',
      'Se quiser, já pense em uma memória boa ou conselho sincero para o casal.',
    ],
    icon: 'mail',
  },
  {
    id: 'games',
    title: 'Jogos de Salão & Mesa',
    tag: 'Competição leve',
    summary: 'Torneios improvisados na estrutura da chácara e jogos de cartas.',
    details: [
      'Na própria chácara: sinuca (snooker), pebolim e ping pong.',
      'Jogos de mesa liberados: truco e Uno.',
      'Vale montar duplas e garantir a trilha sonora dos anos 70 a 2000.',
    ],
    icon: 'dice',
  },
  {
    id: 'adult',
    title: 'Dinâmica 18+',
    tag: 'Adultas · +18',
    isAdult: true,
    summary: 'Bloco exclusivo para maiores de idade com brincadeiras picantes e muitas risadas.',
    details: [
      'Evento exclusivo para adultas — pedimos gentilmente para não levar crianças.',
      'Apesar de a chácara contar com estrutura de playground e piscina infantil, a programação da despedida foi planejada apenas para maiores de 18 anos.',
    ],
    highlight: 'Aviso importante: não levar crianças.',
    icon: 'lock',
  },
  {
    id: 'surprise',
    title: 'Dinâmicas Surpresa',
    tag: 'Segredo até lá',
    summary: 'Nem tudo pode ser revelado antes da hora…',
    details: [
      'Preparamos desafios rápidos e rodadas surpresa para animar a tarde.',
      'Só venha com energia boa, roupa confortável e disposição para entrar na brincadeira.',
    ],
    icon: 'gift',
  },
];

export const PACKING_CHECKLIST: ChecklistItem[] = [
  { id: 'sunglasses', label: 'Óculos de sol', hint: 'Para aproveitar o deck da piscina' },
  { id: 'swimwear', label: 'Biquíni ou traje de banho', hint: 'Temos 2 piscinas com cascata' },
  { id: 'pajamas', label: 'Pijama', hint: 'Essencial para quem for passar a noite' },
  { id: 'comfy-clothes', label: 'Roupa confortável', hint: 'Dress code oficial do dia inteiro' },
  { id: 'towel', label: 'Toalha', hint: 'Para piscina e banho' },
  { id: 'bedding', label: 'Roupa de cama e travesseiro', hint: 'Para o pernoite de 23 para 24/01' },
  { id: 'sunscreen', label: 'Protetor solar', hint: 'Área externa e campo gramado' },
  { id: 'flipflops', label: 'Chinelo', hint: 'Conforto total pela chácara' },
];
