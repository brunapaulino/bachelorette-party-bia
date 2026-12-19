import { SITE_CONFIG } from '../config/siteConfig';
import { EVENT_META } from '../data/eventData';

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildIcsContent(): string {
  const nowUtc = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const description = [
    'Despedida de Solteira da Bianca — Futura Sra. Birais.',
    'Início: 23/01/2027 às 10h00 (opção de pernoite até a manhã de 24/01/2027).',
    'Dress code: roupas confortáveis + traje de banho (piscina).',
    'Chá de Lingerie (opcional): tamanho P/M.',
    'Evento exclusivo para adultas (+18) — não levar crianças.',
    `Valor: ${SITE_CONFIG.ticketValueFormatted} | Pix (${SITE_CONFIG.pixKeyLabel}): ${SITE_CONFIG.pixKey} (${SITE_CONFIG.pixHolder} - ${SITE_CONFIG.pixBank}).`,
    `Confirmar presença até ${SITE_CONFIG.rsvpDeadlineLabel}.`,
  ].join('\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Despedida da Bianca//Futura Sra Birais//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:despedida-bianca-20270124@futura-sra-birais`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${SITE_CONFIG.eventStartUtcIcs}`,
    `DTEND:${SITE_CONFIG.eventEndUtcIcs}`,
    `SUMMARY:${escapeIcsText('Despedida de Solteira da Bianca — Futura Sra. Birais')}`,
    `LOCATION:${escapeIcsText(`${EVENT_META.venueName} - ${EVENT_META.fullAddress}`)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'STATUS:CONFIRMED',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Amanhã é a Despedida de Solteira da Bianca!',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadIcsFile(): void {
  const ics = buildIcsContent();
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'despedida-de-solteira-bianca.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
