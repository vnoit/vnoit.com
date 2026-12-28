import type { Entry } from "@/lib/content";

export const PAGE_SIZE = 10;

export function getPageCount(entries: Entry[]): number {
  return Math.max(1, Math.ceil(entries.length / PAGE_SIZE));
}

export function getPageEntries(entries: Entry[], page: number): Entry[] {
  const start = (page - 1) * PAGE_SIZE;
  return entries.slice(start, start + PAGE_SIZE);
}
