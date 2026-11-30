/** Photo formats people can post in. `null` keeps the photo's own shape. */
export type Ratio = { id: string; label: string; w: number; h: number } | { id: "original"; label: string; w: null; h: null };

export const ratios: Ratio[] = [
  { id: "original", label: "Original", w: null, h: null },
  { id: "1:1", label: "1:1", w: 1, h: 1 },
  { id: "4:5", label: "4:5", w: 4, h: 5 },
  { id: "3:4", label: "3:4", w: 3, h: 4 },
  { id: "2:3", label: "2:3", w: 2, h: 3 },
  { id: "9:16", label: "9:16", w: 9, h: 16 },
  { id: "4:3", label: "4:3", w: 4, h: 3 },
  { id: "16:9", label: "16:9", w: 16, h: 9 },
];

/** "4:5" -> "4 / 5" for CSS aspect-ratio. */
export const cssRatio = (ratio: string) => ratio.replace(":", " / ");

/** Reduce a pixel size to a short w:h string, e.g. 1200x1500 -> "4:5". */
export const ratioOf = (w: number, h: number) => {
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const g = gcd(Math.round(w), Math.round(h)) || 1;
  const rw = Math.round(w / g);
  const rh = Math.round(h / g);
  // Odd camera sizes reduce to huge numbers; keep them readable but exact enough for layout.
  if (rw > 50 || rh > 50) return `${(w / h).toFixed(3)}:1`;
  return `${rw}:${rh}`;
};
