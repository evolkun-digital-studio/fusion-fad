/**
 * Demo storage for the board, kept entirely in this browser.
 *  - The signed-in profile lives in localStorage.
 *  - Uploaded photos live in IndexedDB (localStorage is too small for images).
 *
 * To go live, replace these functions with calls to a real backend
 * (for example Auth.js for Google sign-in and a database plus object storage for posts).
 * Nothing else in the app needs to change: components only use this module through BoardProvider.
 */

import { seedSellers, type Pin, type SellerType } from "./data";

export type Provider = "google" | "apple" | "email";

export type Profile = {
  name: string;
  handle: string;
  type: SellerType;
  provider: Provider;
  createdAt: number;
};

const USER_KEY = "ff:user";
const SAVED_KEY = "ff:saved";
const DB_NAME = "fusionfad";
const STORE = "posts";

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

/* ---------- profile ---------- */

export const loadProfile = (): Profile | null => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as Profile) : null;
  } catch {
    return null;
  }
};

export const saveProfile = (p: Profile | null) => {
  if (p) localStorage.setItem(USER_KEY, JSON.stringify(p));
  else localStorage.removeItem(USER_KEY);
};

/* ---------- saved pins ---------- */

export const loadSaved = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
  } catch {
    return [];
  }
};

export const storeSaved = (ids: string[]) => localStorage.setItem(SAVED_KEY, JSON.stringify(ids));

/* ---------- posts (IndexedDB) ---------- */

const openDb = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

const run = async <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) => {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const req = fn(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
};

export const loadPosts = async (): Promise<Pin[]> => {
  try {
    const all = await run<Pin[]>("readonly", (s) => s.getAll());
    return all.sort((a, b) => b.createdAt - a.createdAt);
  } catch {
    return [];
  }
};

export const savePost = (p: Pin) => run("readwrite", (s) => s.put(p));
export const removePost = (id: string) => run("readwrite", (s) => s.delete(id));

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
  return { src: canvas.toDataURL("image/jpeg", 0.86), width: canvas.width, height: canvas.height };
};
