import React from 'react';
import { ArrowDownRight } from 'lucide-react';
import { OptimizedImage } from './OptimizedImage';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';

export const HeroSection: React.FC = () => {
  return (
    <section id="inicio" className="hero">
      <div className="hero__media">
        <OptimizedImage
          src="https://images.unsplash.com/photo-1750943031775-f18a5dba24c3?auto=format&fit=crop&w=1800&q=85"
          alt="Prato de alta gastronomia servido com taça de vinho em iluminação acolhedora na Tratterie Holandesa"
          className="hero__img"
          loading="eager"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__frame" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__headline-group">
          <span className="overline">Holambra · São Paulo</span>
          <h1 className="hero__title">
            {restaurantConfig.name}
            <br />
            <em>Três tradições</em> à mesa.
          </h1>
          <p className="hero__subtitle">
            Um encontro singular entre as cozinhas brasileira, italiana e holandesa — traduzido com
            elegância contemporânea, hospitalidade europeia e respeito absoluto ao sabor.
          </p>

          <div className="hero__ctas">
            <a href="#cardapio" className="btn btn--primary">
              Explorar Cardápio
              <ArrowDownRight size={15} strokeWidth={1.6} />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-gold"
            >
              Consultar Reservas
            </a>
          </div>
        </div>

        <div className="hero__triad" aria-label="Pilares gastronômicos">
          <div className="hero__triad-item">
            <span className="hero__triad-num">I.</span>
            <span className="hero__triad-text">Herança Holandesa &amp; Técnica Europeia</span>
          </div>
          <div className="hero__triad-item">
            <span className="hero__triad-num">II.</span>
            <span className="hero__triad-text">Alma Italiana &amp; Cozinha de Tempo Lento</span>
          </div>
          <div className="hero__triad-item">
            <span className="hero__triad-num">III.</span>
            <span className="hero__triad-text">Essência Brasileira &amp; Insumos de Estação</span>
          </div>
        </div>
      </div>
    </section>
  );
};
