const long = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const short = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

/** `2026-12-28` → `December 28, 2026`. Dates are treated as UTC calendar days. */
export function formatDate(iso: string): string {
  return long.format(new Date(iso));
}

/** `2026-12-28` → `Dec 28`. */
export function formatDateShort(iso: string): string {
  return short.format(new Date(iso));
}

export function yearOf(iso: string): string {
  return iso.slice(0, 4);
}

export function toRfc822(iso: string): string {
  return new Date(iso).toUTCString();
}
