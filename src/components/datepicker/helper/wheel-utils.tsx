export function generateYears(minYear: number, maxYear: number): string[] {
  return Array.from({ length: maxYear - minYear + 1 }, (_, index) => String(minYear + index));
}

export function generateDays(daysInMonth: number): string[] {
  return Array.from({ length: daysInMonth }, (_, index) => String(index + 1));
}
