# Satoshi Calendar

A TypeScript library for converting dates to and from the **Satoshi calendar** — a custom calendar system starting from the release date of the Bitcoin whitepaper (October 31, 2008). This package allows you to seamlessly convert standard Gregorian dates into Satoshi calendar dates and vice versa, with multiple formatting options.

---

## Features

- Convert Gregorian dates to Satoshi calendar dates.
- Convert Satoshi calendar dates back to Gregorian dates.
- Format Satoshi dates in multiple formats:
  - `S.YYYY.DDD` (e.g., `S.16.274`)
  - `S-YYYY-DDD` (e.g., `S-16-274`)
  - Textual description (e.g., `Year 16 Day 274 of the Satoshi calendar`)
- Parse Satoshi date strings into usable data structures.
- Written in TypeScript with type definitions included.
- Comes with comprehensive unit tests using Jest.

---

## Installation

```bash
npm install satoshi-calendar
```

## Usage

```Js
import { toSatoshiDate, fromSatoshiDate, formatSatoshiDate, parseSatoshiString } from 'satoshi-calendar';

// Convert Gregorian date to Satoshi date
const satoshiDate = toSatoshiDate('2025-07-31');
console.log(satoshiDate); // { year: 16, dayOfYear: 274 }

// Format Satoshi date
const formatted = formatSatoshiDate(satoshiDate.year, satoshiDate.dayOfYear, 'S.YYYY.DDD');
console.log(formatted); // S.16.274

// Parse Satoshi date string
const parsed = parseSatoshiString('S-16-274');
console.log(parsed); // { year: 16, dayOfYear: 274 }

// Convert Satoshi date back to Gregorian date
const gregorianDate = fromSatoshiDate(parsed.year, parsed.dayOfYear);
console.log(gregorianDate.toISOString()); // 2025-07-31T00:00:00.000Z

```