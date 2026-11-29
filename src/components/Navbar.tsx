import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Monogram } from './Monogram';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';

const NAV_ITEMS = [
  { href: '#experiencia', label: 'Experiência', num: '01' },
  { href: '#sobre', label: 'Sobre', num: '02' },
  { href: '#cardapio', label: 'Cardápio', num: '03' },
  { href: '#galeria', label: 'Galeria', num: '04' },
  { href: '#localizacao', label: 'Localização', num: '05' },
  { href: '#contato', label: 'Contato', num: '06' }
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
        <div className="container navbar__inner">
          <a href="#inicio" className="navbar__brand" aria-label="Tratterie Holandesa — Início">
            <Monogram size={38} />
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">{restaurantConfig.name}</span>
              <span className="navbar__brand-loc">Holambra · SP</span>
            </span>
          </a>

          <nav className="navbar__links" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href} className="navbar__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary navbar__cta"
            >
              Reservas
            </a>
            <button
              type="button"
              className="navbar__toggle"
              aria-label="Abrir menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-drawer ${drawerOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer__top">
          <div className="navbar__brand">
            <Monogram size={36} />
            <span className="navbar__brand-text">
              <span className="navbar__brand-name">{restaurantConfig.name}</span>
              <span className="navbar__brand-loc">Holambra · SP</span>
            </span>
          </div>
          <button
            type="button"
            className="navbar__toggle"
            aria-label="Fechar menu"
            onClick={() => setDrawerOpen(false)}
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="mobile-drawer__nav" aria-label="Menu mobile">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              onClick={() => setDrawerOpen(false)}
            >
              <span>{item.label}</span>
              <span className="mobile-drawer__num">{item.num}</span>
            </a>
          ))}
        </nav>

        <div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary"
            style={{ width: '100%' }}
            onClick={() => setDrawerOpen(false)}
          >
            Falar via WhatsApp
          </a>
        </div>
      </div>
    </>
  );
};
