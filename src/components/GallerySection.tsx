import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_FILTERS, GALLERY_ITEMS, GalleryFilter } from '../data/galleryData';
import { OptimizedImage } from './OptimizedImage';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const GallerySection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<GalleryFilter>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'todos'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="galeria" className="gallery section-padding">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="gallery__top">
          <div>
            <span className="overline">Galeria</span>
            <h2 className="display-title" style={{ fontSize: 'var(--text-2xl)', marginTop: '0.85rem' }}>
              Atmosfera, mesa e detalhes.
            </h2>
          </div>

          <div className="gallery__filters" role="group" aria-label="Filtrar galeria">
            {GALLERY_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`menu-tab ${filter === f.id ? 'menu-tab--active' : ''}`}
                onClick={() => {
                  setFilter(f.id);
                  setLightboxIndex(null);
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery__grid">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile gallery-tile--${item.layoutSpan}`}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Ampliar fotografia: ${item.title}`}
            >
              <OptimizedImage
                src={item.image}
                alt={item.title}
                className="gallery-tile__img"
              />
              <div className="gallery-tile__overlay">
                <span className="gallery-tile__tag">{item.categoryLabel}</span>
                <h3 className="gallery-tile__title">{item.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox__close"
              aria-label="Fechar visualização"
              onClick={() => setLightboxIndex(null)}
            >
              <X size={20} strokeWidth={1.5} />
            </button>

            <div className="lightbox__media">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="lightbox__img"
              />
            </div>

            <div className="lightbox__footer">
              <div>
                <span className="gallery-tile__tag">{activePhoto.categoryLabel}</span>
                <h3 className="gallery-tile__title">{activePhoto.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(241, 235, 221, 0.75)' }}>
                  {activePhoto.caption}
                </p>
              </div>

              {visibleItems.length > 1 && (
                <div className="lightbox__nav">
                  <button
                    type="button"
                    className="lightbox__nav-btn"
                    aria-label="Imagem anterior"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                  >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    className="lightbox__nav-btn"
                    aria-label="Próxima imagem"
                    onClick={() =>
                      setLightboxIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % visibleItems.length
                      )
                    }
                  >
                    <ChevronRight size={18} strokeWidth={1.5} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
