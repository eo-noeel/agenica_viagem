export type PackageTierId = 'economico' | 'familiar' | 'premium';

export interface Destination {
  id: string;
  name: string;
  region: string;
  duration: string;
  description: string;
  basePricePerPerson: number;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  city: string;
  trip: string;
  rating: number;
  quote: string;
}

export interface PackageOption {
  id: PackageTierId;
  name: string;
  subtitle: string;
  description: string;
  multiplier: number;
  monthlyFrom: number;
  installments: number;
  features: string[];
  highlighted?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_BEACH_IMAGE = '/src/assets/images/hero_paradise_beach_1797435175597.jpg';
export const BENEFITS_IMAGE = '/src/assets/images/benefits_happy_travelers_1797435174902.jpg';
export const HOW_IT_WORKS_IMAGE = '/src/assets/images/traveler_journey_airport_1797435176966.jpg';

export const DESTINATIONS: Destination[] = [
  {
    id: 'noronha',
    name: 'Fernando de Noronha',
    region: 'Pernambuco, Brasil',
    duration: '5 noites',
    description:
      'Águas cristalinas na Baía do Sancho, mergulho com tartarugas e pousadas selecionadas próximas às praias mais preservadas do país.',
    basePricePerPerson: 4680,
    image: '/src/assets/images/dest_noronha_bay_1797435171966.jpg',
    imageAlt: 'Vista costeira de Fernando de Noronha com águas azul-turquesa e falésias verdes',
  },
  {
    id: 'cancun',
    name: 'Cancún & Riviera Maya',
    region: 'Caribe Mexicano',
    duration: '7 noites',
    description:
      'Resorts à beira-mar com sistema all-inclusive, passeios pelos cenotes naturais e traslados privativos inclusos desde a chegada.',
    basePricePerPerson: 6240,
    image: '/src/assets/images/dest_cancun_caribbean_1797435175373.jpg',
    imageAlt: 'Praia de Cancún com mar turquesa, areia branca e coqueiros sob céu azul',
  },
  {
    id: 'maldivas',
    name: 'Ilhas Maldivas',
    region: 'Oceano Índico',
    duration: '7 noites',
    description:
      'Bangalôs sobre lagoas calmas e transparentes, voos com conexões planejadas e assessoria completa para uma viagem sem imprevistos.',
    basePricePerPerson: 11880,
    image: '/src/assets/images/dest_maldives_lagoon_1797435175916.jpg',
    imageAlt: 'Bangalôs sobre a água em lagoa azul-turquesa nas Ilhas Maldivas',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'mariana-costa',
    name: 'Mariana Costa',
    initials: 'MC',
    city: 'Belo Horizonte, MG',
    trip: 'Fernando de Noronha · 5 noites',
    rating: 5,
    quote:
      'Antes eu achava que Noronha exigia juntar tudo à vista. Com o parcelamento no boleto da Horizonte Azul, fechamos com seis meses de antecedência e viajamos com passeios e traslados já organizados.',
  },
  {
    id: 'rodrigo-almeida',
    name: 'Rodrigo Almeida',
    initials: 'RA',
    city: 'Curitiba, PR',
    trip: 'Cancún em Família · 7 noites',
    rating: 5,
    quote:
      'Viajamos em quatro pessoas e nossa preocupação era ficar sem suporte no exterior. Tivemos atendimento em português pelo WhatsApp em menos de dez minutos quando precisamos remarcar o traslado.',
  },
  {
    id: 'leticia-ferreira',
    name: 'Letícia Ferreira',
    initials: 'LF',
    city: 'Campinas, SP',
    trip: 'Ilhas Maldivas · 7 noites',
    rating: 5,
    quote:
      'O roteiro respeitou exatamente nosso orçamento de lua de mel. Recebemos os bilhetes e a documentação conferida antes do embarque, sem nenhuma taxa surpresa no hotel.',
  },
  {
    id: 'carlos-santana',
    name: 'Carlos Santana',
    initials: 'CS',
    city: 'Porto Alegre, RS',
    trip: 'Fernando de Noronha · 5 noites',
    rating: 5,
    quote:
      'Já havia tido problemas com pacotes genéricos em outras agências. Aqui ajustamos os horários dos voos e a localização da pousada sem custo extra de consultoria.',
  },
];

export const BENEFITS_LIST: string[] = [
  'Parcelamento programado no boleto sem comprometer o limite do cartão',
  'Valores transparentes em reais, sem taxas ocultas na hora do embarque',
  'Suporte humanizado 24 horas via WhatsApp antes e durante toda a viagem',
  'Roteiros personalizados conforme o ritmo e o orçamento de cada viajante',
];

export const ADVANTAGES = [
  {
    id: 'flexibilidade',
    title: 'Flexibilidade',
    description: 'Escolha entre boleto programado em até 24x, cartão sem juros ou PIX com desconto.',
  },
  {
    id: 'seguranca',
    title: 'Segurança',
    description: 'Agência registrada no Cadastur com contratos claros e emissão imediata de vouchers.',
  },
  {
    id: 'suporte',
    title: 'Suporte 24h',
    description: 'Consultores dedicados disponíveis a qualquer hora para imprevistos e conexões.',
  },
  {
    id: 'economia',
    title: 'Economia Real',
    description: 'Tarifas negociadas diretamente com companhias aéreas e redes hoteleiras parceiras.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01.',
    title: 'Simule seu destino e orçamento',
    description:
      'Informe para onde deseja ir, quantas pessoas vão viajar e a faixa de parcela mensal que cabe no seu planejamento.',
  },
  {
    number: '02.',
    title: 'Personalize o roteiro com um consultor',
    description:
      'Ajustamos voos, hospedagem e passeios sob medida, apresentando todas as opções e valores em contrato antes da confirmação.',
  },
  {
    number: '03.',
    title: 'Embarque com suporte completo 24h',
    description:
      'Receba cartões de embarque, seguro viagem e vouchers organizados no celular, com acompanhamento da nossa equipe até a volta para casa.',
  },
];

export const PACKAGES: PackageOption[] = [
  {
    id: 'economico',
    name: 'Pacote Econômico',
    subtitle: 'Essencial bem planejado',
    description: 'Ideal para quem busca passagens e hospedagem bem localizada com a menor parcela possível.',
    multiplier: 0.85,
    monthlyFrom: 165,
    installments: 24,
    features: [
      'Passagem aérea ida e volta com bagagem de mão',
      'Hospedagem 3 estrelas com café da manhã',
      'Seguro viagem nacional ou internacional',
      'Atendimento 24h durante toda a estadia',
    ],
  },
  {
    id: 'familiar',
    name: 'Pacote Familiar',
    subtitle: 'Conforto para todos os ritmos',
    description: 'Pensado para casais e famílias que querem traslados, quartos amplos e passeios já garantidos.',
    multiplier: 1.0,
    monthlyFrom: 195,
    installments: 24,
    highlighted: true,
    features: [
      'Passagem aérea com bagagem despachada inclusa',
      'Hotel ou resort 4 estrelas com área de lazer',
      'Traslados aeroporto–hotel ida e volta',
      '2 passeios guiados selecionados no destino',
      'Seguro viagem completo com cobertura médica',
    ],
  },
  {
    id: 'premium',
    name: 'Pacote Premium',
    subtitle: 'Experiência sob medida',
    description: 'Hospedagem cinco estrelas, voos prioritários e concierge exclusivo do planejamento ao retorno.',
    multiplier: 1.45,
    monthlyFrom: 282,
    installments: 24,
    features: [
      'Voos diretos ou conexões otimizadas com assento marcado',
      'Resort 5 estrelas ou hotel boutique à beira-mar',
      'Traslado privativo executivo na chegada e saída',
      'Roteiro gastronômico e passeios exclusivos',
      'Consultor dedicado 24h e remarcação assistida',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pagamento-boleto',
    question: 'Como funciona o parcelamento no boleto bancário?',
    answer:
      'Você pode parcelar sua viagem em até 24 vezes no boleto programado, sem usar o limite do seu cartão de crédito. Após a análise rápida e assinatura do contrato digital, os boletos são gerados com vencimento mensal escolhido por você.',
  },
  {
    id: 'quando-viajar',
    question: 'Posso embarcar antes de terminar de pagar todas as parcelas?',
    answer:
      'Sim. Conforme a data de contratação e o destino escolhido, parte das parcelas pode continuar sendo paga normalmente após o retorno da viagem, mantendo sempre total transparência no seu cronograma.',
  },
  {
    id: 'cancelamento',
    question: 'E se eu precisar remarcar ou cancelar minha viagem?',
    answer:
      'Nossa equipe orienta todo o processo de remarcação ou cancelamento seguindo as regras da companhia aérea e da hospedagem contratada. Nos pacotes Familiar e Premium você também conta com assistência prioritária para reagendamento.',
  },
  {
    id: 'documentacao',
    question: 'A agência ajuda com passaporte, vistos e vacinas obrigatórias?',
    answer:
      'Sim. Antes do fechamento e 30 dias antes do embarque, enviamos um checklist completo com validade de passaporte, exigências de visto, seguro obrigatório e certificados sanitários do país de destino.',
  },
  {
    id: 'taxas-ocultas',
    question: 'Os valores simulados já incluem taxas de embarque?',
    answer:
      'Sim. Todas as propostas enviadas pelos nossos consultores apresentam o valor final em reais com taxas aeroportuárias e encargos incluídos, sem cobranças inesperadas no check-in.',
  },
  {
    id: 'suporte-exterior',
    question: 'Como funciona o suporte 24 horas caso aconteça algum imprevisto?',
    answer:
      'Ao confirmar sua reserva, você recebe o canal direto de plantão em português via WhatsApp e telefone. Nossa equipe acompanha alterações de voo, atrasos de conexão e solicitações junto aos hotéis a qualquer hora do dia.',
  },
];
