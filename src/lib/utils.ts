import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function applySelectDiscount(price: number, isSelectMember: boolean): number {
  return isSelectMember ? Math.round(price * 0.9) : price;
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function generateLicenseKey(slug: string, salt = 0): string {
  const prefix = slug
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(0, 4)
    .toUpperCase()
    .padEnd(4, "X");

  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let hash = 2166136261 ^ salt;
  const seed = `${slug}-${Date.now()}-${salt}`;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const segment = (offset: number) => {
    let out = "";
    let h = Math.abs(hash + offset * 2654435761);
    for (let i = 0; i < 4; i++) {
      out += chars[h % chars.length];
      h = Math.floor(h / chars.length) + offset + i * 17;
    }
    return out;
  };

  return `DLS-${prefix}-${segment(1)}-${segment(2)}`;
}
