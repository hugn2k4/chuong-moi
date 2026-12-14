// Tạo mép "giấy xé" và "vệt cọ" bằng clip-path, cố định theo seed để lần nào render cũng giống nhau.
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 10000) / 10000;
  };
}

function edge(seed: number, ampTB: number, ampLR: number, nTB: number, nLR: number) {
  const r = rng(seed * 7919 + 17);
  const j = (a: number) => {
    let v = r() * a;
    if (r() < 0.18) v = a * (1.2 + r() * 0.8);
    return v;
  };
  const pts: [number, number][] = [];
  for (let i = 0; i <= nTB; i++) pts.push([(i * 100) / nTB, j(ampTB)]);
  for (let i = 1; i < nLR; i++) pts.push([100 - j(ampLR), (i * 100) / nLR]);
  for (let i = nTB; i >= 0; i--) pts.push([(i * 100) / nTB, 100 - j(ampTB)]);
  for (let i = nLR - 1; i > 0; i--) pts.push([j(ampLR), (i * 100) / nLR]);
  return `polygon(${pts.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(", ")})`;
}

/** Mép vệt cọ của bản in cyanotype */
export const brush = (seed: number) => edge(seed, 2.8, 2.4, 34, 16);
/** Mép giấy xé */
export const torn = (seed: number) => edge(seed, 1.5, 1.2, 28, 14);
