import { getCurrentGregorianDate, getDaysInGregorianMonth, isValidGregorianDate } from '../../../utils/gregorian-date';
import { getCurrentJalaliDate, getDaysInJalaliMonth, isValidJalaliDate, type JalaliDate } from '../../../utils/jalali-date';
import { parseDateWithCustomFormat, type DisplayFormat } from './format-utils';

export type CalendarType = 'jalali' | 'miladi';
export type CalendarDate = JalaliDate;

export function getCurrentDate(calendar: CalendarType): CalendarDate {
  return calendar === 'jalali' ? getCurrentJalaliDate() : getCurrentGregorianDate();
}

export function isValidDate(date: CalendarDate, calendar: CalendarType): boolean {
  return calendar === 'jalali' ? isValidJalaliDate(date) : isValidGregorianDate(date);
}

const inputFormats: DisplayFormat[] = ['default', 'dash', 'dot', 'space'];

export function parseDate(value: string | undefined, calendar: CalendarType): CalendarDate | null {
  if (!value) return null;
  for (const candidate of inputFormats) {
    const date = parseDateWithCustomFormat(value, candidate);
    if (date && isValidDate(date, calendar)) return date;
  }
  return null;
}

export function getDaysInMonth({ year, month }: CalendarDate, calendar: CalendarType): number {
  return calendar === 'jalali' ? getDaysInJalaliMonth(year, month) : getDaysInGregorianMonth(year, month);
}

export function clampDate(date: CalendarDate, calendar: CalendarType, minYear: number, maxYear: number): CalendarDate {
  if (date.year < minYear) return { year: minYear, month: 1, day: 1 };
  if (date.year > maxYear) {
    const lastMonth = { year: maxYear, month: 12, day: 1 };
    return { ...lastMonth, day: getDaysInMonth(lastMonth, calendar) };
  }
  return { ...date, day: Math.min(date.day, getDaysInMonth(date, calendar)) };
}
