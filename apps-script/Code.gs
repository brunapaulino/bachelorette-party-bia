/**
 * Google Apps Script — Salva as confirmações (RSVP) direto no Google Sheets.
 *
 * COMO USAR:
 * 1. Crie uma planilha no Google Sheets e dê o nome "RSVP - Despedida da Bianca".
 * 2. Na primeira linha da aba "Sheet1" (ou "Página1"), crie os cabeçalhos:
 *    A1: Data/Hora | B1: Nome | C1: Vai passar a noite? | D1: Restrição alimentar
 * 3. Vá em Extensões > Apps Script, apague o código padrão e cole este arquivo.
 * 4. Clique em Implantar > Nova implantação > Tipo: "App da Web".
 *    - Executar como: "Eu"
 *    - Quem pode acessar: "Qualquer pessoa"
 * 5. Autorize e copie a URL do App da Web gerada.
 * 6. Cole essa URL em src/config/siteConfig.ts no campo `sheetsWebAppUrl`.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents);

    var timestamp = Utilities.formatDate(
      new Date(),
      'America/Sao_Paulo',
      'dd/MM/yyyy HH:mm:ss'
    );

    sheet.appendRow([
      timestamp,
      data.name || '',
      data.overnight || '',
      data.dietary || 'Nenhuma',
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput('Endpoint de RSVP ativo — Despedida de Solteira da Bianca.')
    .setMimeType(ContentService.MimeType.TEXT);
}
