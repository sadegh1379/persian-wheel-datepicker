import { useId, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { WheelDatePicker, WheelTimePicker } from '../../src';
import type { DatepickerButtonProps, DatepickerModalProps, DatepickerProps, TimepickerProps } from '../../src';
import { Code, repository } from './ui';
import type { Locale } from './ui';

const datePresets = {
  miladi: { value: '2026-04-14', minYear: 2025, maxYear: 2030 },
  jalali: { value: '1405-01-25', minYear: 1400, maxYear: 1410 },
} as const;

const formats = {
  default: 'YYYY/MM/DD',
  dash: 'YYYY-MM-DD',
  dot: 'YYYY.MM.DD',
  space: 'YYYY MM DD',
} as const;

const wheelCss = `.example-wheel-group { gap: 1.25rem; }
.example-wheel-item { font-variant-numeric: tabular-nums; }
.example-wheel-scroll { border-radius: 8px; background: #eef5f3; }
.example-wheel-indicator { background: #0f766e16; }`;

const inputCss = `.example-form-field {
  --wd-input-label-color: #24564a;
  --wd-input-border-color: #a2c5b7;
  --wd-input-background-color: #fff;
  --wd-input-background-disabled-color: #e4ede9;
  --wd-input-border-radius: 10px;
  --wd-input-border-error-color: #bb4560;
  --wd-input-error-text-color: #a12849;
}

.example-form-field .wd-input-field:not(:disabled) { cursor: pointer; }

.example-form-sheet {
  --wd-modal-max-width: min(34rem, calc(100vw - 20px));
  --wd-modal-bg: #f4fcf8;
  --wd-modal-bottom-border-radius: 24px;
  --wd-modal-title-color: #173c32;
  --wd-modal-close-color: #466c60;
  --wdp-wheel-picker-selected-color: #145746;
  --wdp-wheel-picker-unselected-color: #657971;
  --wdp-wheel-picker-indicator-border-color: #83bcaa;
  border: 1px solid #a2c5b7;
  border-bottom: 0;
}

.example-form-sheet .wd-wheel-picker-indicator { background: #19826514; }
.example-form-confirm { background: #145c4b; color: #fff; border-radius: 10px; }
.example-form-confirm:hover { background: #0c4638; }`;

const dialogCss = `.example-dialog { border: 1px solid #0f766e; }
.example-confirm { background: #0f766e; color: #fff; }`;

const themeCss = `.example-picker-theme {
  --wd-modal-border-radius: 12px;
  --wd-modal-bg: #f2faf7;
  --wd-input-border-color: #0f766e;
  --wd-button-border-radius: 8px;
  --wdp-wheel-picker-selected-color: #0f766e;
}`;

function Example({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <div className="docs-example">
      <div className="example-heading">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}

function ExampleOutput({ label, value }: { label: string; value: string }) {
  return (
    <div className="example-output">
      <span>{label}</span>
      <output dir="ltr" aria-label={label}>{value || '—'}</output>
    </div>
  );
}

function ExampleSelect({ label, value, onChange, dir, children }: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  dir?: 'ltr' | 'rtl';
  children: ReactNode;
}) {
  const id = useId();
  return (
    <div className="example-select">
      <label htmlFor={id}>{label}</label>
      <select id={id} dir={dir} value={value} onChange={(event) => onChange(event.currentTarget.value)}>
        {children}
      </select>
    </div>
  );
}

export function DateExamples({ locale }: { locale: Locale }) {
  const [calendarType, setCalendarType] = useState<NonNullable<DatepickerProps['calendarType']>>('miladi');
  const [displayFormat, setDisplayFormat] = useState<NonNullable<DatepickerProps['displayFormat']>>('dash');
  const preset = datePresets[calendarType];
  const [date, setDate] = useState<string>(datePresets.miladi.value);
  const [lastChange, setLastChange] = useState('');
  const fa = locale === 'fa';
  const label = fa ? 'تاریخ رزرو' : 'Booking date';
  const placeholder = formats[displayFormat];

  const snippet = `import { useState } from 'react';
import { WheelDatePicker } from 'persian-wheel-datepicker';

export function BookingDate() {
  const [date, setDate] = useState("${preset.value}");

  return (
    <>
      <WheelDatePicker
        calendarType="${calendarType}"
        minYear={${preset.minYear}}
        maxYear={${preset.maxYear}}
        displayFormat="${displayFormat}"
        value={date}
        onChange={setDate}
        input={{ label: ${JSON.stringify(label)}, placeholder: "${placeholder}" }}
      />
      <button type="button" onClick={() => setDate('')}>
        ${fa ? 'پاک کردن' : 'Clear'}
      </button>
    </>
  );
}`;

  return (
    <>
      <Example title={fa ? 'تقویم، بازه و قالب تاریخ' : 'Calendar, year range, and date format'} description={fa ? 'تقویم و قالب را تغییر دهید، سپس تاریخی را تأیید کنید تا مقدار خروجی را ببینید.' : 'Switch calendars or formats, then confirm a date to see the emitted value.'}>
        <div className="example-controls">
          <ExampleSelect label={fa ? 'تقویم' : 'Calendar'} value={calendarType} onChange={(value) => {
            const next = value === 'jalali' ? 'jalali' : 'miladi';
            setCalendarType(next);
            setDate(datePresets[next].value);
            setLastChange('');
          }}>
            <option value="miladi">{fa ? 'میلادی' : 'Gregorian'}</option>
            <option value="jalali">{fa ? 'شمسی' : 'Jalali'}</option>
          </ExampleSelect>
          <ExampleSelect dir="ltr" label={fa ? 'قالب تاریخ' : 'Date format'} value={displayFormat} onChange={(value) => {
            setDisplayFormat(value as typeof displayFormat);
            setLastChange('');
          }}>
            {Object.entries(formats).map(([format, pattern]) => <option key={format} value={format}>{pattern}</option>)}
          </ExampleSelect>
        </div>
        <div className="example-fields example-date">
          <WheelDatePicker
            calendarType={calendarType}
            minYear={preset.minYear}
            maxYear={preset.maxYear}
            value={date}
            displayFormat={displayFormat}
            input={{ label, placeholder }}
            onChange={(value) => {
              setDate(value);
              setLastChange(value);
            }}
          />
          <button type="button" className="secondary-button" disabled={!date} onClick={() => { setDate(''); setLastChange(''); }}>
            {fa ? 'پاک کردن' : 'Clear'}
          </button>
        </div>
        <ExampleOutput label={fa ? 'بازهٔ سال' : 'Year range'} value={`${preset.minYear}–${preset.maxYear}`} />
        <ExampleOutput label={fa ? 'خروجی onChange' : 'Last onChange value'} value={lastChange} />
      </Example>
      <Code value={snippet} locale={locale} />
    </>
  );
}

export function TimeExamples({ locale }: { locale: Locale }) {
  const [language, setLanguage] = useState(locale);
  const [lastChange, setLastChange] = useState('');
  const fa = locale === 'fa';
  const label = fa ? 'زمان شروع' : 'Start time';

  const snippet = `import { useState } from 'react';
import { WheelTimePicker } from 'persian-wheel-datepicker';

export function StartTime() {
  const [confirmedTime, setConfirmedTime] = useState('');

  return (
    <>
      <WheelTimePicker
        defaultValue="14:30"
        locale="${language}"
        onChange={setConfirmedTime}
        input={{ label: ${JSON.stringify(label)} }}
      />
      <output>{confirmedTime}</output>
    </>
  );
}`;

  return (
    <>
      <Example title={fa ? 'زمان ۲۴ ساعته و زبان انتخاب‌گر' : '24-hour time and picker locale'} description={fa ? 'زبان انتخاب‌گر را تغییر دهید و زمانی را تأیید کنید.' : 'Change the picker language, then confirm an hour and minute.'}>
        <div className="example-controls">
          <ExampleSelect label={fa ? 'زبان انتخاب‌گر' : 'Picker language'} value={language} onChange={(value) => setLanguage(value === 'fa' ? 'fa' : 'en')}>
            <option value="en" lang="en">English</option>
            <option value="fa" lang="fa">فارسی</option>
          </ExampleSelect>
        </div>
        <div className="example-fields example-time">
          <WheelTimePicker locale={language} defaultValue="14:30" input={{ label }} onChange={setLastChange} />
        </div>
        <ExampleOutput label={fa ? 'خروجی onChange' : 'Last onChange value'} value={lastChange} />
      </Example>
      <Code value={snippet} locale={locale} />
    </>
  );
}

function WheelOptions({ locale }: { locale: Locale }) {
  const [visibleCount, setVisibleCount] = useState<NonNullable<TimepickerProps['visibleCount']>>(5);
  const [itemHeight, setItemHeight] = useState(36);
  const fa = locale === 'fa';
  const label = fa ? 'پیش‌نمایش چرخ‌ها' : 'Wheel preview';
  const wheelProps = {
    visibleCount,
    itemHeight,
    indicatorBorderColor: '#0f766e',
    indicatorBorderWidth: 2,
    className: 'example-wheel-group',
    itemClassName: 'example-wheel-item',
    scrollContainerClassName: 'example-wheel-scroll',
    indicatorClassName: 'example-wheel-indicator',
  } as const;

  const snippet = `<WheelTimePicker
  defaultValue="14:30"
  locale="${locale}"
  input={{ label: ${JSON.stringify(label)} }}
  visibleCount={${visibleCount}}
  itemHeight={${itemHeight}}
  indicatorBorderColor="#0f766e"
  indicatorBorderWidth={2}
  className="example-wheel-group"
  itemClassName="example-wheel-item"
  scrollContainerClassName="example-wheel-scroll"
  indicatorClassName="example-wheel-indicator"
/>`;

  return (
    <>
      <h3 id="wheel-options">{fa ? 'تنظیمات چرخ‌ها' : 'Wheel options'}</h3>
      <Example title={fa ? 'سطرها، ارتفاع و نشانگر انتخاب' : 'Rows, height, and selection indicator'} description={fa ? 'تعداد سطرها و ارتفاع را تنظیم کنید، سپس چرخ‌ها را باز کنید.' : 'Set the visible row count and height, then open the picker.'}>
        <div className="example-controls">
          <ExampleSelect label={fa ? 'سطرهای نمایان' : 'Visible rows'} value={visibleCount} onChange={(value) => setVisibleCount(Number(value) as typeof visibleCount)}>
            {[1, 3, 5, 7].map((count) => <option key={count} value={count}>{count}</option>)}
          </ExampleSelect>
          <ExampleSelect label={fa ? 'ارتفاع سطر' : 'Row height'} value={itemHeight} onChange={(value) => setItemHeight(Number(value))}>
            {[32, 36, 40, 48].map((height) => <option key={height} value={height}>{height} px</option>)}
          </ExampleSelect>
        </div>
        <div className="example-fields example-time">
          <WheelTimePicker locale={locale} defaultValue="14:30" input={{ label }} {...wheelProps} />
        </div>
      </Example>
      <Code value={snippet} locale={locale} />
      <Code value={wheelCss} locale={locale} label="CSS" />
    </>
  );
}

function InputOptions({ locale }: { locale: Locale }) {
  const [disabled, setDisabled] = useState(false);
  const [rtl, setRtl] = useState(locale === 'fa');
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState('');
  const fa = locale === 'fa';
  const label = fa ? 'تاریخ قرار' : 'Appointment date';
  const applyLabel = fa ? 'تأیید تاریخ' : 'Apply date';
  const submitLabel = fa ? 'خواندن فرم' : 'Read form value';
  const required = fa ? 'یک تاریخ انتخاب کنید.' : 'Choose a date.';

  function readForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get('appointmentDate');
    setError(value ? '' : required);
    setSubmitted(value ? `appointmentDate=${value}` : '');
  }

  const snippet = `import { useState } from 'react';
import { WheelDatePicker } from 'persian-wheel-datepicker';

export function AppointmentForm() {
  const [date, setDate] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState('');

  return (
    <form onSubmit={(event) => {
      event.preventDefault();
      const value = new FormData(event.currentTarget).get('appointmentDate');
      setError(value ? '' : ${JSON.stringify(required)});
      setSubmitted(value ? 'appointmentDate=' + value : '');
    }}>
      <WheelDatePicker
        calendarType="miladi"
        displayFormat="dash"
        value={date}
        onChange={(value) => { setDate(value); setError(''); }}
        input={{
          label: ${JSON.stringify(label)},
          placeholder: "YYYY-MM-DD",
          name: "appointmentDate",
          disabled: ${disabled},
          rtl: ${rtl},
          error,
          className: "example-form-field",
        }}
        modal={{ placement: "bottom", title: ${JSON.stringify(label)}, rtl: ${fa}, className: "example-form-sheet" }}
        button={{ text: ${JSON.stringify(applyLabel)}, className: "example-form-confirm" }}
      />
      <button type="submit" disabled={${disabled}}>${submitLabel}</button>
      <output>{submitted}</output>
    </form>
  );
}`;

  return (
    <>
      <h3 id="input-options">{fa ? 'ظاهر و وضعیت فیلد' : 'Field styling and states'}</h3>
      <Example title={fa ? 'فیلد تاریخ با پنجرهٔ سفارشی' : 'Date field with a custom bottom sheet'} description={fa ? 'فیلد را باز کنید تا پنجره از پایین ظاهر شود. برای دیدن پیام خطا، فرم را بدون انتخاب تاریخ بخوانید.' : 'Open the date field to see the bottom sheet. Try reading the empty form to see its validation error.'}>
        <div className="example-controls">
          <label className="example-toggle"><input type="checkbox" checked={disabled} onChange={(event) => setDisabled(event.currentTarget.checked)} />{fa ? 'فیلد غیرفعال' : 'Disable field'}</label>
          <label className="example-toggle"><input type="checkbox" checked={rtl} onChange={(event) => setRtl(event.currentTarget.checked)} />{fa ? 'فیلد راست‌به‌چپ' : 'RTL field'}</label>
        </div>
        <form className="example-fields example-form" onSubmit={readForm}>
          <WheelDatePicker
            calendarType="miladi"
            displayFormat="dash"
            value={date}
            input={{ label, placeholder: 'YYYY-MM-DD', name: 'appointmentDate', error, disabled, rtl, className: 'example-form-field' }}
            modal={{ placement: 'bottom', title: label, rtl: fa, className: 'example-form-sheet' }}
            button={{ text: applyLabel, className: 'example-form-confirm' }}
            onChange={(value) => { setDate(value); setError(''); setSubmitted(''); }}
          />
          <button className="secondary-button" type="submit" disabled={disabled}>{submitLabel}</button>
        </form>
        <ExampleOutput label={fa ? 'مقدار فرم' : 'FormData output'} value={submitted} />
      </Example>
      <Code value={snippet} locale={locale} />
      <Code value={inputCss} locale={locale} label="CSS" />
    </>
  );
}

function DialogOptions({ locale }: { locale: Locale }) {
  const [placement, setPlacement] = useState<NonNullable<DatepickerModalProps['placement']>>('bottom');
  const [size, setSize] = useState<NonNullable<DatepickerButtonProps['size']>>('large');
  const [rtl, setRtl] = useState(locale === 'fa');
  const fa = locale === 'fa';
  const title = fa ? 'زمان قرار' : 'Appointment time';
  const save = fa ? 'ذخیرهٔ زمان' : 'Save time';

  const snippet = `<WheelTimePicker
  defaultValue="18:45"
  locale="${locale}"
  input={{ label: ${JSON.stringify(title)} }}
  modal={{
    title: ${JSON.stringify(title)},
    placement: "${placement}",
    rtl: ${rtl},
    closeIcon: <span aria-hidden="true">✕</span>,
    className: "example-dialog",
  }}
  button={{
    size: "${size}",
    text: ${JSON.stringify(save)},
    className: "example-confirm",
  }}
/>`;

  return (
    <>
      <h3 id="modal-button-options">{fa ? 'گزینه‌های پنجره و دکمه' : 'Dialog and button options'}</h3>
      <Example title={fa ? 'جایگاه پنجره و دکمهٔ تأیید' : 'Dialog placement and confirmation button'} description={fa ? 'جایگاه، جهت پنجره و اندازهٔ دکمه را تغییر دهید، سپس فیلد زمان را باز کنید.' : 'Choose the placement, direction, and button size, then open the time field.'}>
        <div className="example-controls">
          <ExampleSelect label={fa ? 'جایگاه پنجره' : 'Dialog placement'} value={placement} onChange={(value) => setPlacement(value === 'center' ? 'center' : 'bottom')}>
            <option value="bottom">{fa ? 'پایین' : 'Bottom sheet'}</option>
            <option value="center">{fa ? 'مرکز' : 'Center'}</option>
          </ExampleSelect>
          <ExampleSelect label={fa ? 'اندازهٔ دکمه' : 'Button size'} value={size} onChange={(value) => setSize(value as typeof size)}>
            <option value="small">{fa ? 'کوچک' : 'Small'}</option>
            <option value="medium">{fa ? 'متوسط' : 'Medium'}</option>
            <option value="large">{fa ? 'بزرگ' : 'Large'}</option>
          </ExampleSelect>
          <label className="example-toggle"><input type="checkbox" checked={rtl} onChange={(event) => setRtl(event.currentTarget.checked)} />{fa ? 'پنجرهٔ راست‌به‌چپ' : 'RTL dialog'}</label>
        </div>
        <div className="example-fields example-time">
          <WheelTimePicker
            locale={locale}
            defaultValue="18:45"
            input={{ label: title }}
            modal={{ title, placement, rtl, className: 'example-dialog', closeIcon: <span aria-hidden="true">✕</span> }}
            button={{ size, text: save, className: 'example-confirm' }}
          />
        </div>
      </Example>
      <Code value={snippet} locale={locale} />
      <Code value={dialogCss} locale={locale} label="CSS" />
    </>
  );
}

export function StylingExamples({ locale }: { locale: Locale }) {
  const fa = locale === 'fa';
  const themeLabel = fa ? 'انتخاب‌گر با پوستهٔ سفارشی' : 'Themed picker';
  return (
    <>
      <style>{[wheelCss, inputCss, dialogCss, themeCss].join('\n')}</style>
      <WheelOptions locale={locale} />
      <InputOptions locale={locale} />
      <DialogOptions locale={locale} />
      <h3 id="css-variables">{fa ? 'متغیرهای CSS' : 'CSS variables'}</h3>
      <Example title={fa ? 'پوستهٔ مخصوص یک انتخاب‌گر' : 'Theme a single picker'} description={fa ? 'فیلد را باز کنید تا رنگ پس‌زمینه و نشانگر سفارشی را ببینید.' : 'Open the field to see CSS variables change the dialog and selected values.'}>
        <div className="example-fields example-time example-picker-theme">
          <WheelTimePicker locale={locale} defaultValue="14:30" input={{ label: themeLabel }} />
        </div>
      </Example>
      <Code value={`<div className="example-picker-theme">
  <WheelTimePicker defaultValue="14:30" locale="${locale}" />
</div>`} locale={locale} />
      <Code value={themeCss} locale={locale} label="CSS" />
      <a className="docs-link" href={`${repository}#-customization-via-css-variables`}>{fa ? 'فهرست متغیرهای CSS در گیت‌هاب' : 'Full CSS variable list on GitHub'}</a>
    </>
  );
}
