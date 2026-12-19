import { useState } from 'react';
import { ChevronDown, Dices, Gift, Heart, Lock, Mail } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DYNAMICS_LIST, type DynamicItem } from '../data/eventData';

function renderDynamicIcon(icon: DynamicItem['icon']) {
  switch (icon) {
    case 'heart':
      return <Heart size={20} />;
    case 'mail':
      return <Mail size={20} />;
    case 'dice':
      return <Dices size={20} />;
    case 'lock':
      return <Lock size={20} />;
    case 'gift':
      return <Gift size={20} />;
  }
}

export function DynamicsAccordion() {
  const [openId, setOpenId] = useState<string>('lingerie');

  return (
    <section className="section section--sand" id="dinamicas">
      <div className="container container--narrow">
        <div className="section-header">
          <p className="eyebrow">Atrações & brincadeiras</p>
          <h2 className="section-title">Jogos e dinâmicas da despedida</h2>
          <p className="section-subtitle">
            Toque em cada cartão para ver como vai funcionar — algumas surpresas ficam guardadas
            para o dia.
          </p>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="accordion-list">
          {DYNAMICS_LIST.map((item) => {
            const isOpen = openId === item.id;
            return (
              <article
                key={item.id}
                className={`accordion-card ${isOpen ? 'accordion-card--open' : ''} ${
                  item.isAdult ? 'accordion-card--adult' : ''
                }`}
              >
                <button
                  type="button"
                  className="accordion-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <div className="accordion-icon" aria-hidden="true">
                    {renderDynamicIcon(item.icon)}
                  </div>
                  <div className="accordion-head">
                    <div className="accordion-title-row">
                      <span className="accordion-title">{item.title}</span>
                      <span className={`badge ${item.isAdult ? 'badge--adult' : 'badge--sage'}`}>
                        {item.tag}
                      </span>
                    </div>
                    <p className="accordion-summary">{item.summary}</p>
                  </div>
                  <ChevronDown
                    size={20}
                    className={`accordion-chevron ${isOpen ? 'accordion-chevron--open' : ''}`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div className="accordion-panel-inner">
                        <ul className="accordion-bullets">
                          {item.details.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                        {item.highlight && <div className="accordion-highlight">{item.highlight}</div>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
