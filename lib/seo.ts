const FULL_BRAND_SUFFIX = " | Indovate Technologies";
const SHORT_BRAND_SUFFIX = " | Indovate";

// Google truncates titles longer than about 60 characters.
export const MAX_TITLE_LENGTH = 60;

/**
 * Appends the brand to a page title. Uses the full company name when the
 * result fits within MAX_TITLE_LENGTH, and the short brand otherwise, so the
 * page's own keywords are never pushed out of the visible part of the title.
 */
export function withBrand(title: string): string {
  const full = title + FULL_BRAND_SUFFIX;

  return full.length <= MAX_TITLE_LENGTH
    ? full
    : title + SHORT_BRAND_SUFFIX;
}
