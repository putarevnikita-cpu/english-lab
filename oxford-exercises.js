/* Private workbook import. Pack text and responses live in this browser's IndexedDB. */
const OXFORD_PACK_LIMIT = 8 * 1024 * 1024;
let oxfordWorkbook = null;
let oxfordDrafts = new Map();
let oxfordDatabase;
let oxfordImporting = false;
let oxfordStorageError = '';
let oxfordWorkbookStatus = 'Загрузка локального набора…';

function oxfordPackString(value, limit, required = false) {
  return typeof value === 'string' && value.length <= limit && (!required || Boolean(value.trim()));
}

function oxfordValidateWorkbook(pack) {
  const validParts = parts => Array.isArray(parts) && parts.length >= 2 && parts.length <= 31 &&
    parts.every(part => oxfordPackString(part, 12000));
  const distinct = (list, key) => new Set(list.map(item => item[key])).size === list.length;
  const validItem = item => {
    if (!oxfordPlainRecord(item) || !oxfordPackString(item.number, 32, true) ||
        (item.text !== undefined && !oxfordPackString(item.text, 16000)) ||
        (item.parts !== undefined && !validParts(item.parts)) ||
        (item.omitted !== undefined && (!oxfordPackString(item.omitted, 400, true) || item.parts !== undefined))) return false;
    const fields = item.parts ? item.parts.length - 1 : 1;
    return item.key === undefined || (!item.omitted && Array.isArray(item.key) && item.key.length === fields &&
      item.key.every(values => values === null || (Array.isArray(values) && values.length > 0 && values.length <= 20 &&
        values.every(value => oxfordPackString(value, 2000, true)))));
  };
  const validExercise = exercise => oxfordPlainRecord(exercise) &&
    oxfordPackString(exercise.number, 12, true) && Number.isInteger(exercise.page) &&
    exercise.page > 0 && exercise.page <= 300 && oxfordPackString(exercise.instruction, 8000, true) &&
    (exercise.context === undefined || oxfordPackString(exercise.context, 24000)) &&
    (exercise.note === undefined || oxfordPackString(exercise.note, 1000)) &&
    (exercise.reviewed === undefined || typeof exercise.reviewed === 'boolean') &&
    Array.isArray(exercise.items) && exercise.items.length <= 120 && exercise.items.every(validItem) &&
    distinct(exercise.items, 'number');
  const validUnit = unit => oxfordPlainRecord(unit) && Boolean(oxfordBasicUnit(unit.unit)) &&
    Array.isArray(unit.exercises) && unit.exercises.length <= 30 && unit.exercises.every(validExercise) &&
    distinct(unit.exercises, 'number');
  if (!oxfordPlainRecord(pack) || pack.format !== 'english-lab-oxford-basic' || pack.version !== 1 ||
      !oxfordPackString(pack.id, 80, true) || !/^[a-zA-Z0-9_-]+$/.test(pack.id) ||
      !Array.isArray(pack.units) || !pack.units.length || pack.units.length > OXFORD_BASIC_UNITS.length ||
      !pack.units.every(validUnit) || !distinct(pack.units, 'unit')) {
    throw new Error('Набор не соответствует формату Oxford Basic для English Lab.');
  }
  return pack;
}

function oxfordOpenDatabase() {
  if (!oxfordDatabase) {
    oxfordDatabase = new Promise((resolve, reject) => {
      const request = indexedDB.open('english-lab-oxford-basic', 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore('workbook');
        request.result.createObjectStore('responses');
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    }).catch(error => {
      oxfordDatabase = null;
      throw error;
    });
  }
  return oxfordDatabase;
}

async function oxfordStoreRequest(storeName, mode, action) {
  const db = await oxfordOpenDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, mode);
    const request = action(transaction.objectStore(storeName));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error);
  });
}

async function oxfordReadDrafts(id) {
  return new Map(await oxfordStoreRequest('responses', 'readonly', store =>
    store.getAll(IDBKeyRange.bound([id], [id, []]))));
}

function oxfordActivateWorkbook(pack, drafts) {
  oxfordWorkbook = pack;
  oxfordDrafts = drafts;
  oxfordWorkbookStatus = pack ? 'Тем в локальном наборе: ' + pack.units.length + ' из ' + OXFORD_BASIC_UNITS.length : '';
  oxfordUpdateWorkbookPanel();
}

function oxfordUpdateWorkbookPanel() {
  const status = document.getElementById('oxford-import-status');
  const panel = document.getElementById('oxford-exercise-panel');
  if (status) status.textContent = oxfordWorkbookStatus;
  if (panel) panel.innerHTML = oxfordExercisesForUnit(oxfordBasicState().last);
}

async function oxfordLoadWorkbook() {
  try {
    const saved = await oxfordStoreRequest('workbook', 'readonly', store => store.get('active'));
    const pack = saved ? oxfordValidateWorkbook(saved) : null;
    const drafts = pack ? await oxfordReadDrafts(pack.id) : new Map();
    if (!oxfordImporting && !oxfordWorkbook) oxfordActivateWorkbook(pack, drafts);
  } catch {
    if (!oxfordImporting && !oxfordWorkbook) {
      oxfordWorkbookStatus = 'Не удалось прочитать локальный набор. Можно выбрать файл для повторного импорта.';
      oxfordUpdateWorkbookPanel();
    }
  }
}

async function oxfordImportWorkbook(input) {
  const [file] = input.files;
  if (!file || oxfordImporting) return;
  oxfordImporting = true;
  input.disabled = true;
  try {
    if (file.size > OXFORD_PACK_LIMIT) throw new Error('Максимальный размер файла — 8 МБ.');
    let json;
    try {
      json = JSON.parse(await file.text());
    } catch {
      throw new Error('Выбери JSON-файл набора Oxford Basic.');
    }
    const pack = oxfordValidateWorkbook(json);
    const drafts = await oxfordReadDrafts(pack.id);
    await oxfordStoreRequest('workbook', 'readwrite', store => store.put(pack, 'active'));
    oxfordStorageError = '';
    oxfordActivateWorkbook(pack, drafts);
  } catch (error) {
    const status = document.getElementById('oxford-import-status');
    if (status) status.textContent = error instanceof Error ? error.message : 'Не удалось сохранить набор в браузере.';
  } finally {
    oxfordImporting = false;
    input.disabled = false;
    input.value = '';
  }
}

function oxfordImportHtml() {
  return '<div class="oxford-import"><label for="oxford-import">Импортировать личный набор упражнений</label>' +
    '<input id="oxford-import" type="file" accept=".json,application/json" onchange="oxfordImportWorkbook(this)">' +
    '<p id="oxford-import-status" role="status">' + ce(oxfordWorkbookStatus) + '</p></div>';
}

function oxfordDraftKey(unit, exercise, item, field) {
  return JSON.stringify([unit, exercise.number, item.number, field]);
}

function oxfordInputHtml(unit, exercise, item, field, inline) {
  const draft = oxfordDraftKey(unit, exercise, item, field);
  const label = 'Упражнение ' + exercise.number + ', пункт ' + item.number +
    (item.parts && item.parts.length > 2 ? ', пропуск ' + (field + 1) : '');
  const attributes = ' data-oxford-answer="' + ce(draft) + '" aria-label="' + ce(label) +
    '" autocomplete="off" spellcheck="false" maxlength="2000" lang="en"';
  const value = ce(oxfordDrafts.get(draft) || '');
  return inline ? '<input type="text"' + attributes + ' value="' + value + '">' :
    '<textarea rows="2"' + attributes + '>' + value + '</textarea>';
}

function oxfordExerciseItemHtml(unit, exercise, item) {
  const prompt = item.parts ? item.parts.map((part, index) => ce(part) +
    (index < item.parts.length - 1 ? oxfordInputHtml(unit, exercise, item, index, true) : '')
  ).join('') : ce(item.text || '');
  return '<li><span class="oxford-item-number">' + ce(item.number) + '</span><div>' +
    '<div class="oxford-prompt" lang="en">' + prompt + '</div>' +
    (item.omitted ? '<p class="oxford-exercise-note">' + ce(item.omitted) + '</p>' :
      (item.parts ? '' : oxfordInputHtml(unit, exercise, item, 0, false))) +
    '<div class="oxford-feedback" role="status"></div></div></li>';
}

function oxfordExercisesForUnit(unit) {
  const title = '<h3>Упражнения учебника</h3>';
  if (!oxfordWorkbook) return title + '<p>Загрузи JSON-файл личного набора через импорт вверху.</p>';
  const content = oxfordWorkbook.units.find(entry => entry.unit === unit);
  if (!content?.exercises.length) return title + '<p>Для этой темы в наборе нет упражнений.</p>';
  return title + '<p class="oxford-exercise-note">Проверка доступна в пунктах с подтверждённым ключом.</p>' +
    '<p id="oxford-storage-status" role="status">' + ce(oxfordStorageError) + '</p>' +
    content.exercises.map((exercise, index) => {
      const canCheck = exercise.items.some(item => item.key?.some(Boolean));
      return '<section class="oxford-exercise"><h4>Упражнение ' + ce(exercise.number) +
        ' <small>стр. ' + exercise.page + '</small></h4>' +
        '<p class="oxford-prompt" lang="en">' + ce(exercise.instruction) + '</p>' +
        (exercise.context ? '<div class="oxford-context" lang="en">' + ce(exercise.context) + '</div>' : '') +
        (exercise.note ? '<p class="oxford-exercise-note">' + ce(exercise.note) + '</p>' : '') +
        (exercise.reviewed === false ? '<p class="oxford-exercise-note">Текст OCR. Возможны ошибки распознавания.</p>' : '') +
        (exercise.items.length ? '<ol class="oxford-items">' +
          exercise.items.map(item => oxfordExerciseItemHtml(unit, exercise, item)).join('') + '</ol>' : '') +
        (canCheck ? '<button type="button" class="primary" onclick="oxfordCheckExercise(this,' + unit + ',' + index +
          ')">Проверить упражнение</button><p class="oxford-score" role="status"></p>' :
          (exercise.items.some(item => !item.omitted) ? '<p class="oxford-exercise-note">Самопроверка.</p>' : '')) +
        '</section>';
    }).join('');
}

function oxfordNormalizeAnswer(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[‘’]/g, "'").replace(/[.!?]+$/, '').trim().replace(/\s+/g, ' ');
}

function oxfordCheckExercise(button, unit, exerciseIndex) {
  const exercise = oxfordWorkbook?.units.find(entry => entry.unit === unit)?.exercises[exerciseIndex];
  if (!exercise) return;
  const group = button.closest('.oxford-exercise');
  let right = 0;
  let total = 0;
  group.querySelectorAll('.oxford-feedback').forEach((feedback, index) => {
    const item = exercise.items[index];
    const fields = feedback.parentElement.querySelectorAll('[data-oxford-answer]');
    const messages = [];
    fields.forEach((field, fieldIndex) => {
      const answers = item.key?.[fieldIndex];
      if (!answers) return;
      total++;
      const value = oxfordNormalizeAnswer(field.value.trim());
      const correct = value && answers.some(answer => oxfordNormalizeAnswer(answer) === value);
      if (correct) right++;
      field.setAttribute('aria-invalid', String(Boolean(value && !correct)));
      const prefix = fields.length > 1 ? 'Поле ' + (fieldIndex + 1) + '. ' : '';
      messages.push(prefix + (correct ? 'Верно' :
        (value ? 'Сверь с ключом: ' + answers.join(' / ') : 'Поле пустое')));
    });
    feedback.textContent = messages.join(' · ');
  });
  group.querySelector('.oxford-score').textContent = 'По ключу верно: ' + right + ' из ' + total + ' полей.';
}

document.addEventListener('input', event => {
  const field = event.target;
  const key = field.dataset?.oxfordAnswer;
  if (!key || !oxfordWorkbook) return;
  const value = field.value;
  const id = oxfordWorkbook.id;
  oxfordDrafts.set(key, value);
  field.removeAttribute('aria-invalid');
  const group = field.closest('.oxford-exercise');
  const feedback = field.closest('li').querySelector('.oxford-feedback');
  if (feedback) feedback.textContent = '';
  const score = group?.querySelector('.oxford-score');
  if (score) score.textContent = '';
  oxfordStoreRequest('responses', 'readwrite', store =>
    value ? store.put([key, value], [id, key]) : store.delete([id, key])
  ).catch(() => {
    oxfordStorageError = 'Не удалось сохранить ответ в браузере.';
    const status = document.getElementById('oxford-storage-status');
    if (status) status.textContent = oxfordStorageError;
  });
});

oxfordLoadWorkbook();
