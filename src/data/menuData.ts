export type MenuCategoryId =
  | 'entradas'
  | 'holandesa'
  | 'italiana'
  | 'brasileira'
  | 'sobremesas'
  | 'bebidas';

export type TraditionOrigin = 'Holanda' | 'Itália' | 'Brasil' | 'Fusão';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  editorialSubtitle: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  tradition: TraditionOrigin;
  /** Nome oficial do prato (atualizável diretamente neste arquivo) */
  name: string;
  /** Descrição gastronômica dos ingredientes e preparo */
  description: string;
  /**
   * Valor em reais (ex: 89.0).
   * Deixe `null` para exibir "Sob consulta" enquanto os valores oficiais não forem inseridos.
   */
  price: number | null;
  image: string;
  imageAlt: string;
  dietaryNote?: string;
  featured?: boolean;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'entradas',
    label: 'Entradas & Antipasti',
    editorialSubtitle: 'Abertura da experiência à mesa'
  },
  {
    id: 'holandesa',
    label: 'Tradição Holandesa',
    editorialSubtitle: 'Clássicos e releituras dos Países Baixos'
  },
  {
    id: 'italiana',
    label: 'Massas & Risotos',
    editorialSubtitle: 'Cozinha artesanal de inspiração italiana'
  },
  {
    id: 'brasileira',
    label: 'Sabores do Brasil',
    editorialSubtitle: 'Cortes, insumos regionais e contemporaneidade'
  },
  {
    id: 'sobremesas',
    label: 'Sobremesas',
    editorialSubtitle: 'Confeitaria fina e encerramento aromático'
  },
  {
    id: 'bebidas',
    label: 'Carta de Vinhos & Bebidas',
    editorialSubtitle: 'Rótulos selecionados e harmonizações'
  }
];

/**
 * ESTRUTURA PREPARADA PARA ATUALIZAÇÃO SIMPLES:
 * Para cadastrar um prato real, basta editar `name`, `description`, `price` (número ou null)
 * e `image` dentro desta lista.
 */
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'entrada-01',
    category: 'entradas',
    tradition: 'Holanda',
    name: 'Entrada Clássica — Seleção Holandesa',
    description:
      'Espaço reservado para entrada inspirada na tradição dos Países Baixos, preparada para abrir o paladar com textura crocante e molhos artesanais da casa.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1673720111785-4f189a234616?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Entrada gastronômica empratada ao lado de taça de vinho',
    dietaryNote: 'Atualizar composição oficial',
    featured: true
  },
  {
    id: 'entrada-02',
    category: 'entradas',
    tradition: 'Itália',
    name: 'Antipasto — Curadoria Italiana',
    description:
      'Espaço preparado para antipasto frio ou quente com insumos selecionados, ervas frescas e azeites aromáticos da tradição mediterrânea.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1750943082326-ea08709bc2d3?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Prato de entrada refinado em porcelana clara com vinho branco',
    dietaryNote: 'Atualizar composição oficial'
  },
  {
    id: 'holanda-01',
    category: 'holandesa',
    tradition: 'Holanda',
    name: 'Prato Principal — Herança dos Países Baixos',
    description:
      'Espaço reservado para receita tradicional holandesa reinterpretada em apresentação contemporânea, valorizando cocções lentas e acompanhamentos clássicos.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1750943082012-efe6d2fd9e45?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Chef apresentando prato principal europeu em ambiente intimista',
    featured: true
  },
  {
    id: 'holanda-02',
    category: 'holandesa',
    tradition: 'Fusão',
    name: 'Criação Autoral — Holanda & Brasil',
    description:
      'Espaço reservado para prato autoral da cozinha que une técnicas holandesas clássicas a ingredientes frescos da estação cultivados no interior paulista.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1750943082640-66f9fd0a4608?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Finalização artesanal de prato autoral na cozinha',
    dietaryNote: 'Prato assinatura — a confirmar'
  },
  {
    id: 'italia-01',
    category: 'italiana',
    tradition: 'Itália',
    name: 'Massa Artesanal — Receita da Casa',
    description:
      'Espaço reservado para massa fresca de produção artesanal com molho de redução lenta e finalização com queijos maturados.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1774828893338-50fd6c5f3062?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Massa artesanal servida com molho encorpado, queijo e taça de vinho tinto',
    featured: true
  },
  {
    id: 'italia-02',
    category: 'italiana',
    tradition: 'Itália',
    name: 'Risoto & Massas Especiais',
    description:
      'Espaço preparado para risoto cremoso ou massa recheada conforme a curadoria sazonal do cardápio oficial da Tratterie Holandesa.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1754008365983-439d161c72a7?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Prato de massa fina servida em restaurante de alta gastronomia'
  },
  {
    id: 'brasil-01',
    category: 'brasileira',
    tradition: 'Brasil',
    name: 'Corte Selecionado — Tradição Brasileira',
    description:
      'Espaço reservado para corte nobre grelhado no ponto exato da casa, acompanhado de guarnições brasileiras elaboradas com técnica europeia.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1786035925033-2f401c860177?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Corte nobre grelhado acompanhado de purê cremoso e legumes',
    featured: true
  },
  {
    id: 'brasil-02',
    category: 'brasileira',
    tradition: 'Fusão',
    name: 'Pescado & Sabores da Terra',
    description:
      'Espaço reservado para prato principal com proteína selecionada, toques cítricos brasileiros e emulsões delicadas.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1750943082452-c714763f73b2?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Prato gastronômico com equilíbrio de cores e finalização delicada'
  },
  {
    id: 'sobremesa-01',
    category: 'sobremesas',
    tradition: 'Fusão',
    name: 'Confeitaria Fina — Sobremesa da Casa',
    description:
      'Espaço reservado para sobremesa autoral com chocolate, especiarias europeias ou frutas brasileiras em equilíbrio de doçura e textura.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1777897421187-06bca30674be?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Sobremesa gastronômica de chocolate com cacau em pó',
    featured: true
  },
  {
    id: 'sobremesa-02',
    category: 'sobremesas',
    tradition: 'Holanda',
    name: 'Doçaria Clássica Europeia',
    description:
      'Espaço preparado para sobremesa tradicional de inspiração europeia servida em porção individual com acompanhamentos artesanais.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1608108132933-741a71c144ef?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Torta artesanal de chocolate servida em prato de cerâmica'
  },
  {
    id: 'bebidas-01',
    category: 'bebidas',
    tradition: 'Itália',
    name: 'Carta de Vinhos & Harmonizações',
    description:
      'Espaço reservado para rótulos nacionais e importados selecionados para harmonizar com massas, cortes nobres e receitas holandesas.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1712645376049-a8d414d4a364?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Sommelier decantando vinho tinto em taça de cristal',
    featured: true
  },
  {
    id: 'bebidas-02',
    category: 'bebidas',
    tradition: 'Holanda',
    name: 'Cervejas Especiais & Coquetelaria',
    description:
      'Espaço reservado para seleção de rótulos importados, cervejas artesanais e bebidas de aperitivo ou digestivo.',
    price: null,
    image:
      'https://images.unsplash.com/photo-1781181727460-ccd6962647d4?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Adega e bar iluminados em restaurante sofisticado'
  }
];

export function formatMenuPrice(price: number | null): string {
  if (price === null) {
    return 'Sob consulta';
  }
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(price);
}
