const STORAGE_KEY = 'martinee_roulette_prizes';

const DEFAULT_PRIZES = [
  { id: 'sample-1', name: '스타벅스 기프티콘', weight: 10 },
  { id: 'sample-2', name: '마티니 굿즈', weight: 5 },
  { id: 'sample-3', name: '스페셜 경품', weight: 1 },
];

export function loadPrizes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      savePrizes(DEFAULT_PRIZES);
      return DEFAULT_PRIZES;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_PRIZES;
  }
}

export function savePrizes(prizes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prizes));
}

export function resetPrizes() {
  const fresh = DEFAULT_PRIZES.map(p => ({ ...p }));
  savePrizes(fresh);
  return fresh;
}
