"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.toSatoshiDate = toSatoshiDate;
exports.fromSatoshiDate = fromSatoshiDate;
exports.formatSatoshiDate = formatSatoshiDate;
exports.parseSatoshiString = parseSatoshiString;
const SATOSHI_EPOCH = new Date('2008-10-31T00:00:00Z');
const MS_PER_DAY = 1000 * 60 * 60 * 24;
function toSatoshiDate(date) {
    const inputDate = new Date(date);
    const diffMs = inputDate.getTime() - SATOSHI_EPOCH.getTime();
    const diffDays = Math.floor(diffMs / MS_PER_DAY);
    const year = Math.floor(diffDays / 365.25);
    const dayOfYear = diffDays - Math.floor(year * 365.25) + 1;
    return { year, dayOfYear };
}
function fromSatoshiDate(year, dayOfYear) {
    const totalDays = Math.floor(year * 365.25) + (dayOfYear - 1);
    return new Date(SATOSHI_EPOCH.getTime() + totalDays * MS_PER_DAY);
}
function formatSatoshiDate(year, dayOfYear, format = 'S.YYYY.DDD') {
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
function parseSatoshiString(str) {
    const regex = /^S[\.-](\d+)[\.-](\d{1,3})$/;
    const match = str.match(regex);
    if (!match)
        throw new Error('Invalid Satoshi date format');
    return {
        year: parseInt(match[1], 10),
        dayOfYear: parseInt(match[2], 10),
    };
}
