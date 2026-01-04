const SATOSHI_EPOCH = new Date('2008-10-31T00:00:00Z');
const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function toSatoshiDate(date: Date | string): { year: number, dayOfYear: number } {
  const inputDate = new Date(date);
  const diffMs = inputDate.getTime() - SATOSHI_EPOCH.getTime();
  const diffDays = Math.floor(diffMs / MS_PER_DAY);
  const year = Math.floor(diffDays / 365.25);
  const dayOfYear = diffDays - Math.floor(year * 365.25) + 1;
  return { year, dayOfYear };
}

export function fromSatoshiDate(year: number, dayOfYear: number): Date {
  const totalDays = Math.floor(year * 365.25) + (dayOfYear - 1);
  return new Date(SATOSHI_EPOCH.getTime() + totalDays * MS_PER_DAY);
}

export function formatSatoshiDate(year: number, dayOfYear: number, format: 'S.YYYY.DDD' | 'S-YYYY-DDD' | 'text' = 'S.YYYY.DDD'): string {
  switch (format) {
    case 'S.YYYY.DDD':
      return `S.${year}.${dayOfYear.toString().padStart(3, '0')}`;
    case 'S-YYYY-DDD':
      return `S-${year}-${dayOfYear.toString().padStart(3, '0')}`;
    case 'text':
      return `Year ${year} Day ${dayOfYear} of the Satoshi calendar`;
    default:
      throw new Error('Unsupported format');
  }
}

export function parseSatoshiString(str: string): { year: number, dayOfYear: number } {
  const regex = /^S[\.-](\d+)[\.-](\d{1,3})$/;
  const match = str.match(regex);
  if (!match) throw new Error('Invalid Satoshi date format');
  return {
    year: parseInt(match[1], 10),
    dayOfYear: parseInt(match[2], 10),
  };
}