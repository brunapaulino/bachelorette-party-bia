import { useState } from 'react';
import { Check, Copy, Wine } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PixContributionProps {
  onNotify: (msg: string) => void;
}

export function PixContribution({ onNotify }: PixContributionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.pixKey);
      setCopied(true);
      onNotify('Chave Pix copiada!');
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = SITE_CONFIG.pixKey;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      onNotify('Chave Pix copiada!');
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section className="section" id="contribuicao">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Comes, bebes & organização</p>
          <h2 className="section-title">O que está incluso</h2>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="pix-grid">
          <div className="editorial-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--sage-deep)' }}>
              <Wine size={22} />
              <h3 className="timeline-title" style={{ margin: 0 }}>
                Comes & Bebes
              </h3>
            </div>
            <p className="section-subtitle" style={{ marginTop: 12 }}>
              Ofereceremos comes e bebes para toda a turma durante a despedida, usando toda a
              estrutura equipada do salão de 72 m².
            </p>
            <p className="section-subtitle" style={{ marginTop: 10 }}>
              Caso deseje, <strong>fique totalmente à vontade</strong> para levar sua bebida
              preferida ou algum prato especial para compartilhar.
            </p>
            <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge--sage">2 geladeiras + freezer</span>
              <span className="badge badge--sage">Churrasqueira</span>
              <span className="badge badge--gold">Dress code confortável</span>
            </div>
          </div>

          <div className="editorial-card">
            <p className="eyebrow" style={{ marginBottom: 4 }}>
              Contribuição individual
            </p>
            <p className="pix-price">{SITE_CONFIG.ticketValueFormatted}</p>
            <p className="section-subtitle">
              por convidada · confirme pagamento e presença até{' '}
              <strong>{SITE_CONFIG.rsvpDeadlineLabel}</strong>
            </p>

            <div className="pix-details">
              <div className="pix-row">
                <span className="pix-row__label">Chave Pix ({SITE_CONFIG.pixKeyLabel})</span>
                <span className="pix-row__value">{SITE_CONFIG.pixKey}</span>
              </div>
              <div className="pix-row">
                <span className="pix-row__label">Titular</span>
                <span className="pix-row__value">{SITE_CONFIG.pixHolder}</span>
              </div>
              <div className="pix-row">
                <span className="pix-row__label">Banco</span>
                <span className="pix-row__value">{SITE_CONFIG.pixBank}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn--primary btn--full"
              onClick={handleCopyPix}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Chave Pix copiada!' : 'Copiar chave Pix'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
