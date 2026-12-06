/**
 * @OnlyCurrentDoc
 * Хранилище голосов для страницы «Новогодний евротур».
 *
 * Установка:
 * 1. Создайте Google Таблицу.
 * 2. «Расширения» → «Apps Script», замените весь код этим файлом, сохраните.
 * 3. «Начать развертывание» → «Новое развертывание» → тип «Веб-приложение».
 *    Запуск от имени: «Я». У кого есть доступ: «Все».
 * 4. Разрешите доступ. Google покажет «Приложение не проверено» — это нормально
 *    для своего скрипта: «Дополнительно» → «Перейти к проекту (небезопасно)» → «Разрешить».
 *    Скрипту нужен доступ только к этой таблице (@OnlyCurrentDoc).
 * 5. Скопируйте URL веб-приложения (заканчивается на /exec).
 *
 * Голоса пишутся на лист «votes»: имя | место | реакция | время.
 */

const SHEET_NAME = 'votes';
const REACTIONS = ['love', 'maybe'];

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['name', 'location', 'reaction', 'updated']);
    sh.setFrozenRows(1);
  }
  return sh;
}

// Не даём строкам из браузера стать формулами в таблице
function clean_(value, maxLength) {
  const s = String(value || '').trim().slice(0, maxLength);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function readAll_(sh) {
  const rows = sh.getDataRange().getValues();
  rows.shift();
  return rows
    .filter((r) => r[0] && r[1] && REACTIONS.indexOf(String(r[2])) !== -1)
    .map((r) => ({ name: String(r[0]).replace(/^'/, ''), location: String(r[1]), reaction: String(r[2]) }));
}

function saveVote_(sh, name, location, reaction) {
  const rows = sh.getDataRange().getValues();
  const key = name.toLowerCase();
  let rowIndex = -1;
  for (let i = 1; i < rows.length; i++) {
    const rowName = String(rows[i][0]).replace(/^'/, '').trim().toLowerCase();
    if (rowName === key.replace(/^'/, '') && String(rows[i][1]) === location) {
      rowIndex = i + 1;
      break;
    }
  }
  if (reaction) {
    const values = [[name, location, reaction, new Date()]];
    if (rowIndex > 0) sh.getRange(rowIndex, 1, 1, 4).setValues(values);
    else sh.appendRow(values[0]);
  } else if (rowIndex > 0) {
    sh.deleteRow(rowIndex);
  }
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  const sh = getSheet_();

  if (p.action === 'vote') {
    const name = clean_(p.name, 40);
    const location = clean_(p.location, 60);
    const reaction = REACTIONS.indexOf(p.reaction) !== -1 ? p.reaction : '';
    if (name && location) {
      const lock = LockService.getScriptLock();
      lock.waitLock(10000);
      try {
        saveVote_(sh, name, location, reaction);
      } finally {
        lock.releaseLock();
      }
    }
  }

  return ContentService.createTextOutput(JSON.stringify({ ok: true, votes: readAll_(sh) })).setMimeType(
    ContentService.MimeType.JSON
  );
}
