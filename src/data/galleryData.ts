export type GalleryFilter = 'todos' | 'ambiente' | 'pratos' | 'bebidas' | 'experiencias';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryFilter, 'todos'>;
  categoryLabel: string;
  title: string;
  caption: string;
  image: string;
  layoutSpan: 'tall' | 'wide' | 'square';
}

export const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'todos', label: 'Toda a Coleção' },
  { id: 'ambiente', label: 'Ambiente' },
  { id: 'pratos', label: 'Gastronomia' },
  { id: 'bebidas', label: 'Vinhos & Adega' },
  { id: 'experiencias', label: 'À Mesa' }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-01',
    category: 'ambiente',
    categoryLabel: 'Ambiente',
    title: 'Salão Principal em Penumbra Acolhedora',
    caption: 'Atmosfera intimista desenhada para encontros sem pressa em Holambra.',
    image:
      'https://images.unsplash.com/photo-1775340965436-55ddbea71d8f?auto=format&fit=crop&w=1400&q=80',
    layoutSpan: 'tall'
  },
  {
    id: 'gal-02',
    category: 'pratos',
    categoryLabel: 'Gastronomia',
    title: 'Precisão no Empratamento',
    caption: 'Diálogo entre técnica europeia e frescor contemporâneo em cada detalhe.',
    image:
      'https://images.unsplash.com/photo-1750943082012-efe6d2fd9e45?auto=format&fit=crop&w=1400&q=80',
    layoutSpan: 'square'
  },
  {
    id: 'gal-03',
    category: 'bebidas',
    categoryLabel: 'Vinhos & Adega',
    title: 'Curadoria de Rótulos',
    caption: 'Seleção pensada para escoltar pratos brasileiros, italianos e holandeses.',
    image:
      'https://images.unsplash.com/photo-1781181727460-ccd6962647d4?auto=format&fit=crop&w=1400&q=80',
    layoutSpan: 'wide'
  },
  {
    id: 'gal-04',
    category: 'experiencias',
    categoryLabel: 'À Mesa',
    title: 'Ritual de Hospitalidade',
    caption: 'Mesa posta com sobriedade, cristais e iluminação quente.',
    image:
      'https://images.unsplash.com/photo-1765646772493-7b5341714eea?auto=format&fit=crop&w=1400&q=80',
    layoutSpan: 'square'
  },
  {
    id: 'gal-05',
    category: 'pratos',
    categoryLabel: 'Gastronomia',
    title: 'Da Cozinha ao Salão',
    caption: 'Finalização artesanal minuto antes de chegar à mesa.',
    image:
      'https://images.unsplash.com/photo-1761416376088-d6456fcd76fd?auto=format&fit=crop&w=1400&q=80',
    layoutSpan: 'square'
  },
  {
    id: 'gal-06',
    category: 'ambiente',
    categoryLabel: 'Ambiente',
    title: 'Arquitetura e Conforto',
    caption: 'Espaço concebido para almoços contemplativos, celebrações e reuniões.',
    image:
      'https://images.unsplash.com/photo-1703193830005-f5fd49da8d91?auto=format&fit=crop&w=1400&q=80',
    layoutSpan: 'wide'
  }
];
