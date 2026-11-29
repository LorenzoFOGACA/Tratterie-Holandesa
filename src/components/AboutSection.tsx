import React from 'react';
import { OptimizedImage } from './OptimizedImage';
import { restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const AboutSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="sobre" className="about section-padding">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="about__layout">
          <div className="about__intro">
            <span className="overline overline--dark">Sobre a Casa</span>
            <h2 className="display-title about__title">
              Tradição reinterpretada com sobriedade e propósito.
            </h2>
            <p className="about__lead">
              Localizada no coração de Holambra, São Paulo, a Tratterie Holandesa foi concebida
              como um espaço de convivência e alta gastronomia onde cada escolha estética e culinária
              reflete respeito às origens e atenção aos detalhes.
            </p>

            <div className="about__photo-wrap">
              <OptimizedImage
                src="https://images.unsplash.com/photo-1765646772493-7b5341714eea?auto=format&fit=crop&w=1400&q=80"
                alt="Mesa posta em ambiente acolhedor e sofisticado"
                className="about__photo"
              />
              <p className="about__editorial-tag">{restaurantConfig.about.editorialNote}</p>
            </div>
          </div>

          <div className="about__pillars">
            {restaurantConfig.about.pillars.map((pillar) => (
              <article key={pillar.index} className="about-pillar">
                <div className="about-pillar__head">
                  <span className="about-pillar__num">{pillar.index}</span>
                  <h3 className="about-pillar__title">{pillar.title}</h3>
                </div>
                <p className="about-pillar__subtitle">{pillar.subtitle}</p>
                <p className="about-pillar__body">{pillar.body}</p>
                <span className="about-pillar__slot-badge">{pillar.placeholderLabel}</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
