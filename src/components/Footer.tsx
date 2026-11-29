import React from 'react';
import { Monogram } from './Monogram';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <Monogram size={42} />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 600,
                    color: 'var(--color-cream)'
                  }}
                >
                  {restaurantConfig.name}
                </div>
                <div
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.22em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)'
                  }}
                >
                  {restaurantConfig.cityState}
                </div>
              </div>
            </div>
            <p
              style={{
                marginTop: '1.15rem',
                maxWidth: '38ch',
                fontSize: 'var(--text-sm)',
                color: 'rgba(241, 235, 221, 0.72)'
              }}
            >
              Gastronomia brasileira, italiana e holandesa reunidas com elegância contemporânea em
              Holambra.
            </p>
          </div>

          <div>
            <h4 className="footer__col-title">Navegação</h4>
            <ul className="footer__links">
              <li><a href="#inicio">Início</a></li>
              <li><a href="#experiencia">Experiência</a></li>
              <li><a href="#sobre">Sobre a Casa</a></li>
              <li><a href="#cardapio">Cardápio Digital</a></li>
              <li><a href="#galeria">Galeria</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">Endereço</h4>
            <ul className="footer__links">
              <li>{restaurantConfig.address.street}</li>
              <li>
                {restaurantConfig.address.neighborhood} — {restaurantConfig.address.city}/
                {restaurantConfig.address.state}
              </li>
              <li>CEP {restaurantConfig.address.postalCode}</li>
              <li>
                <a
                  href={restaurantConfig.address.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver no Google Maps
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer__col-title">Atendimento</h4>
            <ul className="footer__links">
              <li>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {restaurantConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={restaurantConfig.contact.phoneHref}>
                  Telefone: {restaurantConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={restaurantConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram: {restaurantConfig.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a href={`mailto:${restaurantConfig.contact.email}`}>
                  {restaurantConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {restaurantConfig.name}. Todos os direitos reservados.
          </span>
          <span>Holambra · São Paulo · Brasil</span>
        </div>
      </div>
    </footer>
  );
};
