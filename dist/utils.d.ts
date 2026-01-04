export declare function toSatoshiDate(date: Date | string): {
    year: number;
    dayOfYear: number;
};
export declare function fromSatoshiDate(year: number, dayOfYear: number): Date;
export declare function formatSatoshiDate(year: number, dayOfYear: number, format?: 'S.YYYY.DDD' | 'S-YYYY-DDD' | 'text'): string;
export declare function parseSatoshiString(str: string): {
    year: number;
    dayOfYear: number;
};
