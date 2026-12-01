/* Study folders and spaced vocabulary review. Progress is stored with the existing backup. */
const EL_STUDY_FOLDER_SIZE = 50;
const EL_ROUND_SIZES = [5, 8, 12, 20, 30, 50];
const EL_WORD_REVIEW_STAGES = [
  { label: 'На следующий день', days: 1 },
  { label: 'Через 2 дня', days: 2 },
  { label: 'Через неделю', days: 7 },
  { label: 'Через 2 недели', days: 14 },
  { label: 'Через месяц', months: 1 },
  { label: 'Через 3 месяца', months: 3 },
];
let lexStudyFolder = 0;
let lexReviewFolder = 'due';
let studyFolderIndex = { dictionary: null, byLevel: {} };

function ELStudyFolders(level) {
  if (studyFolderIndex.dictionary !== lexMap) {
    const byLevel = Object.fromEntries(LEX_LEVELS.map(key => [key, []]));
    for (const [key, word] of lexMap) {
      if (Object.hasOwn(byLevel, word.level)) byLevel[word.level].push(key);
    }
    for (const keys of Object.values(byLevel)) keys.sort((a, b) => a.localeCompare(b, 'en'));
    studyFolderIndex = { dictionary: lexMap, byLevel };
  }
  const keys = studyFolderIndex.byLevel[level] || [];
  const folders = [];
  for (let start = 0; start < keys.length; start += EL_STUDY_FOLDER_SIZE) {
    folders.push(keys.slice(start, start + EL_STUDY_FOLDER_SIZE));
  }
  return folders;
}

function ELStudyFolderWords(level, folder) {
  return (ELStudyFolders(level)[folder] || []).map(lexEntry);
}

function ELStudyFolderOptions(level, selected) {
  const folders = ELStudyFolders(level);
  if (!folders.length) return '<option value="0">Нет слов</option>';
  return folders.map((keys, index) => {
    const range = keys.length > 1 ? keys[0] + ' — ' + keys[keys.length - 1] : keys[0];
    const label = 'Папка ' + (index + 1) + ' · ' + keys.length + ' · ' + range;
    return '<option value="' + index + '"' + (index === selected ? ' selected' : '') + '>' + ce(label) + '</option>';
  }).join('');
}

function ELStudyFolderControls() {
  const levels = LEX_LEVELS.map(level =>
    '<option value="' + level + '"' + (level === lexLevel ? ' selected' : '') + '>' + level + '</option>'
  ).join('');
  return '<div class="lex-filter-grid"><label>Уровень<select onchange="lexSetFilter(\'level\',this.value)">' + levels +
    '</select></label><label>Учебная папка<select onchange="lexSetFilter(\'studyFolder\',this.value)">' +
    ELStudyFolderOptions(lexLevel, lexStudyFolder) + '</select></label></div>' +
    '<p><small>Слова каждого уровня распределены по папкам, до 50 слов в каждой.</small></p>';
}

function ELWordReviewKey(word) {
  return 'w:' + lexKey(word);
}

function ELWordReviewDate(date, stage) {
  const interval = EL_WORD_REVIEW_STAGES[stage];
  if (!interval) return '';
  if (interval.days) return ELAddDays(date, interval.days);
  const [year, month, day] = date.split('-').map(Number);
  const lastDay = new Date(year, month + interval.months, 0).getDate();
  return ELToday(new Date(year, month - 1 + interval.months, Math.min(day, lastDay)));
}

function ELWordReviewState() {
  if (!state.wordReview || typeof state.wordReview !== 'object' || Array.isArray(state.wordReview)) {
    state.wordReview = {};
  }
  const review = state.wordReview;
  if (!review.items || typeof review.items !== 'object' || Array.isArray(review.items)) review.items = {};
  if (!review.migrated) {
    const today = ELToday();
    for (const [word, progress] of Object.entries(state.words || {})) {
      if (progress?.known !== true || !lexKey(word)) continue;
      const key = ELWordReviewKey(word);
      if (Object.hasOwn(review.items, key)) continue;
      const updated = ELToday(progress.updated);
      const learned = updated && updated <= today ? updated : today;
      review.items[key] = { stage: 0, due: ELWordReviewDate(learned, 0) };
    }
    review.migrated = true;
    save();
  }
  return review;
}

function ELWordReviewRecord(word) {
  const item = ELWordReviewState().items[ELWordReviewKey(word)];
  return item && Number.isInteger(item.stage) && item.stage >= 0 && item.stage <= EL_WORD_REVIEW_STAGES.length
    ? item : null;
}

function ELWordReviewDue(item, today = ELToday()) {
  return item && item.stage < EL_WORD_REVIEW_STAGES.length && typeof item.due === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.due) && item.due <= today;
}

function ELWordReviewAdvance(word, today = ELToday()) {
  const item = ELWordReviewRecord(word);
  if (!ELWordReviewDue(item, today)) return false;
  item.stage += 1;
  item.due = ELWordReviewDate(today, item.stage);
  save();
  return true;
}

function ELWordReviewMark(word) {
  if (!lexKey(word)) return;
  const items = ELWordReviewState().items;
  const key = ELWordReviewKey(word);
  if (ELWordReviewRecord(word)) {
    ELWordReviewAdvance(word);
    return;
  }
  items[key] = { stage: 0, due: ELWordReviewDate(ELToday(), 0) };
  save();
}

function ELWordReviewFolderValid(folder) {
  return folder === 'due' || folder === 'done' ||
    EL_WORD_REVIEW_STAGES.some((_, index) => String(index) === folder);
}

function ELWordReviewFolderName(folder) {
  if (folder === 'done') return 'Цикл завершён';
  if (!ELWordReviewFolderValid(folder) || folder === 'due') return 'Пора повторить';
  return EL_WORD_REVIEW_STAGES[Number(folder)].label;
}

function ELWordReviewEntries() {
  return Object.entries(ELWordReviewState().items)
    .filter(([key, item]) => key.startsWith('w:') && item && Number.isInteger(item.stage) &&
      item.stage >= 0 && item.stage <= EL_WORD_REVIEW_STAGES.length);
}

function ELWordReviewWords(folder = 'due', dueOnly = false) {
  const today = ELToday();
  const matches = ELWordReviewEntries().filter(([, item]) => {
    if ((folder === 'due' || dueOnly) && !ELWordReviewDue(item, today)) return false;
    if (folder === 'due') return true;
    if (folder === 'done') return item.stage === EL_WORD_REVIEW_STAGES.length;
    return String(item.stage) === folder;
  });
  matches.sort(([a, x], [b, y]) => String(x.due).localeCompare(String(y.due)) || a.localeCompare(b));
  return matches.map(([key]) => lexEntry(key.slice(2)));
}

function ELWordReviewOptions(selected, dueOnly = false) {
  const today = ELToday();
  const counts = { due: 0, done: 0 };
  for (const [, item] of ELWordReviewEntries()) {
    const isDue = ELWordReviewDue(item, today);
    if (isDue) counts.due += 1;
    if (dueOnly && !isDue) continue;
    const folder = item.stage === EL_WORD_REVIEW_STAGES.length ? 'done' : String(item.stage);
    counts[folder] = (counts[folder] || 0) + 1;
  }
  const folders = ['due', ...EL_WORD_REVIEW_STAGES.map((_, index) => String(index))];
  if (!dueOnly) folders.push('done');
  return folders.map(folder => '<option value="' + folder + '"' + (selected === folder ? ' selected' : '') + '>' +
    ce(ELWordReviewFolderName(folder)) + ' · ' + (counts[folder] || 0) + '</option>').join('');
}

function ELWordReviewControls() {
  return '<label>Папка повторения<select onchange="lexSetFilter(\'reviewFolder\',this.value)">' +
    ELWordReviewOptions(lexReviewFolder) + '</select></label>' +
    '<p><small>Первое повторение назначается на завтра после «Знаю». В каждом следующем интервале срок отсчитывается от дня, когда ты вспомнил слово.</small></p>';
}

function ELWordReviewStatus(word) {
  const item = ELWordReviewRecord(word);
  if (!item) return '';
  if (item.stage === EL_WORD_REVIEW_STAGES.length) return 'Цикл повторений завершён';
  if (typeof item.due !== 'string' || !item.due) return ELWordReviewFolderName(String(item.stage));
  const when = item.due.split('-').reverse().join('.');
  return ELWordReviewFolderName(String(item.stage)) + ' · ' + (ELWordReviewDue(item) ? 'пора повторить с ' : '') + when;
}

function ELWordReviewBadge(word) {
  const status = ELWordReviewStatus(word);
  return status ? '<p><small>' + ce(status) + '</small></p>' : '';
}

function ELWordReviewCardActions(word) {
  const item = ELWordReviewRecord(word);
  if (!item || item.stage === EL_WORD_REVIEW_STAGES.length) return '';
  if (!ELWordReviewDue(item)) {
    return '<p><small>В назначенный день здесь появятся кнопки повторения.</small></p>';
  }
  return '<p class="course-row"><button onclick="ELWordReviewCardRate(false)">Повторить ещё</button>' +
    '<button class="primary" onclick="ELWordReviewCardRate(true)">Вспомнил</button></p>';
}

function ELWordReviewCardRate(remembered) {
  if (lexMode !== 'review') return;
  const list = lexDeck();
  const word = list[lexIndex];
  if (!word || !ELWordReviewDue(ELWordReviewRecord(word.en))) return;
  if (remembered) {
    ELWordReviewAdvance(word.en);
    ELStudyTrack(word.en, 'reviewed', 'Интервальное повторение', word.level);
    lexRevealed = false;
    lexDraw();
  } else {
    ELStudyTrack(word.en, 'wrong', 'Интервальное повторение', word.level);
    lexStep(1);
  }
  const app = document.getElementById('lex-results');
  if (!app) return;
  const notice = document.createElement('p');
  notice.className = 'card';
  notice.setAttribute('role', 'status');
  notice.textContent = remembered
    ? word.en + ' · ' + ELWordReviewStatus(word.en)
    : word.en + ' остаётся в очереди на сегодня';
  app.prepend(notice);
}

function ELWordReviewPlay() {
  const folder = lexReviewFolder;
  playReset('review', courseLevel());
  playConfig.reviewFolder = folder === 'done' ? 'due' : folder;
  tab = 'Игры';
  render();
  window.scrollTo?.(0, 0);
}

// A confirmation from the course or pet uses the shared study tracker.
const EL_WORD_REVIEW_STUDY_TRACK = ELStudyTrack;
ELStudyTrack = function (word, kind, source = '', level = '') {
  const isManualKnown = ['Словарь', 'Слова курса', 'Питомец · словарь', 'Русский → English · Знаю'].includes(source);
  if (isManualKnown && (kind === 'learned' || kind === 'reviewed') && lexKnown(word)) ELWordReviewMark(word);
  if (kind === 'verified' && source.startsWith('Питомец · ')) ELWordReviewAdvance(word);
  return EL_WORD_REVIEW_STUDY_TRACK(word, kind, source, level);
};

const EL_WORD_REVIEW_LEGACY_DECK = ELReviewDeck;
ELReviewDeck = function () {
  const legacy = EL_WORD_REVIEW_LEGACY_DECK();
  const index = new Map(legacy.filter(word => !ELWordReviewRecord(word.en) || !lexKnown(word.en))
    .map(word => [lexKey(word.en), word]));
  for (const word of ELWordReviewWords()) {
    index.set(lexKey(word.en), { ...word, reviewReason: 'Пора повторить · ' + ELWordReviewStatus(word.en), reviewScore: 125 });
  }
  return [...index.values()].sort((a, b) => b.reviewScore - a.reviewScore);
};

function ELRURotationState() {
  const local = playState();
  if (!local.ruRotation || typeof local.ruRotation !== 'object' || Array.isArray(local.ruRotation)) local.ruRotation = {};
  const rotation = local.ruRotation;
  if (!rotation.seen || typeof rotation.seen !== 'object' || Array.isArray(rotation.seen)) rotation.seen = {};
  if (!Number.isSafeInteger(rotation.sequence) || rotation.sequence < 0) {
    rotation.sequence = Object.values(rotation.seen).reduce((max, value) =>
      Number.isSafeInteger(value) ? Math.max(max, value) : max, 0);
  }
  return rotation;
}

function ELRUPickItems(deck, length) {
  const { seen } = ELRURotationState();
  const shuffled = courseShuffle(deck).sort((a, b) =>
    (seen[ELWordReviewKey(a.en)] || 0) - (seen[ELWordReviewKey(b.en)] || 0));
  const chosen = [];
  const used = new Set();
  for (const word of shuffled) {
    const variants = ELRUVariants(word.en).map(ELRUWordNorm);
    if (variants.some(variant => used.has(variant))) continue;
    for (const variant of variants) used.add(variant);
    chosen.push(word);
    if (chosen.length >= length) break;
  }
  return courseShuffle(chosen);
}

function ELRURecordShown(word) {
  const rotation = ELRURotationState();
  rotation.seen[ELWordReviewKey(word)] = ++rotation.sequence;
  save();
}

function ELWordReviewListHtml(list) {
  const offset = lexPage * LEX_PAGE_SIZE;
  const rows = list.slice(offset, offset + LEX_PAGE_SIZE).map((word, index) =>
    '<div class="lex-list-row"><button class="lex-word-row" onclick="lexOpenCard(' + (offset + index) +
    ')"><b lang="en">' + ce(word.en) + '</b><span>' +
    ce(word.ru || word.definition?.[0]?.en || '') + '</span><small>' +
    ce(ELWordReviewStatus(word.en)) + '</small></button></div>'
  ).join('');
  const pages = Math.ceil(list.length / LEX_PAGE_SIZE);
  const pagination = pages < 2 ? '' : '<div class="course-row lex-pagination"><button aria-label="Предыдущая страница" onclick="lexStepPage(-1)" ' +
    (lexPage === 0 ? 'disabled' : '') + '>←</button><span>' + (lexPage + 1) + ' / ' + pages +
    '</span><button aria-label="Следующая страница" onclick="lexStepPage(1)" ' +
    (lexPage + 1 >= pages ? 'disabled' : '') + '>→</button></div>';
  return '<div class="card"><div class="lex-list">' + rows + '</div>' + pagination + '</div>';
}
