import { propGroups } from './props-reference';

export const docsSections = {
  setup: ['Getting started', 'شروع کار'],
  date: ['Date picker', 'انتخاب‌گر تاریخ'],
  time: ['Time picker', 'انتخاب‌گر زمان'],
  styling: ['Customization', 'سفارشی‌سازی'],
  api: ['Props reference', 'مرجع پراپ‌ها'],
} as const;

export const docsGroups = [
  { label: ['Start here', 'شروع'], sections: ['setup'] },
  { label: ['Components', 'کامپوننت‌ها'], sections: ['date', 'time'] },
  { label: ['Reference', 'مرجع'], sections: ['styling', 'api'] },
] as const;

export const docsTopics = [
  { id: 'setup', section: 'setup', label: ['Installation', 'نصب'], terms: 'npm install stylesheet import React شروع راه‌اندازی' },
  { id: 'react-example', section: 'setup', label: ['React example', 'نمونهٔ React'], terms: 'react jsx tsx usage کامپوننت استفاده' },
  { id: 'date', section: 'date', label: ['Calendars and year limits', 'تقویم و بازهٔ سال'], terms: 'jalali miladi gregorian calendarType minYear maxYear date شمسی میلادی تاریخ سال' },
  { id: 'date-format', section: 'date', label: ['Controlled dates', 'تاریخ کنترل‌شده'], terms: 'displayFormat slash dash dot space controlled uncontrolled value defaultValue onChange date قالب تاریخ' },
  { id: 'time', section: 'time', label: ['24-hour time', 'زمان ۲۴ ساعته'], terms: 'time hours minutes locale HH:mm زمان ساعت دقیقه' },
  { id: 'styling', section: 'styling', label: ['Customization overview', 'مرور سفارشی‌سازی'], terms: 'customize theme سفارشی' },
  { id: 'wheel-options', section: 'styling', label: ['Wheel options', 'تنظیمات چرخ‌ها'], terms: 'visibleCount itemHeight indicatorBorderColor indicatorBorderWidth className itemClassName scrollContainerClassName indicatorClassName چرخ نشانگر' },
  { id: 'input-options', section: 'styling', label: ['Field styling and states', 'ظاهر و وضعیت فیلد'], terms: 'input placeholder name label error disabled rtl className field FormData bottom sheet خطا فرم' },
  { id: 'modal-button-options', section: 'styling', label: ['Dialog and button example', 'نمونهٔ پنجره و دکمه'], terms: 'modal button placement center bottom closeIcon title rtl size text className دکمه پنجره' },
  { id: 'css-variables', section: 'styling', label: ['CSS variables', 'متغیرهای CSS'], terms: 'css theme colors border استایل رنگ' },
  { id: 'api', section: 'api', label: ['Component props', 'پراپ‌های کامپوننت'], terms: 'api types props reference value defaultValue onChange پراپ مرجع' },
  ...propGroups.map((group) => ({
    id: group.id,
    section: 'api' as const,
    label: group.label,
    terms: group.entries.map(([name]) => `${name} ${group.prefix}${name}`).join(' '),
  })),
] as const;

