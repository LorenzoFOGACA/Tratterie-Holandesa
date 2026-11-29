import React, { useMemo, useState } from 'react';
import { Search, MessageCircle } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
  TraditionOrigin,
  formatMenuPrice
} from '../data/menuData';
import { buildWhatsAppUrl } from '../data/restaurantConfig';
import { OptimizedImage } from './OptimizedImage';
import { useScrollReveal } from '../hooks/useScrollReveal';

type CategoryFilter = 'all' | MenuCategoryId;
type TraditionFilter = 'Todas' | TraditionOrigin;

const TRADITION_FILTERS: TraditionFilter[] = [
  'Todas',
  'Holanda',
  'Itália',
  'Brasil',
  'Fusão'
];

export const MenuSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeTradition, setActiveTradition] = useState<TraditionFilter>('Todas');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesTrad = activeTradition === 'Todas' || item.tradition === activeTradition;
      const matchesSearch =
        normalizedQuery.length === 0 ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        item.tradition.toLowerCase().includes(normalizedQuery);

      return matchesCat && matchesTrad && matchesSearch;
    });
  }, [activeCategory, activeTradition, query]);

  const currentCategoryInfo = MENU_CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <section id="cardapio" className="menu-section section-padding">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <header className="menu-section__header">
          <span className="overline">Cardápio Digital</span>
          <h2 className="display-title" style={{ fontSize: 'var(--text-2xl)' }}>
            {currentCategoryInfo ? currentCategoryInfo.label : 'Curadoria à Mesa'}
          </h2>
          <p style={{ maxWidth: '58ch', color: 'rgba(241, 235, 221, 0.78)' }}>
            {currentCategoryInfo
              ? currentCategoryInfo.editorialSubtitle
              : 'Estrutura editorial preparada por categorias e tradições culinárias, pronta para atualização contínua de pratos, descrições sazonais e valores oficiais.'}
          </p>
        </header>

        <div className="menu-controls">
          <div className="menu-tabs" role="tablist" aria-label="Categorias do cardápio">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`menu-tab ${activeCategory === 'all' ? 'menu-tab--active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              Todos os Capítulos
            </button>
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`menu-tab ${activeCategory === category.id ? 'menu-tab--active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="menu-filters-row">
            <div className="tradition-pills" aria-label="Filtrar por tradição">
              {TRADITION_FILTERS.map((tradition) => (
                <button
                  key={tradition}
                  type="button"
                  className={`tradition-pill ${
                    activeTradition === tradition ? 'tradition-pill--active' : ''
                  }`}
                  onClick={() => setActiveTradition(tradition)}
                >
                  {tradition}
                </button>
              ))}
            </div>

            <div className="menu-search">
              <Search size={15} className="menu-search__icon" strokeWidth={1.6} />
              <input
                type="search"
                className="menu-search__input"
                placeholder="Buscar no cardápio..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar pratos no cardápio"
              />
            </div>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="menu-notice">
            <p className="menu-notice__text">
              Nenhum item corresponde aos filtros selecionados. Limpe a busca ou explore outras
              categorias.
            </p>
            <button
              type="button"
              className="btn btn--outline-gold"
              onClick={() => {
                setActiveCategory('all');
                setActiveTradition('Todas');
                setQuery('');
              }}
            >
              Ver tudo
            </button>
          </div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <article key={item.id} className="dish-card">
                <div className="dish-card__media">
                  <OptimizedImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="dish-card__img"
                  />
                </div>

                <div className="dish-card__body">
                  <div className="dish-card__meta">
                    <span className="dish-card__tradition">Tradição · {item.tradition}</span>
                    {item.featured && <span className="dish-card__featured">Sugestão</span>}
                  </div>

                  <h3 className="dish-card__title">{item.name}</h3>
                  <p className="dish-card__desc">{item.description}</p>

                  <div className="dish-card__footer">
                    <span className="dish-card__price">{formatMenuPrice(item.price)}</span>
                    {item.dietaryNote && (
                      <span className="dish-card__note">{item.dietaryNote}</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="menu-notice">
          <p className="menu-notice__text">
            Deseja consultar o cardápio do dia, opções sazonais ou disponibilidade para eventos
            privativos? Nossa equipe atende diretamente pelo WhatsApp.
          </p>
          <a
            href={buildWhatsAppUrl(
              'Olá, gostaria de consultar os pratos disponíveis e valores atualizados do cardápio.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
          >
            <MessageCircle size={15} strokeWidth={1.6} />
            Consultar Cardápio Completo
          </a>
        </div>
      </div>
    </section>
  );
};
