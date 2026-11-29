import React from 'react';
import { OptimizedImage } from './OptimizedImage';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface TraditionBlock {
  id: string;
  index: string;
  origin: string;
  badgeClass: string;
  title: string;
  description: string;
  signatureNote: string;
  image: string;
  imageAlt: string;
  offset?: boolean;
}

const TRADITIONS: TraditionBlock[] = [
  {
    id: 'holanda',
    index: '01',
    origin: 'Países Baixos',
    badgeClass: 'tradition-card__badge--holanda',
    title: 'Tradição Holandesa',
    description:
      'A memória afetiva das receitas neerlandesas em releitura sóbria e contemporânea. Sabores reconfortantes, especiarias equilibradas e o cuidado clássico no serviço de salão.',
    signatureNote: 'Identidade · Precisão · Hospitalidade',
    image:
      'https://images.unsplash.com/photo-1750943082012-efe6d2fd9e45?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Prato europeu apresentado com elegância minimalista'
  },
  {
    id: 'italia',
    index: '02',
    origin: 'Itália',
    badgeClass: 'tradition-card__badge--italia',
    title: 'Tradição Italiana',
    description:
      'O culto ao tempo lento, às massas artesanais e aos molhos de redução profunda. Uma cozinha de convivência, harmonizada por rótulos selecionados para celebrar a mesa.',
    signatureNote: 'Artesanal · Harmonização · Convivência',
    image:
      'https://images.unsplash.com/photo-1774828893338-50fd6c5f3062?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Massa artesanal servida com molho clássico e vinho tinto',
    offset: true
  },
  {
    id: 'brasil',
    index: '03',
    origin: 'Brasil',
    badgeClass: 'tradition-card__badge--brasil',
    title: 'Tradição Brasileira',
    description:
      'A riqueza dos ingredientes de estação, cortes nobres e notas aromáticas brasileiras integrados com leveza às técnicas da alta gastronomia europeia.',
    signatureNote: 'Frescor · Cortes Nobres · Contemporaneidade',
    image:
      'https://images.unsplash.com/photo-1786035925033-2f401c860177?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Corte nobre grelhado com acompanhamentos gastronômicos'
  }
];

export const ExperienceSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="experiencia" className="experience section-padding">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <header className="experience__header">
          <div>
            <span className="overline">Experiência Gastronômica</span>
            <h2 className="display-title" style={{ fontSize: 'var(--text-2xl)', marginTop: '1rem' }}>
              Três culturas culinárias em diálogo contínuo.
            </h2>
          </div>
          <p className="experience__lead">
            Em Holambra, a Tratterie Holandesa propõe uma leitura própria da gastronomia: unir o
            rigor e o acolhimento dos Países Baixos, a expressividade da cozinha italiana e a
            vitalidade dos sabores brasileiros.
          </p>
        </header>

        <div className="experience__grid">
          {TRADITIONS.map((item) => (
            <article
              key={item.id}
              className={`tradition-card ${item.offset ? 'tradition-card--offset' : ''}`}
            >
              <div className="tradition-card__media">
                <OptimizedImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="tradition-card__img"
                />
                <span className={`tradition-card__badge ${item.badgeClass}`}>
                  {item.origin}
                </span>
              </div>

              <div className="tradition-card__body">
                <span className="tradition-card__index">{item.index}</span>
                <h3 className="tradition-card__title">{item.title}</h3>
                <p className="tradition-card__desc">{item.description}</p>
                <div className="tradition-card__footer">{item.signatureNote}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
