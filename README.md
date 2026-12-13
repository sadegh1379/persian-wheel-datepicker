<p align="center">
  <img src="./assets/buildix.svg" alt="Buildix" width="72" />
</p>

<h1 align="center">Persian Wheel Datepicker</h1>

<p align="center">
  React wheel pickers for Jalali and Gregorian dates and 24-hour time. Both pickers support keyboard navigation, right-to-left layouts, and configurable dialogs.
</p>

<p align="center">
  <a href="https://persian-wheel-datepicker.vercel.app/">Live Demo</a> -
  <a href="https://persian-wheel-datepicker.vercel.app/docs/">Docs</a>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/persian-wheel-datepicker"><img src="https://img.shields.io/npm/v/persian-wheel-datepicker?style=flat" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/persian-wheel-datepicker"><img src="https://img.shields.io/npm/dw/persian-wheel-datepicker?style=flat" alt="Weekly npm downloads" /></a>
  <a href="https://github.com/sadegh1379/persian-wheel-datepicker"><img src="https://img.shields.io/github/stars/sadegh1379/persian-wheel-datepicker?style=flat" alt="GitHub stars" /></a>
</p>

## Demos

<p align="center">
  <img src="https://i.postimg.cc/nzc8t5p5/jalali-demo.gif" alt="Jalali date picker in a bottom sheet" width="23%" />
  <img src="https://i.postimg.cc/pdBN4xbz/miladi-demo.gif" alt="Gregorian date picker in a bottom sheet" width="23%" />
  <img src="https://i.postimg.cc/0NvRVj39/miladi-center-demo.gif" alt="Gregorian date picker in a centered dialog" width="23%" />
  <img src="https://i.postimg.cc/MpVJ0V9s/jalali-center-demo.gif" alt="Jalali date picker in a centered dialog" width="23%" />
</p>

## Quick start

```bash
npm install persian-wheel-datepicker
```

Import the stylesheet once, alongside the picker components or at your app's entry point.

```tsx
import { useState } from 'react';
import { WheelDatePicker, WheelTimePicker } from 'persian-wheel-datepicker';
import 'persian-wheel-datepicker/dist/index.css';

export default function AppointmentPickers() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('14:30');

  return (
    <>
      <WheelDatePicker
        calendarType="jalali"
        value={date}
        onChange={setDate}
        input={{ label: 'Appointment date' }}
      />
      <WheelTimePicker
        locale="en"
        value={time}
        onChange={setTime}
        input={{ label: 'Appointment time' }}
      />
    </>
  );
}
```

The examples above use controlled values. You can also pass `defaultValue` for an initial selection and let the picker manage its own state. Both pickers call `onChange` when the user confirms a selection. Closing the dialog discards unconfirmed changes.

## Date picker

`WheelDatePicker` defaults to the Jalali calendar. Use `calendarType="miladi"` for Gregorian dates. The example below limits the selectable years to 2025–2030, displays dates with hyphens, and opens a centered dialog.

```tsx
<WheelDatePicker
  calendarType="miladi"
  defaultValue="2026-04-14"
  minYear={2025}
  maxYear={2030}
  displayFormat="dash"
  input={{ label: 'Booking date', placeholder: 'YYYY-MM-DD' }}
  modal={{ placement: 'center', title: 'Choose a booking date' }}
/>
```

Date values accept slashes, hyphens, dots, or spaces. `displayFormat` controls the displayed value and the string emitted by `onChange`. Controlled values are interpreted in the active calendar. An uncontrolled selection keeps the same day when the calendar changes, provided it falls inside the new year range. Invalid or out-of-range dates display as empty.

[Date picker examples](https://persian-wheel-datepicker.vercel.app/docs/#date)

## Time picker

`WheelTimePicker` uses separate hour and minute wheels and accepts and emits zero-padded `HH:mm` values from `00:00` to `23:59`. The default locale is Persian (`fa`). Use `locale="en"` for English labels. An empty picker opens on the current local time.

```tsx
<WheelTimePicker
  defaultValue="14:30"
  locale="en"
  onChange={(time) => console.log(time)}
  input={{ label: 'Start time' }}
  button={{ text: 'Save time' }}
/>
```

[Time picker examples](https://persian-wheel-datepicker.vercel.app/docs/#time)

## Props and customization

| What to configure | Props |
| --- | --- |
| Selection | `value`, `defaultValue`, `onChange` |
| Calendar, year range, and date format | `calendarType`, `minYear`, `maxYear`, `displayFormat` |
| Time picker language | `locale` |
| Wheel size and selection indicator | `visibleCount`, `itemHeight`, `indicatorBorderColor`, `indicatorBorderWidth` |
| CSS classes | `className`, `itemClassName`, `scrollContainerClassName`, `indicatorClassName` |
| Input field | `input.label`, `input.placeholder`, `input.name`, `input.error`, `input.disabled`, `input.rtl`, `input.className` |
| Dialog | `modal.title`, `modal.placement`, `modal.rtl`, `modal.closeIcon`, `modal.className` |
| Confirmation button | `button.text`, `button.size`, `button.className` |

`modal.placement` defaults to `bottom`. Use `center` for a centered dialog. Set `visibleCount` to 1, 3, 5, or 7 rows. `itemHeight` defaults to 40 pixels, and `indicatorBorderWidth` takes a number in pixels.

[Full props reference](https://persian-wheel-datepicker.vercel.app/docs/#api) · [Live customization examples](https://persian-wheel-datepicker.vercel.app/docs/#styling)

## 🎨 Customization via CSS Variables

Set CSS variables on a wrapper around the picker to scope your theme to that instance.

```css
.appointment-picker {
  --wd-modal-bottom-border-radius: 24px;
  --wd-input-border-color: #0f766e;
  --wdp-wheel-picker-selected-color: #0f766e;
}
```

<details>
<summary>CSS variable defaults</summary>

```css
:root {
  /* Date picker */
  --wd-datepicker-gap: 0.5rem;
  --wd-datepicker-padding-bottom: 0;
  --wd-datepicker-text-align-rtl: right;

  /* Wheel */
  --wdp-wheel-picker-selected-font-weight: 600;
  --wdp-wheel-picker-selected-font-size: 1.125rem;
  --wdp-wheel-picker-selected-line-height: 1.75rem;
  --wdp-wheel-picker-selected-color: #212121;
  --wdp-wheel-picker-unselected-color: #bdbdbd;
  --wdp-wheel-picker-unselected-font-size: 0.875rem;
  --wdp-wheel-picker-unselected-line-height: 1.25rem;
  --wdp-wheel-picker-transition-duration: 200ms;
  --wdp-wheel-picker-indicator-border-color: #e0e0e0;

  /* Modal */
  --wd-modal-overlay-bg: rgba(0, 0, 0, 0.5);
  --wd-modal-overlay-z-index: 1000;
  --wd-modal-overlay-padding: 1rem;
  --wd-modal-bg: #ffffff;
  --wd-modal-border-radius: 0.5rem;
  --wd-modal-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  --wd-modal-max-width: 40vw;
  --wd-modal-max-height: 90vh;
  --wd-modal-animation-duration: 0.2s;
  --wd-modal-bottom-margin: 10px;
  --wd-modal-bottom-border-radius: 16px;
  --wd-modal-bottom-shadow: 0 -2px 16px rgba(0, 0, 0, 0.2);
  --wd-modal-bottom-animation-duration: 0.3s;
  --wd-modal-bottom-z-index: 1050;
  --wd-modal-header-margin: 15px;
  --wd-modal-header-border-color: #e5e7eb;
  --wd-modal-title-font-size: 1.125rem;
  --wd-modal-title-font-weight: 600;
  --wd-modal-title-color: #111827;
  --wd-modal-close-font-size: 1.5rem;
  --wd-modal-close-color: #6b7280;
  --wd-modal-close-padding: 0.25rem;
  --wd-modal-close-border-radius: 0.25rem;
  --wd-modal-close-transition-duration: 0.15s;
  --wd-modal-close-min-width: 2rem;
  --wd-modal-close-min-height: 2rem;
  --wd-modal-content-padding: 15px;
  --wd-modal-content-max-height: calc(90vh - 120px);

  /* Input */
  --wd-input-border-color: #d1d5db;
  --wd-input-border-error-color: #ef4444;
  --wd-input-background-color: #ffffff;
  --wd-input-background-disabled-color: #f9fafb;
  --wd-input-text-color: #111827;
  --wd-input-text-disabled-color: #6b7280;
  --wd-input-label-color: #374151;
  --wd-input-error-text-color: #ef4444;
  --wd-input-gap: 0.3rem;
  --wd-input-padding: 0.75rem;
  --wd-input-border-radius: 0.375rem;
  --wd-input-error-margin-top: 0.1rem;
  --wd-input-font-size: 0.875rem;
  --wd-input-error-font-size: 0.75rem;
  --wd-input-font-weight: 500;
  --wd-input-transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
  --wd-input-error-focus-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
  --wd-input-border-width: 1px;

  /* Button */
  --wd-button-border-radius: 0.375rem;
  --wd-button-font-weight: 500;
  --wd-button-transition: all 0.15s ease-in-out;
  --wd-button-small-padding: 0.5rem 1rem;
  --wd-button-small-font-size: 0.75rem;
  --wd-button-medium-padding: 0.75rem 1.5rem;
  --wd-button-medium-font-size: 0.875rem;
  --wd-button-large-padding: 1rem 2rem;
  --wd-button-large-font-size: 1rem;
  --wd-button-secondary-hover-bg: #4b5563;
  --wd-button-secondary-active-bg: #374151;
}
```

</details>

## Development

Run `npm ci` from the repository root, then use the project scripts below.

| Command | Purpose |
| --- | --- |
| `npm run dev:site` | Start the demo and English and Persian docs locally. |
| `npm run build:site` | Build the Vercel site into `docs-site/dist`. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Check TypeScript for the package and docs site. |
| `npm test` | Run the Vitest calendar and picker tests. |
| `npm run build` | Build the npm package into `dist`. |

## License

MIT

## Support

<a href="https://www.coffeebede.com/sadegh79"><img width="25%" src="https://coffeebede.ir/DashboardTemplateV2/app-assets/images/banner/default-yellow.svg" alt="Support the project on Coffee Bede" /></a>
