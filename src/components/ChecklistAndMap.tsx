import { useEffect, useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import { EVENT_META, PACKING_CHECKLIST } from '../data/eventData';

const STORAGE_KEY = 'despedida-bianca-checklist-v1';

interface ChecklistAndMapProps {
  onNotify: (msg: string) => void;
}

export function ChecklistAndMap({ onNotify }: ChecklistAndMapProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignora erro de acesso ao localStorage
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignora erro de gravação
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_META.fullAddress);
      onNotify('Endereço copiado!');
    } catch {
      onNotify('Copie o endereço: ' + EVENT_META.fullAddress);
    }
  };

  const progressPct = Math.round((checkedIds.length / PACKING_CHECKLIST.length) * 100);

  return (
    <section className="section section--sand" id="guia">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Guia prático</p>
          <h2 className="section-title">O que levar & como chegar</h2>
          <p className="section-subtitle">
            Sua lista fica salva automaticamente neste celular para ir marcando tudo antes de sair.
          </p>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="practical-grid">
          <div className="editorial-card">
            <div className="progress-header">
              <span>
                <strong>{checkedIds.length}</strong> de {PACKING_CHECKLIST.length} itens na mala (
                {progressPct}%)
              </span>
              {checkedIds.length > 0 && (
                <button
                  type="button"
                  className="reset-link"
                  onClick={() => setCheckedIds([])}
                >
                  Limpar lista
                </button>
              )}
            </div>

            <div className="progress-bar" aria-hidden="true">
              <div className="progress-bar__fill" style={{ width: `${progressPct}%` }} />
            </div>

            <div className="checklist">
              {PACKING_CHECKLIST.map((item) => {
                const done = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`checklist-item ${done ? 'checklist-item--done' : ''}`}
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={done}
                  >
                    <span className="checklist-box" aria-hidden="true">
                      {done && <Check size={14} strokeWidth={3} />}
                    </span>
                    <span className="checklist-text">
                      <span className="checklist-label">{item.label}</span>
                      <span className="checklist-hint">{item.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="editorial-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--sage-deep)' }}>
              <MapPin size={22} />
              <h3 className="timeline-title" style={{ margin: 0 }}>
                {EVENT_META.venueName}
              </h3>
            </div>

            <div className="map-address-box">
              <p style={{ margin: 0, fontWeight: 600 }}>{EVENT_META.streetAddress}</p>
              <p style={{ margin: '4px 0 0', color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
                {EVENT_META.cityStateZip}
              </p>
              <p style={{ margin: '10px 0 0', color: 'var(--gold-text)', fontSize: '0.84rem' }}>
                Estacionamento interno para 14 veículos · fácil acesso próximo à rodovia.
              </p>
            </div>

            <div className="map-actions">
              <a
                href={EVENT_META.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                style={{ flex: 1 }}
              >
                <MapPin size={18} />
                Google Maps
              </a>
              <a
                href={EVENT_META.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
                style={{ flex: 1 }}
              >
                <Navigation size={18} />
                Waze
              </a>
              <button
                type="button"
                className="btn btn--ghost btn--full"
                onClick={handleCopyAddress}
              >
                <Copy size={17} />
                Copiar endereço completo
              </button>
            </div>

            <div className="sound-notice" style={{ marginTop: 18 }}>
              <span>
                <strong>Dress code:</strong> {EVENT_META.dressCode}. E lembrete carinhoso: não
                levar crianças (teremos dinâmica <strong>+18</strong>).
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
