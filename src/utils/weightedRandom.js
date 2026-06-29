export function getWeightedRandomItem(items) {
  const valid = items.filter(item => Number(item.weight) > 0);
  if (valid.length === 0) return null;

  const total = valid.reduce((sum, item) => sum + Number(item.weight), 0);
  let r = Math.random() * total;

  for (const item of valid) {
    r -= Number(item.weight);
    if (r <= 0) return item;
  }

  return valid[valid.length - 1];
}

export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function calcProbability(item, items) {
  const valid = items.filter(i => Number(i.weight) > 0);
  const total = valid.reduce((sum, i) => sum + Number(i.weight), 0);
  if (total === 0) return 0;
  return ((Number(item.weight) / total) * 100).toFixed(1);
}
