import { useRef, useState, type TouchEvent } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Instagram,
  Volume2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHACARA_GALLERY, EVENT_META, VENUE_AMENITIES, VENUE_SPECS } from '../data/eventData';
import { SmartImage } from './SmartImage';

export function VenueGallery() {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = CHACARA_GALLERY.length;
  const active = CHACARA_GALLERY[index];

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) goPrev();
    if (delta < -45) goNext();
    touchStartX.current = null;
  };

  return (
    <section className="section section--sand" id="chacara">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">O cenário do encontro</p>
          <h2 className="section-title">{EVENT_META.venueName}</h2>
          <p className="section-subtitle">
            Um refúgio verde de 3.200 m² em Ribeirão Pires, de fácil acesso pela rodovia, com
            piscinas, lagos, fogueira e salão de jogos completos.
          </p>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="gallery-stage">
          <div
            className="gallery-viewport"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.28 }}
                style={{ width: '100%', height: '100%' }}
              >
                <SmartImage
                  src={active.src}
                  alt={active.alt}
                  fallbackTitle={active.title}
                  className="gallery-image"
                  objectPosition={active.objectPosition}
                  onClick={() => setLightboxOpen(true)}
                />
              </motion.div>
            </AnimatePresence>

            <span className="gallery-counter">
              {index + 1} / {total}
            </span>

            <button
              type="button"
              className="gallery-nav-btn gallery-nav-btn--prev"
              aria-label="Foto anterior"
              onClick={goPrev}
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="gallery-nav-btn gallery-nav-btn--next"
              aria-label="Próxima foto"
              onClick={goNext}
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div className="gallery-caption-bar">
            <h3 className="gallery-caption-title">{active.title}</h3>
            <p className="gallery-caption-text">{active.caption}</p>
          </div>
        </div>

        <div className="gallery-thumbs" role="tablist" aria-label="Miniaturas da chácara">
          {CHACARA_GALLERY.map((item, itemIdx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={itemIdx === index}
              aria-label={`Ver foto: ${item.title}`}
              className={`gallery-thumb ${itemIdx === index ? 'gallery-thumb--active' : ''}`}
              onClick={() => setIndex(itemIdx)}
            >
              <SmartImage src={item.src} alt={item.alt} fallbackTitle={`${itemIdx + 1}`} />
            </button>
          ))}
        </div>

        <div className="specs-grid">
          {VENUE_SPECS.map((spec) => (
            <div key={spec.label} className="spec-box">
              <div className="spec-box__value">{spec.value}</div>
              <div className="spec-box__label">{spec.label}</div>
            </div>
          ))}
        </div>

        <div className="amenities-grid">
          {VENUE_AMENITIES.map((amenity) => (
            <div key={amenity.id} className="amenity-item">
              <CheckCircle2 size={18} />
              <span>{amenity.label}</span>
            </div>
          ))}
        </div>

        <div className="sound-notice">
          <Volume2 size={20} />
          <span>
            <strong>Convivência no condomínio:</strong> a chácara já conta com caixas de som
            instaladas no salão de festas e no salão de jogos. Como fica em condomínio de chácaras,
            manteremos o volume moderado para curtir sem incomodar a vizinhança.
          </span>
        </div>

        <div className="venue-links">
          <a
            href={EVENT_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            <Instagram size={18} />
            Instagram @oficial_chacaracaracol
          </a>
          <a
            href={EVENT_META.airbnbUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--ghost"
          >
            <ExternalLink size={18} />
            Ver anúncio completo no Airbnb
          </a>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            className="lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Fechar foto ampliada"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={22} />
            </button>
            <img
              src={active.src}
              alt={active.alt}
              className="lightbox-img"
              onClick={(e) => e.stopPropagation()}
            />
            <p className="lightbox-caption">
              <strong>{active.title}:</strong> {active.caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
