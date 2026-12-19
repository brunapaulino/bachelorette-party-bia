import { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import { downloadIcsFile } from '../utils/calendar';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(SITE_CONFIG.eventStartIso).getTime();
  const diff = target - Date.now();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, reached: false };
}

function pad(num: number): string {
  return String(num).padStart(2, '0');
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="section section--compact" id="contagem" aria-label="Contagem regressiva">
      <div className="container container--narrow">
        <motion.div
          className="editorial-card countdown-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <p className="eyebrow">Falta pouco para o brinde</p>
          <h2 className="section-title" style={{ marginBottom: 4 }}>
            {timeLeft.reached ? 'Chegou o grande dia!' : 'Contagem regressiva'}
          </h2>
          <p className="section-subtitle">
            23 de janeiro de 2027 · às 10h00 (horário de Brasília)
          </p>

          {!timeLeft.reached && (
            <div className="countdown-grid" role="timer" aria-live="off">
              <div className="countdown-unit">
                <span className="countdown-unit__value">{pad(timeLeft.days)}</span>
                <span className="countdown-unit__label">Dias</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-unit__value">{pad(timeLeft.hours)}</span>
                <span className="countdown-unit__label">Horas</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-unit__value">{pad(timeLeft.minutes)}</span>
                <span className="countdown-unit__label">Min</span>
              </div>
              <div className="countdown-unit">
                <span className="countdown-unit__value">{pad(timeLeft.seconds)}</span>
                <span className="countdown-unit__label">Seg</span>
              </div>
            </div>
          )}

          <div className="countdown-actions">
            <button type="button" className="btn btn--secondary" onClick={downloadIcsFile}>
              <CalendarPlus size={18} />
              Adicionar à agenda (.ics)
            </button>
            <p className="countdown-deadline">
              Confirme sua presença até <strong>{SITE_CONFIG.rsvpDeadlineLabel}</strong>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
