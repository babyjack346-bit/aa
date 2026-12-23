export const BUSINESS_INFO = {
  name: 'Bilu Bilu Creche, Hotel e Pet Shop',
  shortName: 'Bilu Bilu',
  slogan: 'Mais que uma Petshop!',
  instagramHandle: '@bilubilugoiania',
  instagramUrl: 'https://www.instagram.com/bilubilugoiania/',
  whatsappDisplay: '+55 62 99250-9971',
  whatsappDigits: '5562992509971',
  address: 'Rua C-155, Qd. 346, Lt. 06, nº 615, Jardim América, Goiânia/GO',
  hoursWeekday: 'Segunda a sexta, 7h às 19h',
  hoursWeekend: 'Sábado e domingo, 8h às 12h',
  heroHeadline: 'Tudo o que seu melhor amigo merece e mais!',
  aboutHeadline: 'Diversão, cuidado e muito amor!',
  aboutText:
    'Lugar para o pet brincar, se exercitar e ser ainda mais feliz, em espaço seguro, divertido e cheio de carinho.',
} as const;

export const HERO_VIDEO_PATH =
  '/assets/aistudio/Colocar_imagem_no_site_0f2dbba6_18af41d7.mp4';

export const ABOUT_IMAGE_PATH =
  '/src/assets/images/about_golden_ballpit_1798042416724.jpg';

export const CTA_CORGI_IMAGE_PATH =
  '/src/assets/images/cta_happy_corgi_1798042419495.jpg';

export type ServiceId =
  | 'Playgrounds'
  | 'Piscina de Bolinhas'
  | 'Natação Pet'
  | 'Pet Shop Completo'
  | 'Creche'
  | 'Hotel / Hospedagem';

export interface ServiceItem {
  id: ServiceId;
  title: string;
  description: string;
  image?: string;
  featured: boolean;
}

export const PRIMARY_SERVICES: ServiceItem[] = [
  {
    id: 'Playgrounds',
    title: 'Playgrounds',
    description: 'Brincadeira garantida para todas as idades!',
    image: '/src/assets/images/service_playground_1798042417812.jpg',
    featured: true,
  },
  {
    id: 'Piscina de Bolinhas',
    title: 'Piscina de Bolinhas',
    description: 'Diversão sem fim para seu pet!',
    image: '/src/assets/images/service_ballpit_1798042419530.jpg',
    featured: true,
  },
  {
    id: 'Natação Pet',
    title: 'Natação Pet',
    description: 'Exercício, saúde e bem-estar!',
    image: '/src/assets/images/service_swimming_1798042419689.jpg',
    featured: true,
  },
  {
    id: 'Pet Shop Completo',
    title: 'Pet Shop Completo',
    description: 'Banho, tosa e muito mais!',
    image: '/src/assets/images/service_petshop_1798042418471.jpg',
    featured: true,
  },
];

export const EXTRA_SERVICES: ServiceItem[] = [
  {
    id: 'Creche',
    title: 'Creche Pet',
    description:
      'Rotina monitorada com socialização, atividades recreativas e gasto de energia em espaço seguro.',
    featured: false,
  },
  {
    id: 'Hotel / Hospedagem',
    title: 'Hotel / Hospedagem',
    description:
      'Estadia acolhedora e tranquila para quando você precisar viajar, com muito carinho e atenção.',
    featured: false,
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'foto12',
    src: '/assets/aistudio/foto12_f4d7aebf.jpg',
    alt: 'Bull Terrier branco fantasiado de pirata em ensaio temático no Bilu Bilu',
    title: 'Capitão Pirata',
    caption: 'Ensaio temático especial de Halloween com os alunos da creche.',
  },
  {
    id: 'foto8',
    src: '/assets/aistudio/foto8_8e5bb6aa.jpg',
    alt: 'Beagle feliz com camiseta laranja de Halloween no Bilu Bilu',
    title: 'Alegria em Festa',
    caption: 'Sorriso aberto e muita diversão nas atividades temáticas do espaço.',
  },
  {
    id: 'foto7',
    src: '/assets/aistudio/foto7_4706ed64.jpg',
    alt: 'Chow Chow Goku com roupinha laranja de Halloween no Bilu Bilu',
    title: 'Goku no Bilu Bilu',
    caption: 'Fofura garantida nos eventos comemorativos preparados com carinho.',
  },
  {
    id: 'foto1',
    src: '/assets/aistudio/foto1_6f3df71e.jpg',
    alt: 'Cachorro caramelo com fantasia divertida de múmia no Bilu Bilu',
    title: 'Turminha Animada',
    caption: 'Cuidado, segurança e momentos inesquecíveis registrados todo mês.',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  quote: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'roberta',
    author: 'Roberta Polastri',
    quote: 'Melhor creche',
    initials: 'RP',
    avatarBg: 'from-[#00B8F0] to-[#0B4C6F]',
    avatarText: 'text-white',
  },
  {
    id: 'ricardo',
    author: 'Ricardo Fachinelli',
    quote: 'Esse pessoAU ama essa piscina e essa creche',
    initials: 'RF',
    avatarBg: 'from-[#FFD21E] to-[#E6A800]',
    avatarText: 'text-[#04142E]',
  },
  {
    id: 'priscylla',
    author: 'Priscylla Godinho',
    quote: 'Perfeiçãoooo! Eu amo demaaais!',
    initials: 'PG',
    avatarBg: 'from-[#0B6B8A] to-[#042A4C]',
    avatarText: 'text-[#FFD21E]',
  },
];

export const FORM_OPTIONS = {
  servicos: [
    'Creche',
    'Hotel / Hospedagem',
    'Pet Shop Completo',
    'Playgrounds',
    'Piscina de Bolinhas',
    'Natação Pet',
  ] as ServiceId[],
  portes: ['Pequeno (até 10kg)', 'Médio (10 a 25kg)', 'Grande (25 a 45kg)', 'Gigante (+45kg)'],
  periodos: ['Manhã', 'Tarde', 'Período Integral', 'Diária / Hospedagem', 'Fim de Semana'],
  vacinas: [
    'Sim, todas em dia',
    'Parcialmente atualizadas',
    'Preciso verificar a carteirinha',
  ],
  temperamentos: [
    'Dócil e sociável',
    'Tímido ou mais calmo',
    'Muito enérgico e brincalhão',
    'Seletivo com outros pets',
  ],
  horariosContato: [
    'Manhã (Seg–Sex, 7h às 12h)',
    'Tarde (Seg–Sex, 12h às 17h)',
    'Fim da tarde (Seg–Sex, 17h às 19h)',
    'Fim de semana (Sáb–Dom, 8h às 12h)',
  ],
} as const;
