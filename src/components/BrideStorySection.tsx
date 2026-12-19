import { motion } from 'framer-motion';
import { EVENT_META } from '../data/eventData';
import { SmartImage } from './SmartImage';

export function BrideStorySection() {
  const { ruins, highland, party } = EVENT_META.storyImages;

  return (
    <section className="section section--sand" id="noiva">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">A homenageada</p>
          <h2 className="section-title">Futura Sra. Birais</h2>
          <p className="section-subtitle">
            Um brinde à história da Bianca antes do grande sim — com um toque clássico das terras
            escocesas que ela tanto ama.
          </p>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="story-grid">
          <motion.figure
            style={{ margin: 0 }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="story-main-arch">
              <div className="story-main-arch__inner">
                <SmartImage
                  src={ruins.src}
                  alt={ruins.alt}
                  fallbackTitle="Bianca & Bruno nas ruínas"
                />
              </div>
            </div>
            <figcaption className="album-card__caption">{ruins.caption}</figcaption>
          </motion.figure>

          <div className="story-side-cards">
            <motion.figure
              className="album-card"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="album-card__media album-card__media--highland">
                <SmartImage
                  src={highland.src}
                  alt={highland.alt}
                  fallbackTitle="Bianca na Escócia"
                />
              </div>
              <figcaption className="album-card__caption">{highland.caption}</figcaption>
            </motion.figure>

            <motion.figure
              className="album-card album-card--polaroid"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14 }}
            >
              <div className="album-card__media album-card__media--party">
                <SmartImage
                  src={party.src}
                  alt={party.alt}
                  fallbackTitle="Bianca & Bruno"
                />
              </div>
              <figcaption className="album-card__caption">{party.caption}</figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
