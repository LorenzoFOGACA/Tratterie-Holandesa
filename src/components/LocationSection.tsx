import React from 'react';
import { MapPin, Navigation, Clock } from 'lucide-react';
import { restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const LocationSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section id="localizacao" className="location section-padding">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div style={{ marginBottom: '2.5rem' }}>
          <span className="overline">Localização</span>
          <h2 className="display-title" style={{ fontSize: 'var(--text-2xl)', marginTop: '0.85rem' }}>
            Em Holambra, São Paulo.
          </h2>
        </div>

        <div className="location__grid">
          <div className="location__info">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--color-gold)' }}>
              <MapPin size={18} strokeWidth={1.6} />
              <span style={{ fontSize: 'var(--text-xs)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Endereço Oficial
              </span>
            </div>

            <div className="location__address-block">
              <p className="location__address-text">
                {restaurantConfig.address.street}
                <br />
                {restaurantConfig.address.neighborhood} — {restaurantConfig.address.city},{' '}
                {restaurantConfig.address.state}
                <br />
                CEP {restaurantConfig.address.postalCode}
              </p>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  color: 'var(--color-gold)',
                  marginBottom: '0.85rem'
                }}
              >
                <Clock size={16} strokeWidth={1.6} />
                <span style={{ fontSize: 'var(--text-xs)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  Horários de Atendimento
                </span>
              </div>

              <div className="location__hours-list">
                {restaurantConfig.hours.entries.map((entry) => (
                  <div key={entry.dayLabel} className="location__hours-item">
                    <span className="location__hours-day">{entry.dayLabel}</span>
                    <span className="location__hours-val">{entry.hoursLabel}</span>
                  </div>
                ))}
              </div>

              <p
                style={{
                  marginTop: '0.85rem',
                  fontSize: 'var(--text-xs)',
                  color: 'rgba(241, 235, 221, 0.7)'
                }}
              >
                {restaurantConfig.hours.note}
              </p>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
              <a
                href={restaurantConfig.address.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <Navigation size={15} strokeWidth={1.6} />
                Traçar Rota no Google Maps
              </a>
            </div>
          </div>

          <div className="location__map-wrap">
            <iframe
              title="Mapa de localização — Tratterie Holandesa em Holambra, SP"
              src={restaurantConfig.address.googleMapsEmbedUrl}
              className="location__map-iframe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
};
