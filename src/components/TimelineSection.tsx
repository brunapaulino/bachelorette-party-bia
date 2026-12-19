import { Coffee, Flame, Music, Sparkles, Sun, Utensils, Waves } from 'lucide-react';
import { motion } from 'framer-motion';
import { EVENT_META, WEEKEND_TIMELINE, type TimelineItem } from '../data/eventData';

function renderIcon(icon: TimelineItem['icon']) {
  switch (icon) {
    case 'sun':
      return <Sun size={18} />;
    case 'waves':
      return <Waves size={18} />;
    case 'utensils':
      return <Utensils size={18} />;
    case 'sparkles':
      return <Sparkles size={18} />;
    case 'flame':
      return <Flame size={18} />;
    case 'coffee':
      return <Coffee size={18} />;
  }
}

export function TimelineSection() {
  return (
    <section className="section" id="programacao">
      <div className="container container--narrow">
        <div className="section-header">
          <p className="eyebrow">Roteiro do encontro</p>
          <h2 className="section-title">De 24 a 25 de janeiro</h2>
          <p className="section-subtitle">
            Começamos no domingo às 10h00 e seguimos sem pressa — quem quiser pode ficar para
            dormir e encerrar na manhã de segunda-feira.
          </p>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="timeline">
          {WEEKEND_TIMELINE.map((item, idx) => (
            <motion.div
              key={item.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div className="timeline-icon" aria-hidden="true">
                {renderIcon(item.icon)}
              </div>
              <div className="timeline-body">
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  <span className="timeline-time">· {item.timeLabel}</span>
                </div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="music-strip">
          <p className="music-strip__title">
            <Music size={18} />
            Trilha sonora oficial (curadoria da organizadora)
          </p>
          <div className="music-chips">
            {EVENT_META.musicEras.map((era) => (
              <span key={era} className="badge badge--gold">
                {era}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
