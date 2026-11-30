import { seedSellers, type SellerType } from "./data";

export type Provider = "google";

export type Profile = {
  uid: string;
  name: string;
  handle: string;
  type: SellerType;
  provider: Provider;
  email?: string;
  photoURL?: string;
  createdAt: number;
};

/* ---------- handles ---------- */

/** "Bombay Vintage Co." -> "bombay-vintage-co" */
export const slugify = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 30);

/** A handle nobody on the board is using yet. */
export const freeHandle = (name: string) => {
  const base = slugify(name) || "seller";
  const taken = new Set(seedSellers.map((s) => s.handle));
  if (!taken.has(base)) return base;
  let n = 2;
  while (taken.has(`${base}-${n}`)) n++;
  return `${base}-${n}`;
};


/* ---------- image processing ---------- */

export type Crop = { sx: number; sy: number; sw: number; sh: number };

/** Cut the chosen frame out of the photo and compress it, longest side at most `max` px. */
export const renderCrop = (img: HTMLImageElement, crop: Crop, max = 1600) => {
  const scale = Math.min(1, max / Math.max(crop.sw, crop.sh));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(crop.sw * scale);
  canvas.height = Math.round(crop.sh * scale);
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, canvas.width, canvas.height);
  return new Promise<{ blob: Blob; width: number; height: number }>((resolve, reject) => {
    canvas.toBlob(
      (blob) => blob ? resolve({ blob, width: canvas.width, height: canvas.height }) : reject(new Error("The image could not be prepared.")),
      "image/jpeg",
      0.86
    );
  });
};
