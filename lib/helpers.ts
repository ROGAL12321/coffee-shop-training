// Celowo ogólna nazwa pliku — „helpers” bez jasnej odpowiedzialności (ćwiczenie: code smells).

import type { Product } from "./types";

export function fmtDate(iso: string) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

export function productName(p: Product) {
  return p.name.trim();
}
