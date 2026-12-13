import { byId, connectors } from './content.js';

const day = 86_400_000;
const intervals = [1, 3, 7, 14, 30, 60].map(days => days * day);
const storageKey = 'satzverbindungen-v1';
export const badges = {
  correct: 'Correct',
  close: 'Almost',
  wrong: 'Needs work',
  revealed: 'Answer shown',
};

export function loadProgress() {
  const empty = { mode: 'mix', selectedConnectors: [], attempts: [], repairs: [], schedule: {}, generated: [] };
  try {
    const saved = { ...empty, ...JSON.parse(localStorage.getItem(storageKey)) };
    const selection = Array.isArray(saved.selectedConnectors) ? saved.selectedConnectors : [];
    saved.selectedConnectors = [...new Set(selection.filter(id => typeof id === 'string' && Object.hasOwn(byId, id)))].sort();
    return saved;
  } catch {
    return empty;
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function normalizeAnswer(text) {
  return text.normalize('NFC').toLocaleLowerCase('de')
    .replace(/[’‘]/g, "'").replace(/\s+/g, ' ')
    .replace(/\s+([,.!?])/g, '$1').trim().replace(/[.!?]+$/, '');
}

export function matchesModel(card, answer) {
  const normalized = normalizeAnswer(answer);
  return [card.german, ...(card.variants || [])].some(example => normalizeAnswer(example) === normalized);
}

export function hasConnector(answer, name) {
  const connector = normalizeAnswer(name);
  const words = normalizeAnswer(answer).match(/\p{L}+/gu) || [];
  const text = ` ${words.join(' ')} `;
  if (connector === 'sodass') return words.includes('sodass') || text.includes(' so dass ');
  if (connector === 'dadurch, dass') return words.includes('dadurch') && words.includes('dass');
  if (connector === 'insofern als') return words.includes('insofern') && words.includes('als');
  if (connector.endsWith('… zu') || connector === 'durch …') return words.includes(connector.split(' ')[0]);
  return connector.split(/\s*…\s*/).every(part => text.includes(` ${part.replace(',', '')} `));
}

export function allCards(progress) {
  return [...connectors.map(connector => connector.seed), ...progress.generated];
}

export function connectorsForMode(progress, mode) {
  if (Object.hasOwn(byId, mode)) return [byId[mode]];
  if (mode === 'mix' && progress.selectedConnectors?.length) {
    return progress.selectedConnectors.map(id => byId[id]);
  }
  return connectors;
}

export function cardsForMode(progress, mode) {
  const ids = new Set(connectorsForMode(progress, mode).map(connector => connector.id));
  return allCards(progress).filter(card => ids.has(card.connector));
}

export function isDue(schedule, total, now = Date.now()) {
  return Boolean(schedule && (schedule.dueAt <= now || (schedule.after !== null && schedule.after <= total)));
}

export function summarize(progress) {
  const stats = Object.fromEntries(connectors.map(({ id }) =>
    [id, { scored: 0, correct: 0, misses: 0, due: 0, recent: [] }]));
  for (const attempt of progress.attempts) {
    const stat = stats[attempt.connector];
    if (!stat || attempt.connectorVerdict === 'alternative') continue;
    const correct = attempt.connectorVerdict === 'correct';
    if (!attempt.assisted) {
      stat.scored++;
      stat.correct += Number(correct);
      stat.misses += Number(!correct);
    }
    stat.recent.push(correct && !attempt.assisted);
    if (stat.recent.length > 8) stat.recent.shift();
  }
  for (const review of Object.values(progress.schedule)) {
    if (stats[review.connector] && isDue(review, progress.attempts.length)) stats[review.connector].due++;
  }
  return stats;
}

function pick(items, weight, random) {
  const weighed = items.map(item => ({ item, weight: weight(item) }));
  let location = random() * weighed.reduce((total, entry) => total + entry.weight, 0);
  for (const entry of weighed) {
    location -= entry.weight;
    if (location < 0) return entry.item;
  }
  return weighed.at(-1)?.item;
}

function connectorWeight(connector, stat) {
  const misses = stat.recent.filter(correct => !correct).length;
  return 0.2 + (connector.familiar ? 0.25 : 1.15) / (1 + stat.scored * 0.18)
    + 3 * misses / (stat.recent.length + 2);
}

export function chooseCard(progress, mode, recent = [], random = Math.random, now = Date.now()) {
  const scope = cardsForMode(progress, mode);
  const current = recent.at(-1);
  let candidates = scope.filter(card => !recent.slice(-4).includes(card.id));
  if (!candidates.length) candidates = scope.filter(card => card.id !== current);
  if (!candidates.length) candidates = scope;

  const due = candidates.filter(card => isDue(progress.schedule[card.id], progress.attempts.length, now));
  if (due.length && (random() < 0.5 || due.length === candidates.length)) {
    return { card: pick(due, card => progress.schedule[card.id].stage === 0 ? 3 : 1, random), reason: 'review' };
  }

  const stats = summarize(progress);
  const available = candidates.filter(card => !progress.schedule[card.id] || due.includes(card));
  const pool = available.length ? available : candidates;
  const lastConnector = scope.find(card => card.id === current)?.connector;
  const targets = [...new Set(pool.map(card => card.connector))].map(id => byId[id]);
  const uniform = random() < 0.2;
  const connector = pick(targets, item => {
    const variety = item.id === lastConnector ? 0.25 : 1;
    return variety * (uniform ? 1 : connectorWeight(item, stats[item.id]));
  }, random);
  const options = pool.filter(card => card.connector === connector.id);
  const card = pick(options, item => progress.schedule[item.id] ? 1 : 4, random);
  return { card, reason: due.includes(card) ? 'review' : 'practice' };
}

export function generationTargets(progress, mode) {
  if (byId[mode]) return Array(5).fill(mode);
  const stats = summarize(progress);
  const deckSize = new Map();
  for (const card of progress.generated) deckSize.set(card.connector, (deckSize.get(card.connector) || 0) + 1);
  const scope = connectorsForMode(progress, mode);
  const pool = [...scope];
  return Array.from({ length: 7 }, () => {
    if (!pool.length) pool.push(...scope);
    const target = pick(pool, connector =>
      connectorWeight(connector, stats[connector.id]) / (1 + (deckSize.get(connector.id) || 0)), Math.random);
    pool.splice(pool.indexOf(target), 1);
    return target.id;
  });
}

export function recordAttempt(progress, card, answer, grade, required, assisted, source, repair = false, now = Date.now()) {
  const attempt = {
    id: crypto.randomUUID(), at: now, cardId: card.id, connector: card.connector, english: card.english,
    answer, required, assisted, source, repair, ...grade,
  };
  if (repair) {
    progress.repairs.push(attempt);
    return attempt;
  }
  progress.attempts.push(attempt);

  const prior = progress.schedule[card.id];
  if (grade.connectorVerdict === 'alternative') return attempt;

  const passed = grade.connectorVerdict === 'correct' && !assisted;
  const wasDue = !prior || isDue(prior, progress.attempts.length - 1, now);
  const stage = passed ? Math.min((prior?.stage || 0) + 1, intervals.length) : 0;
  if (!passed || wasDue) {
    progress.schedule[card.id] = {
      connector: card.connector,
      stage,
      dueAt: now + (passed ? intervals[stage - 1] : 8 * 60_000),
      after: passed ? null : progress.attempts.length + 3,
    };
  }
  return attempt;
}

export function isMistake(attempt) {
  return attempt.verdict !== 'correct' || attempt.assisted;
}
