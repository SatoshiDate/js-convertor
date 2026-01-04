import { toSatoshiDate, fromSatoshiDate, formatSatoshiDate, parseSatoshiString } from '../src/utils';

describe('Satoshi Calendar', () => {
  test('toSatoshiDate converts correctly', () => {
    const result = toSatoshiDate('2025-07-31');
    expect(result.year).toBe(16);
    expect(result.dayOfYear).toBeGreaterThan(0);
  });

  test('fromSatoshiDate converts correctly', () => {
    const date = fromSatoshiDate(16, 274);
    expect(date.toISOString().startsWith('2025-07-31')).toBe(true);
  });

  test('formatSatoshiDate in all formats', () => {
    expect(formatSatoshiDate(16, 274)).toBe('S.16.274');
    expect(formatSatoshiDate(16, 274, 'S-YYYY-DDD')).toBe('S-16-274');
    expect(formatSatoshiDate(16, 274, 'text')).toBe('Year 16 Day 274 of the Satoshi calendar');
  });

  test('parseSatoshiString parses correctly', () => {
    expect(parseSatoshiString('S.16.274')).toEqual({ year: 16, dayOfYear: 274 });
    expect(parseSatoshiString('S-16-274')).toEqual({ year: 16, dayOfYear: 274 });
  });

  test('Invalid parse throws error', () => {
    expect(() => parseSatoshiString('Satoshi16.274')).toThrow();
  });
});
