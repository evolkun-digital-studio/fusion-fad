import { sellerTypes, type SellerType } from "./data";

export const isSellerType = (value: unknown): value is SellerType =>
  typeof value === "string" && sellerTypes.includes(value as SellerType);

export const cleanText = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, max) : "";

export const safeLink = (value: unknown) => {
  if (!value) return undefined;
  if (typeof value !== "string") return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
};

