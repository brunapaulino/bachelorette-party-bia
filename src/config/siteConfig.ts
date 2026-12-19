/**
 * Configurações centrais do site da Despedida de Solteira da Bianca.
 * Altere aqui o link do Google Apps Script quando criar sua planilha.
 */
export const SITE_CONFIG = {
  // URL do Web App publicado no Google Apps Script (deixe vazio "" para usar apenas confirmação via WhatsApp)
  sheetsWebAppUrl: '' as string,

  // WhatsApp da organizadora (formato internacional: 55 + DDD + número)
  organizerName: 'Bruna Rodrigues Paulino',
  organizerWhatsappDigits: '5511945368403',
  organizerWhatsappDisplay: '(11) 94536-8403',

  // Datas oficiais (Horário de Brasília, UTC-3)
  eventStartIso: '2027-01-23T10:00:00-03:00',
  eventStartUtcIcs: '20270123T130000Z',
  eventEndUtcIcs: '20270124T130000Z',
  rsvpDeadlineIso: '2027-01-18T23:59:59-03:00',
  rsvpDeadlineLabel: '18 de janeiro de 2027',

  // Contribuição / Pix
  ticketValueFormatted: 'R$ 85,00',
  pixKey: '44533773800',
  pixKeyLabel: 'CPF',
  pixHolder: 'Bruna Rodrigues Paulino',
  pixBank: 'Itaú',
} as const;
