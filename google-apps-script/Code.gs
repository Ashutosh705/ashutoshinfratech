/**
 * Google Apps Script — Ashutosh Infra & Tech Solutions Inquiry Logger
 *
 * Setup Instructions:
 * 1. Open Google Sheets (https://sheets.google.com) and create a new spreadsheet
 *    named "Ashutosh Infra & Tech - Website Inquiries".
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any default code and paste this entire file, then click Save.
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Description: Website Inquiry Form Logger
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Click Deploy, authorize access on your Google account, and copy the Web App URL
 *    (looks like: https://script.google.com/macros/s/AKfy.../exec).
 * 6. Paste that URL into `googleSheetsWebhookUrl` inside `assets/js/main.js`.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];

    // Initialize headers automatically on first submission
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp (IST)',
        'Full Name',
        'Organization / Department',
        'Phone Number',
        'Service Required',
        'Message / Project Scope',
        'Page Source'
      ]);
      var headerRange = sheet.getRange(1, 1, 1, 7);
      headerRange.setFontWeight('bold');
      headerRange.setBackground('#0F172A');
      headerRange.setFontColor('#FFFFFF');
      sheet.setFrozenRows(1);
    }

    var data = {};
    if (e && e.parameter && (e.parameter.name || e.parameter.phone || e.parameter.message)) {
      data = e.parameter;
    } else if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    }

    var timestamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');

    sheet.appendRow([
      timestamp,
      data.name || '',
      data.organization || '',
      data.phone || '',
      data.service || '',
      data.message || '',
      data.source || 'Website Form'
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService
    .createTextOutput('Ashutosh Infra & Tech Inquiry Webhook is active.')
    .setMimeType(ContentService.MimeType.TEXT);
}
