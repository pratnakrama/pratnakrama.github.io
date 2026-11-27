/**
 * Native Intl-based Bengali & English numeral and date formatting
 */

const bnNumberFormatter = new Intl.NumberFormat('bn-BD', {
  useGrouping: false,
});

const bnGroupingFormatter = new Intl.NumberFormat('bn-BD', {
  useGrouping: true,
});

/**
 * Converts any number or numeric string to Bengali numerals (০-৯)
 */
export function toBengaliNumerals(value: number | string): string {
  if (value === null || value === undefined) return '';
  const str = String(value);

  return str.replace(/\d/g, (digit) => {
    return bnNumberFormatter.format(Number(digit));
  });
}

/**
 * Format year representation handling negative numbers (BCE / খ্রিস্টপূর্ব)
 */
export function formatTimelineYear(year: number, locale: 'en' | 'bn'): string {
  const isBCE = year < 0;
  const absYear = Math.abs(year);

  if (locale === 'bn') {
    const bnYear = bnGroupingFormatter.format(absYear);
    return isBCE ? `আনু. খ্রিস্টপূর্ব ${bnYear}` : `${bnYear} খ্রিস্টাব্দ`;
  } else {
    return isBCE ? `c. ${absYear} BCE` : `${absYear} CE`;
  }
}

/**
 * Safely parses ISO dates (YYYY-MM-DD or YYYY) using Intl.DateTimeFormat
 */
export function formatRecordedDate(isoDate: string, locale: 'en' | 'bn'): string {
  if (!isoDate) return '';

  const parts = isoDate.split('-');
  const year = parseInt(parts[0], 10);

  if (parts.length === 1) {
    return formatTimelineYear(year, locale);
  }

  const month = parseInt(parts[1], 10) - 1;
  const day = parts[2] ? parseInt(parts[2], 10) : 1;

  try {
    const dateObj = new Date(Date.UTC(year, month, day));
    if (isNaN(dateObj.getTime())) {
      return locale === 'bn' ? toBengaliNumerals(isoDate) : isoDate;
    }

    if (parts.length === 2) {
      const formatter = new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-US', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      });
      return formatter.format(dateObj);
    }

    const formatter = new Intl.DateTimeFormat(locale === 'bn' ? 'bn-BD' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
    return formatter.format(dateObj);
  } catch {
    return locale === 'bn' ? toBengaliNumerals(isoDate) : isoDate;
  }
}
