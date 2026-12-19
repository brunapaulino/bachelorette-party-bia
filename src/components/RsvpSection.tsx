import { useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface RsvpFormState {
  name: string;
  overnight: 'Sim' | 'Não';
  dietary: string;
}

interface RsvpSectionProps {
  onNotify: (msg: string) => void;
}

function buildWhatsappUrl(form: RsvpFormState): string {
  const lines = [
    'Olá, Bruna! Quero confirmar minha presença na Despedida de Solteira da Bianca (23 e 24/01/2027) ✨',
    '',
    `Nome: ${form.name.trim()}`,
    `Vai passar a noite? ${form.overnight === 'Sim' ? 'Sim, vou dormir lá' : 'Não, volto no mesmo dia'}`,
    `Restrição alimentar: ${form.dietary.trim() || 'Nenhuma'}`,
  ];
  return `https://wa.me/${SITE_CONFIG.organizerWhatsappDigits}?text=${encodeURIComponent(
    lines.join('\n'),
  )}`;
}

export function RsvpSection({ onNotify }: RsvpSectionProps) {
  const [form, setForm] = useState<RsvpFormState>({
    name: '',
    overnight: 'Sim',
    dietary: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [savedToSheets, setSavedToSheets] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (form.name.trim().length < 2) {
      setErrorMsg('Por favor, informe seu nome para confirmar a presença.');
      return;
    }

    setSubmitting(true);
    let sentToSheet = false;

    if (SITE_CONFIG.sheetsWebAppUrl) {
      try {
        await fetch(SITE_CONFIG.sheetsWebAppUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            overnight: form.overnight,
            dietary: form.dietary.trim() || 'Nenhuma',
            submittedAt: new Date().toISOString(),
          }),
        });
        sentToSheet = true;
      } catch {
        sentToSheet = false;
      }
    }

    setSavedToSheets(sentToSheet);
    setSubmitted(true);
    setSubmitting(false);
    onNotify(
      sentToSheet
        ? 'Presença registrada na lista!'
        : 'Tudo pronto! Envie pelo WhatsApp para finalizar.',
    );
  };

  const whatsappUrl = buildWhatsappUrl(form);

  return (
    <section className="section" id="rsvp">
      <div className="container container--narrow">
        <div className="section-header">
          <p className="eyebrow">Confirmação de presença</p>
          <h2 className="section-title">RSVP até {SITE_CONFIG.rsvpDeadlineLabel}</h2>
          <p className="section-subtitle">
            Preencha rapidinho abaixo para organizarmos o pernoite e os comes & bebes com todo
            carinho.
          </p>
          <div className="ornament-divider" aria-hidden="true">✦</div>
        </div>

        <div className="editorial-card">
          {!submitted ? (
            <form className="rsvp-form" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="rsvp-name" className="field-label">
                  Seu nome completo *
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  className="field-input"
                  placeholder="Ex.: Mariana Silva"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </div>

              <div>
                <span className="field-label">Vai passar a noite na chácara? *</span>
                <div className="radio-pair">
                  <label
                    className={`radio-pill ${form.overnight === 'Sim' ? 'radio-pill--active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="overnight"
                      value="Sim"
                      checked={form.overnight === 'Sim'}
                      onChange={() => setForm((prev) => ({ ...prev, overnight: 'Sim' }))}
                    />
                    Sim, vou dormir lá (23→24/01)
                  </label>
                  <label
                    className={`radio-pill ${form.overnight === 'Não' ? 'radio-pill--active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="overnight"
                      value="Não"
                      checked={form.overnight === 'Não'}
                      onChange={() => setForm((prev) => ({ ...prev, overnight: 'Não' }))}
                    />
                    Não, volto no mesmo dia
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-dietary" className="field-label">
                  Alguma restrição alimentar? (opcional)
                </label>
                <textarea
                  id="rsvp-dietary"
                  className="field-textarea"
                  placeholder="Ex.: vegana, vegetariana, sem glúten, sem lactose, alergias ou nenhuma"
                  value={form.dietary}
                  onChange={(e) => setForm((prev) => ({ ...prev, dietary: e.target.value }))}
                />
              </div>

              {errorMsg && (
                <p style={{ margin: 0, color: 'var(--adult-text)', fontSize: '0.88rem', fontWeight: 600 }}>
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="btn btn--primary btn--full"
                disabled={submitting}
              >
                <Send size={18} />
                {submitting ? 'Enviando confirmação...' : 'Confirmar presença'}
              </button>

              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--ink-muted)', textAlign: 'center' }}>
                Dúvidas? Fale com a organizadora {SITE_CONFIG.organizerName} no WhatsApp{' '}
                <strong>{SITE_CONFIG.organizerWhatsappDisplay}</strong>.
              </p>
            </form>
          ) : (
            <div className="rsvp-feedback">
              <CheckCircle2 size={36} color="#3F4D40" style={{ margin: '0 auto' }} />
              <h3 className="rsvp-feedback__title">Presença quase garantida, {form.name.trim()}!</h3>
              <p style={{ margin: '0 auto 18px', maxWidth: 460, color: 'var(--ink-secondary)', fontSize: '0.94rem' }}>
                {savedToSheets
                  ? 'Seus dados foram salvos na planilha da despedida. Se quiser, mande também a mensagem pronta no WhatsApp da Bruna (ótimo para enviar o comprovante do Pix).'
                  : 'Clique no botão abaixo para enviar sua confirmação pronta direto no WhatsApp da Bruna (e já aproveitar para enviar o comprovante do Pix, se quiser).'}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary btn--full"
                >
                  <MessageCircle size={18} />
                  Enviar confirmação no WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn--ghost btn--full"
                  onClick={() => setSubmitted(false)}
                >
                  Alterar resposta
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
