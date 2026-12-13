import type {
  DatepickerButtonProps,
  DatepickerInputProps,
  DatepickerModalProps,
  DatepickerProps,
  TimepickerProps,
} from '../../src';

type ExampleAnchor = 'date' | 'date-format' | 'time' | 'wheel-options' | 'input-options' | 'modal-button-options';
type PropDoc = readonly [
  type: string,
  defaultValue: string | readonly [en: string, fa: string],
  example: string,
  description: string,
  persianDescription: string,
  anchor: ExampleAnchor,
];

const shared = {
  value: ['string', 'undefined', 'value={date}', 'Controlled selection. Pass an empty string to clear the field.', 'مقدار کنترل‌شده. برای پاک کردن فیلد، رشتهٔ خالی بفرستید.', 'date-format'],
  defaultValue: ['string', 'undefined', 'defaultValue="14:30"', 'Initial selection in uncontrolled mode. Set it when the picker mounts.', 'مقدار اولیه در حالت کنترل‌نشده. هنگام ساخت انتخاب‌گر آن را تعیین کنید.', 'time'],
  onChange: ['(value: string) => void', 'undefined', 'onChange={setDate}', 'Receives the selected string when the user confirms.', 'پس از تأیید کاربر، رشتهٔ انتخاب‌شده را دریافت می‌کند.', 'date-format'],
  visibleCount: ['1 | 3 | 5 | 7', '3', 'visibleCount={5}', 'Number of rows displayed in each wheel.', 'تعداد سطرهای نمایان در هر چرخ.', 'wheel-options'],
  itemHeight: ['number', '40', 'itemHeight={36}', 'Height of each row in pixels.', 'ارتفاع هر سطر بر حسب پیکسل.', 'wheel-options'],
  indicatorBorderColor: ['string', '#e0e0e0', 'indicatorBorderColor="#0f766e"', 'CSS color of the selection indicator borders.', 'رنگ CSS خطوط نشانگر انتخاب.', 'wheel-options'],
  indicatorBorderWidth: ['number', '1', 'indicatorBorderWidth={2}', 'Width of the selection indicator borders in pixels.', 'ضخامت خطوط نشانگر انتخاب بر حسب پیکسل.', 'wheel-options'],
  className: ['string', 'undefined', 'className="example-wheel-group"', 'CSS class on the group that holds all wheels.', 'کلاس CSS محفظهٔ گروه چرخ‌ها.', 'wheel-options'],
  itemClassName: ['string', 'undefined', 'itemClassName="example-wheel-item"', 'CSS class on each row in the wheels.', 'کلاس CSS هر سطر چرخ.', 'wheel-options'],
  scrollContainerClassName: ['string', 'undefined', 'scrollContainerClassName="example-wheel-scroll"', 'CSS class on each scrollable wheel.', 'کلاس CSS محفظهٔ قابل اسکرول هر چرخ.', 'wheel-options'],
  indicatorClassName: ['string', 'undefined', 'indicatorClassName="example-wheel-indicator"', 'CSS class on each selection indicator.', 'کلاس CSS نشانگر انتخاب هر چرخ.', 'wheel-options'],
  input: ['DatepickerInputProps', 'undefined', 'input={{ label: "Appointment date" }}', 'Options for the readonly input field.', 'گزینه‌های فیلد ورودی فقط‌خواندنی.', 'input-options'],
  modal: ['DatepickerModalProps', 'undefined', 'modal={{ placement: "center" }}', 'Options for the picker dialog.', 'گزینه‌های پنجرهٔ انتخاب‌گر.', 'modal-button-options'],
  button: ['DatepickerButtonProps', 'undefined', 'button={{ text: "Confirm" }}', 'Options for the confirmation button.', 'گزینه‌های دکمهٔ تأیید.', 'modal-button-options'],
} satisfies Record<Extract<keyof DatepickerProps, keyof TimepickerProps>, PropDoc>;

const date = {
  calendarType: ['"jalali" | "miladi"', '"jalali"', 'calendarType="miladi"', 'Selects the calendar. Use miladi for Gregorian dates.', 'نوع تقویم را تعیین می‌کند. برای تقویم میلادی از miladi استفاده کنید.', 'date'],
  minYear: ['number', '1300 / 1900', 'minYear={2025}', 'First selectable year. Defaults to 1300 in Jalali and 1900 in Gregorian.', 'اولین سال قابل انتخاب. مقدار پیش‌فرض در تقویم شمسی ۱۳۰۰ و در تقویم میلادی ۱۹۰۰ است.', 'date'],
  maxYear: ['number', ['Current year or minYear', 'سال جاری یا minYear'], 'maxYear={2030}', 'Last selectable year. The default is the current year or minYear, whichever is later.', 'آخرین سال قابل انتخاب. پیش‌فرض، سال جاری یا minYear است، هرکدام بزرگ‌تر باشد.', 'date'],
  displayFormat: ['"default" | "dash" | "dot" | "space"', '"default"', 'displayFormat="dash"', 'Controls the separator in the displayed date and onChange output.', 'جداکنندهٔ تاریخ در فیلد و خروجی onChange را تعیین می‌کند.', 'date-format'],
} satisfies Record<Exclude<keyof DatepickerProps, keyof TimepickerProps>, PropDoc>;

const time = {
  locale: ['"fa" | "en"', '"fa"', 'locale="en"', 'Sets the language of the time picker labels and its default direction.', 'زبان برچسب‌ها و جهت پیش‌فرض انتخاب‌گر زمان را تعیین می‌کند.', 'time'],
} satisfies Record<Exclude<keyof TimepickerProps, keyof DatepickerProps>, PropDoc>;

const input = {
  label: ['string', 'undefined', 'input={{ label: "Appointment date" }}', 'Visible field label and accessible name.', 'برچسب دیداری و نام دسترس‌پذیر فیلد.', 'input-options'],
  placeholder: ['string', 'undefined', 'input={{ placeholder: "YYYY-MM-DD" }}', 'Hint shown while the selection is empty.', 'راهنمایی که تا پیش از انتخاب مقدار نمایش داده می‌شود.', 'input-options'],
  name: ['string', '"date"', 'input={{ name: "appointmentDate" }}', 'Field key used by FormData and form submission.', 'نام فیلد در FormData و هنگام ارسال فرم.', 'input-options'],
  error: ['string', 'undefined', 'input={{ error: "Choose a date" }}', 'Shows a validation message and marks the input invalid.', 'پیام اعتبارسنجی را نشان می‌دهد و فیلد را نامعتبر علامت می‌زند.', 'input-options'],
  disabled: ['boolean', 'false', 'input={{ disabled: true }}', 'Disables the field and prevents the dialog from opening.', 'فیلد را غیرفعال می‌کند و از باز شدن پنجره جلوگیری می‌کند.', 'input-options'],
  rtl: ['boolean', ['Calendar or locale', 'تقویم یا زبان'], 'input={{ rtl: true }}', 'Overrides the input direction independently of the dialog.', 'جهت فیلد را مستقل از پنجره تعیین می‌کند.', 'input-options'],
  className: ['string', 'undefined', 'input={{ className: "example-form-field" }}', 'CSS class on the input wrapper.', 'کلاس CSS محفظهٔ فیلد ورودی.', 'input-options'],
} satisfies Record<keyof DatepickerInputProps, PropDoc>;

const modal = {
  title: ['string', 'undefined', 'modal={{ title: "Appointment time" }}', 'Visible dialog title. Also becomes the accessible dialog name.', 'عنوان دیداری پنجره که به‌عنوان نام دسترس‌پذیر آن نیز استفاده می‌شود.', 'modal-button-options'],
  placement: ['"bottom" | "center"', '"bottom"', 'modal={{ placement: "center" }}', 'Opens as a bottom sheet or a centered dialog.', 'پنجره را از پایین یا در مرکز صفحه باز می‌کند.', 'modal-button-options'],
  rtl: ['boolean', ['Calendar or locale', 'تقویم یا زبان'], 'modal={{ rtl: true }}', 'Overrides the direction of the dialog.', 'جهت پنجره را تعیین می‌کند.', 'modal-button-options'],
  closeIcon: ['React.ReactNode', '×', 'modal={{ closeIcon: <span>✕</span> }}', 'Replaces the close icon while preserving the accessible label.', 'با حفظ برچسب دسترس‌پذیر، آیکون بستن را جایگزین می‌کند.', 'modal-button-options'],
  className: ['string', 'undefined', 'modal={{ className: "example-dialog" }}', 'CSS class on the dialog itself.', 'کلاس CSS خود پنجره.', 'modal-button-options'],
} satisfies Record<keyof DatepickerModalProps, PropDoc>;

const button = {
  text: ['string', ['Picker label', 'متن پیش‌فرض انتخاب‌گر'], 'button={{ text: "Save time" }}', 'Replaces the confirmation button text.', 'متن دکمهٔ تأیید را جایگزین می‌کند.', 'modal-button-options'],
  size: ['"small" | "medium" | "large"', '"medium"', 'button={{ size: "large" }}', 'Sets the confirmation button padding and text size.', 'فاصلهٔ داخلی و اندازهٔ متن دکمهٔ تأیید را تعیین می‌کند.', 'modal-button-options'],
  className: ['string', 'undefined', 'button={{ className: "example-confirm" }}', 'CSS class on the confirmation button.', 'کلاس CSS دکمهٔ تأیید.', 'modal-button-options'],
} satisfies Record<keyof DatepickerButtonProps, PropDoc>;

export const propGroups = [
  { id: 'api-shared', label: ['Shared props', 'پراپ‌های مشترک'], prefix: '', entries: Object.entries(shared) },
  { id: 'api-date', label: ['Date picker props', 'پراپ‌های انتخاب‌گر تاریخ'], prefix: '', entries: Object.entries(date) },
  { id: 'api-time', label: ['Time picker props', 'پراپ‌های انتخاب‌گر زمان'], prefix: '', entries: Object.entries(time) },
  { id: 'api-input', label: ['Input options', 'گزینه‌های فیلد ورودی'], prefix: 'input.', entries: Object.entries(input) },
  { id: 'api-modal', label: ['Modal options', 'گزینه‌های پنجره'], prefix: 'modal.', entries: Object.entries(modal) },
  { id: 'api-button', label: ['Button options', 'گزینه‌های دکمه'], prefix: 'button.', entries: Object.entries(button) },
] as const;
