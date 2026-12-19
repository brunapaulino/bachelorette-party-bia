import { motion } from 'framer-motion';
import { EVENT_META } from '../data/eventData';
import { SmartImage } from './SmartImage';

export function BrideStorySection() {
  const { ruins, highland, party, celebration, celebration1, celebration2, celebration3 } =
    EVENT_META.storyImages;

  return (
    <section className="section section--sand" id="noiva">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">A homenageada &amp; Spirit Animal</p>
          <h2 className="section-title">Futura Sra. Birais</h2>
          <p className="section-subtitle">
            Com muito entusiasmo e alegria, vamos todas brindar ao novo capítulo da vida da Bianca antes do grande sim — e com direito a muitas risadas.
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
                  fallbackTitle="Friends"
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

            <motion.figure
              className="album-card"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="album-card__media album-card__media--celebration">
                <SmartImage
                  src={celebration.src}
                  alt={celebration.alt}
                  fallbackTitle="Friends"
                />
              </div>
              <figcaption className="album-card__caption">{celebration.caption}</figcaption>
            </motion.figure>

            <motion.figure
              className="album-card"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.26 }}
            >
              <div className="album-card__media album-card__media--celebration1">
                <SmartImage
                  src={celebration1.src}
                  alt={celebration1.alt}
                  fallbackTitle="Friends"
                />
              </div>
              <figcaption className="album-card__caption">{celebration1.caption}</figcaption>
            </motion.figure>

            <motion.figure
              className="album-card"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.32 }}
            >
              <div className="album-card__media album-card__media--celebration2">
                <SmartImage
                  src={celebration2.src}
                  alt={celebration2.alt}
                  fallbackTitle="Friends"
                />
              </div>
              <figcaption className="album-card__caption">{celebration2.caption}</figcaption>
            </motion.figure>

            <motion.figure
              className="album-card"
              style={{ margin: 0 }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.38 }}
            >
              <div className="album-card__media album-card__media--celebration3">
                <SmartImage
                  src={celebration3.src}
                  alt={celebration3.alt}
                  fallbackTitle="Friends"
                />
              </div>
              <figcaption className="album-card__caption">{celebration3.caption}</figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}