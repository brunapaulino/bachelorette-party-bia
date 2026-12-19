import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AlertCircle, Calendar, Check, MapPin } from 'lucide-react';
import { EVENT_META } from './data/eventData';
import { SITE_CONFIG } from './config/siteConfig';
import { SmartImage } from './components/SmartImage';
import { CountdownSection } from './components/CountdownSection';
import { VenueGallery } from './components/VenueGallery';
import { TimelineSection } from './components/TimelineSection';
import { DynamicsAccordion } from './components/DynamicsAccordion';
import { PixContribution } from './components/PixContribution';
import { ChecklistAndMap } from './components/ChecklistAndMap';
import { RsvpSection } from './components/RsvpSection';
import { BrideStorySection } from './components/BrideStorySection';

export default function App() {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
  };

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(id);
  }, [toast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="page-shell">
        <header className="topbar">
          <div className="topbar__inner">
            <a href="#topo" className="topbar__brand">
              Futura Sra. Birais
            </a>
            <nav className="topbar__nav" aria-label="Navegação principal">
              <a href="#chacara" className="topbar__link">
                A Chácara
              </a>
              <a href="#programacao" className="topbar__link">
                Roteiro
              </a>
              <a href="#dinamicas" className="topbar__link">
                Dinâmicas
              </a>
              <a href="#guia" className="topbar__link">
                O que levar
              </a>
            </nav>
            <a href="#rsvp" className="topbar__cta">
              Confirmar
            </a>
          </div>
        </header>

        <main id="topo">
          <section className="hero">
            <div className="hero__grid">
              <motion.div
                className="hero__content"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <p className="hero__eyebrow">{EVENT_META.eyebrow}</p>
                <h1 className="hero__script">{EVENT_META.title}</h1>
                <p className="hero__subtitle">{EVENT_META.subtitle}</p>

                <div className="hero__meta-strip">
                  <span className="badge badge--sage">
                    <Calendar size={14} />
                    {EVENT_META.dateRangeShort}
                  </span>
                  <span className="badge badge--gold">
                    <MapPin size={14} />
                    {EVENT_META.venueName}
                  </span>
                </div>

                <p className="hero__lead">
                  {EVENT_META.dateHeroLabel}, em Ribeirão Pires. {EVENT_META.overnightLabel}, com
                  piscina, jogos, fogueira e muita risada para celebrar a Bianca.
                </p>

                <div className="hero__actions">
                  <a href="#rsvp" className="btn btn--primary">
                    Confirmar presença até 18/01
                  </a>
                  <a href="#chacara" className="btn btn--secondary">
                    Conhecer a chácara
                  </a>
                </div>

                <p className="hero__adult-note">
                  <AlertCircle size={15} />
                  Evento exclusivo para adultas (+18) — pedimos para não levar crianças.
                </p>
              </motion.div>

              <motion.div
                className="hero__arch-wrap"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.1 }}
              >
                <div className="hero__arch-inner">
                  <SmartImage
                    src={EVENT_META.heroImage.src}
                    alt={EVENT_META.heroImage.alt}
                    fallbackTitle="Bianca — Noiva"
                    className="hero__arch-img"
                    loading="eager"
                  />
                </div>
              </motion.div>
            </div>
          </section>

          <CountdownSection />
          <VenueGallery />
          <TimelineSection />
          <DynamicsAccordion />
          <PixContribution onNotify={showToast} />
          <ChecklistAndMap onNotify={showToast} />
          <RsvpSection onNotify={showToast} />
          <BrideStorySection />
        </main>

        <footer className="footer">
          <p className="footer__script">{EVENT_META.signature}</p>
          <p className="footer__text">
            Esperamos você nos dias {EVENT_META.dateRangeShort} na {EVENT_META.venueName}.
            Organização: {SITE_CONFIG.organizerName} · WhatsApp{' '}
            {SITE_CONFIG.organizerWhatsappDisplay}.
          </p>
        </footer>

        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast"
              role="status"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 18 }}
            >
              <Check size={16} />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
