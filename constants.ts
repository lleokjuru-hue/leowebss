
import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'Z-01-HERITAGE',
    nome: 'Terno Heritage Nero',
    slug: 'terno-heritage-nero',
    descricao_curta: 'A fundação da autoridade ZIDON em lã virgem Super 160s.',
    descricao_longa: 'O Terno Heritage Nero não é apenas uma peça de roupa; é uma declaração de domínio. Construído para o homem que entende que o respeito começa antes da primeira palavra ser dita. Utiliza lã virgem Super 160s de Biella, com um caimento que impõe presença em qualquer ambiente.',
    preco: 18900,
    categoria: 'Alfaiataria',
    colecao: 'Archive 2026',
    tecidos: ['Lã Super 160s Biella', 'Seda Cupro'],
    tamanhos: ['46', '48', '50', '52', '54'],
    imagens: [
      'https://i.imgur.com/Cwywml1.png',
      'https://i.imgur.com/QtLDES9.png',
      'https://i.imgur.com/4jehRvC.png'
    ],
    destaque: true,
    exclusivo: true,
    estoque: 4,
    ocasiao: ['Black Tie', 'Gala'],
    materiais_detalhe: 'Botões ocultos e acabamento manual ponto-a-ponto.'
  },
  {
    id: 'Z-02-URBAN',
    nome: 'Conjunto Urban Structure',
    slug: 'conjunto-urban-structure',
    descricao_curta: 'Geometria e precisão para o comando metropolitano.',
    descricao_longa: 'Uma abordagem arquitetônica sobre a armadura masculina moderna. Linhas retas que comunicam decisão e foco. A tecnologia de lã fria tropical garante que sua postura permaneça impecável, independente do clima ou da pressão do dia.',
    preco: 14500,
    categoria: 'Alfaiataria',
    colecao: 'Modern Cycle',
    tecidos: ['Lã Fria Tropical', 'Microfibra de Luxo'],
    tamanhos: ['48', '50', '52', '54'],
    imagens: [
      'https://i.imgur.com/McBkKUb.png',
      'https://i.imgur.com/jGVljxC.png',
      'https://i.imgur.com/oWzTRsK.png'
    ],
    destaque: true,
    exclusivo: false,
    estoque: 2,
    ocasiao: ['Business', 'Dinner'],
    materiais_detalhe: 'Estrutura desconstruída para máxima fluidez.'
  },
  {
    id: 'Z-03-SIGNATURE',
    nome: 'Blazer Signature Cut',
    slug: 'blazer-signature-cut',
    descricao_curta: 'O corte que define a silhueta do líder.',
    descricao_longa: 'Desenvolvido para transições estratégicas. O Blazer Signature Cut equilibra a sofisticação do cashmere com a funcionalidade necessária para o homem global. Ombros estruturados que projetam confiança imediata.',
    preco: 9800,
    categoria: 'Outerwear',
    colecao: 'Core Archive',
    tecidos: ['Blend de Lã e Cashmere'],
    tamanhos: ['M', 'G', 'GG'],
    imagens: [
      'https://i.imgur.com/8126SjS.png',
      'https://i.imgur.com/ArC1IRa.png',
      'https://i.imgur.com/sNy98O8.png'
    ],
    destaque: false,
    exclusivo: false,
    estoque: 6,
    ocasiao: ['Social', 'Travel'],
    materiais_detalhe: 'Forro personalizado com monograma oculto.'
  },
  {
    id: 'Z-04-GARB',
    nome: 'Peça de Arquivo Garb',
    slug: 'garb-archive-piece',
    descricao_curta: 'Edição Limitada: A pureza visual do poder.',
    descricao_longa: 'Onde o luxo se torna silencioso e ensurdecedor ao mesmo tempo. 40 horas de trabalho manual para uma peça que não aceita comparações. Produção numerada para garantir que sua presença seja única.',
    preco: 13200,
    categoria: 'Alfaiataria',
    colecao: 'Limited Edition',
    tecidos: ['Lã Super 180s', 'Seda Selvagem'],
    tamanhos: ['48', '50', '52'],
    imagens: [
      'https://i.imgur.com/QuEFdfp.png',
      'https://i.imgur.com/mcfhvji.png',
      'https://i.imgur.com/NY6omqE.png'
    ],
    destaque: true,
    exclusivo: true,
    estoque: 3,
    ocasiao: ['Exhibition', 'Evening'],
    materiais_detalhe: 'Identificador de série numerado em metal escovado.'
  },
  {
    id: 'Z-05-ESSENTIAL',
    nome: 'Camisa Pima Alabaster',
    slug: 'camisa-pima-alabaster',
    descricao_curta: 'A base da autoridade diária.',
    descricao_longa: 'Algodão Pima Peruano de fibras extra-longas. A Camisa Alabaster é o uniforme de quem não tem tempo para o medíocre. Brancura absoluta e toque de seda que resistem ao teste do tempo e do uso intenso.',
    preco: 3800,
    categoria: 'Camisaria',
    colecao: 'L\'Essentiel',
    tecidos: ['100% Algodão Pima Peruano'],
    tamanhos: ['P', 'M', 'G', 'GG'],
    imagens: [
      'https://i.imgur.com/LeW8ZRQ.png',
      'https://i.imgur.com/awHF0VW.png',
      'https://i.imgur.com/255Qx3t.png'
    ],
    destaque: false,
    exclusivo: false,
    estoque: 15,
    ocasiao: ['Daily Luxury', 'Business'],
    materiais_detalhe: 'Botões em madrepérola australiana autêntica.'
  }
];
