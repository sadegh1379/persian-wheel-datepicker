const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { after, afterEach, test } = require('node:test');
const ts = require('typescript');
const { JSDOM } = require('jsdom');

for (const extension of ['.ts', '.tsx']) {
  require.extensions[extension] = (module, filename) => {
    const { outputText } = ts.transpileModule(readFileSync(filename, 'utf8'), {
      fileName: filename,
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true
      }
    });
    module._compile(outputText, filename);
  };
}
require.extensions['.css'] = () => {};

const dom = new JSDOM('<!doctype html><html><body></body></html>');
global.window = dom.window;
global.document = dom.window.document;
global.HTMLElement = dom.window.HTMLElement;
global.IS_REACT_ACT_ENVIRONMENT = true;

const { act, createElement: h } = require('react');
const { createRoot } = require('react-dom/client');
const { WheelDatePicker, WheelTimePicker } = require('../src/index');
const Wheel = require('../src/components/wheel-picker/wheel-picker').default;
const Modal = require('../src/components/modal/modal').default;
const Input = require('../src/components/input/input').default;
const Button = require('../src/components/button/button').default;
const gregorian = require('../src/utils/gregorian-date');
const jalali = require('../src/utils/jalali-date');
const { parseDate, clampDate } = require('../src/components/datepicker/helper/date-utils');
const { formatDateWithCustomFormat } = require('../src/components/datepicker/helper/format-utils');
const { generateYears, generateDays } = require('../src/components/datepicker/helper/wheel-utils');
const { DEFAULT_MIN_YEARS, jalaliMonths, gregorianMonths } = require('../src/components/datepicker/constants/constants');

const cleanups = [];
afterEach(() => {
  while (cleanups.length) cleanups.pop()();
  document.body.style.overflow = '';
});
after(() => dom.window.close());

function mount(element) {
  const container = document.body.appendChild(document.createElement('div'));
  const root = createRoot(container);
  const remove = () => {
    act(() => root.unmount());
    container.remove();
  };
  cleanups.push(remove);
  const render = next => act(() => root.render(next));
  render(element);
  return { container, render, remove };
}

const click = element => act(() => element.click());
const key = (element, name, shiftKey = false) => act(() => element.dispatchEvent(
  new window.KeyboardEvent('keydown', { key: name, shiftKey, bubbles: true, cancelable: true })
));
const dialog = container => container.querySelector('[role="dialog"]');
const wheel = (container, label) => container.querySelector(`[role="spinbutton"][aria-label="${label}"]`);
const confirm = container => click(container.querySelector('.wd-datepicker-confirm-button'));

test('time picker cancels draft changes and confirms zero-padded 24-hour values', () => {
  const changes = [];
  const { container } = mount(h(WheelTimePicker, {
    defaultValue: '00:00', locale: 'en', onChange: value => changes.push(value)
  }));
  const input = container.querySelector('input');
  input.focus();
  key(input, 'Enter');
  key(wheel(container, 'Hour'), 'End');
  key(wheel(container, 'Hour'), 'Escape');
  assert.equal(input.value, '00:00');
  assert.deepEqual(changes, []);
  assert.equal(document.activeElement, input);

  click(input);
  key(wheel(container, 'Hour'), 'End');
  key(wheel(container, 'Minute'), 'End');
  confirm(container);
  assert.equal(input.value, '23:59');
  assert.deepEqual(changes, ['23:59']);
});

test('controlled time picker validates values and synchronizes an open dialog', () => {
  const changes = [];
  const props = { onChange: value => changes.push(value) };
  const { container, render } = mount(h(WheelTimePicker, { ...props, value: '24:00' }));
  const input = container.querySelector('input');
  assert.equal(input.value, '');
  click(input);
  render(h(WheelTimePicker, { ...props, value: '09:05' }));
  assert.equal(wheel(container, 'ساعت').getAttribute('aria-valuetext'), '09');
  key(wheel(container, 'دقیقه'), 'ArrowUp');
  confirm(container);
  assert.deepEqual(changes, ['09:06']);
  assert.equal(input.value, '09:05');
  click(input);
  render(h(WheelTimePicker, { ...props, value: '09:05', input: { disabled: true } }));
  assert.equal(dialog(container), null);
});

test('Gregorian dates validate leap years, early years and malformed input', () => {
  assert.equal(gregorian.parseGregorianDate('1900/02/29'), null);
  assert.deepEqual(gregorian.parseGregorianDate('2000/02/29'), { year: 2000, month: 2, day: 29 });
  assert.equal(gregorian.parseGregorianDate('2024/13/01'), null);
  assert.equal(gregorian.parseGregorianDate('2024/02/31'), null);
  assert.equal(gregorian.getDaysInGregorianMonth(4, 2), 29);
  assert.equal(gregorian.formatGregorianDate({ year: 4, month: 2, day: 1 }), '0004/02/01');
  assert.equal(gregorian.isValidGregorianDate({ year: 2024, month: 2, day: NaN }), false);
  assert.equal(gregorian.isValidGregorianDate(gregorian.getCurrentGregorianDate()), true);
});

test('Jalali dates validate Esfand and round-trip a Gregorian conversion', () => {
  const date = { year: 1399, month: 12, day: 30 };
  assert.equal(jalali.isLeapJalaliYear(1399), true);
  assert.equal(jalali.isLeapJalaliYear(1400), false);
  assert.equal(jalali.getDaysInJalaliMonth(1400, 12), 29);
  assert.equal(jalali.parseJalaliDate('1400/12/30'), null);
  assert.deepEqual(jalali.parseJalaliDate(jalali.formatJalaliDate(date)), date);
  assert.deepEqual(jalali.jalaliToGregorian(1399, 12, 30), { year: 2021, month: 3, day: 20 });
  assert.deepEqual(jalali.gregorianToJalali(2021, 3, 20), date);
  assert.equal(jalali.isValidJalaliDate(jalali.getCurrentJalaliDate()), true);
});

test('date helpers round-trip supported formats and clamp boundaries', () => {
  const date = { year: 2024, month: 2, day: 29 };
  for (const [format, expected] of Object.entries({
    default: '2024/02/29', dash: '2024-02-29', dot: '2024.02.29', space: '2024 02 29'
  })) {
    assert.equal(formatDateWithCustomFormat(date, format), expected);
    assert.deepEqual(parseDate(expected, 'miladi'), date);
  }
  assert.equal(parseDate('2023-02-29', 'miladi'), null);
  assert.equal(parseDate('1400.12.30', 'jalali'), null);
  assert.equal(parseDate('2024.02/29', 'miladi'), null);
  assert.deepEqual(clampDate(date, 'miladi', 2025, 2030), { year: 2025, month: 1, day: 1 });
  assert.deepEqual(clampDate(date, 'miladi', 2020, 2023), { year: 2023, month: 12, day: 31 });
  assert.deepEqual(clampDate({ ...date, year: 2023 }, 'miladi', 2020, 2025), { year: 2023, month: 2, day: 28 });
  assert.deepEqual(generateYears(1399, 1401), ['1399', '1400', '1401']);
  assert.deepEqual(generateDays(3), ['1', '2', '3']);
  assert.deepEqual(DEFAULT_MIN_YEARS, { jalali: 1300, miladi: 1900 });
  assert.equal(jalaliMonths.length, 12);
  assert.equal(gregorianMonths.length, 12);
});

test('input associates its label and exposes disabled and error states', () => {
  const { container } = mount(h(Input, { label: 'Birth date', name: 'birthdate', error: 'Invalid', disabled: true }));
  const input = container.querySelector('input');
  assert.match(input.labels[0].textContent, /Birth date/);
  assert.equal(input.getAttribute('aria-invalid'), 'true');
  assert.equal(input.getAttribute('aria-description'), 'Invalid');
  assert.equal(input.disabled, true);
  assert.equal(input.readOnly, true);
  assert.equal(input.name, 'birthdate');
});

test('button invokes its action inside a form without submitting it', () => {
  let clicks = 0;
  let submits = 0;
  const { container } = mount(h('form', { onSubmit: event => { event.preventDefault(); submits++; } },
    h(Button, { onClick: () => clicks++, size: 'large' }, 'Confirm')));
  click(container.querySelector('button'));
  assert.equal(clicks, 1);
  assert.equal(submits, 0);
  assert.match(container.querySelector('button').className, /wd-button-large/);
});

test('modal restores focus and preserves the body lock across multiple dialogs', () => {
  document.body.style.overflow = 'scroll';
  const trigger = document.body.appendChild(document.createElement('button'));
  cleanups.push(() => trigger.remove());
  trigger.focus();
  let closed = 0;
  const modal = h(Modal, { isOpen: true, ariaLabel: 'Calendar', closeLabel: 'Close', onClose: () => closed++ });
  const first = mount(modal);
  const second = mount(modal);
  assert.equal(document.body.style.overflow, 'hidden');
  assert.equal(dialog(second.container).getAttribute('aria-label'), 'Calendar');
  const close = second.container.querySelector('button');
  key(close, 'Tab');
  assert.equal(document.activeElement, close);
  key(close, 'Escape');
  assert.equal(closed, 1);
  second.render(null);
  assert.equal(document.body.style.overflow, 'hidden');
  assert.equal(document.activeElement, first.container.querySelector('button'));
  first.render(null);
  assert.equal(document.body.style.overflow, 'scroll');
  assert.equal(document.activeElement, trigger);
});

test('wheel synchronizes silently and reports keyboard, click and native scroll changes once', () => {
  const changes = [];
  const onChange = value => changes.push(value);
  const props = { items: ['1', '2', '3'], label: 'Day', itemHeight: 30, onChange };
  const { container, render } = mount(h(Wheel, { ...props, value: '3' }));
  const control = wheel(container, 'Day');
  const scroll = () => act(() => control.dispatchEvent(new window.Event('scroll')));
  assert.equal(control.scrollTop, 60);
  scroll();
  assert.deepEqual(changes, []);
  key(control, 'Home');
  scroll();
  assert.deepEqual(changes, ['1']);
  render(h(Wheel, { ...props, value: '1' }));
  click(control.querySelectorAll('.wd-wheel-picker-item')[1]);
  scroll();
  assert.deepEqual(changes, ['1', '2']);
  render(h(Wheel, { ...props, value: '2' }));
  control.scrollTop = 60;
  scroll();
  assert.deepEqual(changes, ['1', '2', '3']);
  render(h(Wheel, { ...props, items: ['1'], value: '1', itemHeight: 20 }));
  assert.equal(control.scrollTop, 0);
  scroll();
  assert.deepEqual(changes, ['1', '2', '3']);
});

test('uncontrolled picker commits, cancels, reformats and converts calendars', () => {
  const changes = [];
  const props = { defaultValue: '2024/01/31', calendarType: 'miladi', onChange: value => changes.push(value) };
  const { container, render } = mount(h(WheelDatePicker, props));
  const input = container.querySelector('input');
  input.focus();
  key(input, 'Enter');
  assert.equal(input.getAttribute('aria-expanded'), 'true');
  key(wheel(container, 'Month'), 'ArrowUp');
  assert.equal(wheel(container, 'Day').getAttribute('aria-valuetext'), '29');
  key(wheel(container, 'Month'), 'Escape');
  assert.equal(dialog(container), null);
  assert.equal(document.activeElement, input);
  assert.equal(input.value, '2024/01/31');
  click(input);
  key(wheel(container, 'Month'), 'ArrowUp');
  confirm(container);
  assert.equal(input.value, '2024/02/29');
  assert.deepEqual(changes, ['2024/02/29']);
  render(h(WheelDatePicker, { ...props, displayFormat: 'dash' }));
  assert.equal(input.value, '2024-02-29');
  render(h(WheelDatePicker, { ...props, calendarType: 'jalali' }));
  assert.equal(input.value, '1402/12/10');
});

test('controlled picker respects parent value, bounds, and calendar prop changes', () => {
  const changes = [];
  const props = { calendarType: 'miladi', minYear: 2020, maxYear: 2024, onChange: value => changes.push(value) };
  const { container, render } = mount(h(WheelDatePicker, { ...props, value: '2025/01/01' }));
  const input = container.querySelector('input');
  assert.equal(input.value, '');
  click(input);
  assert.equal(wheel(container, 'Year').getAttribute('aria-valuetext'), '2024');
  confirm(container);
  assert.equal(input.value, '');
  assert.match(changes[0], /^2024\//);
  render(h(WheelDatePicker, { ...props, value: '2024/02/29', displayFormat: 'dot' }));
  assert.equal(input.value, '2024.02.29');
  render(h(WheelDatePicker, { calendarType: 'jalali', maxYear: 1500, value: '1400/12/30' }));
  assert.equal(input.value, '');
  render(h(WheelDatePicker, { calendarType: 'jalali', maxYear: 1500, value: '1400/12/29' }));
  assert.equal(input.value, '1400/12/29');
});

test('blank picker can commit and disabling it closes the dialog', () => {
  const { container, render } = mount(h(WheelDatePicker, { calendarType: 'jalali', minYear: 1400, maxYear: 1400 }));
  const input = container.querySelector('input');
  assert.equal(input.value, '');
  click(input);
  confirm(container);
  assert.match(input.value, /^1400\//);
  click(input);
  render(h(WheelDatePicker, { input: { disabled: true } }));
  assert.equal(dialog(container), null);
  click(input);
  assert.equal(dialog(container), null);
});

test('changing year limits while open resets the draft to a selectable date', () => {
  const changes = [];
  const props = { value: '1403/12/30', calendarType: 'jalali', minYear: 1400, maxYear: 1405,
    onChange: value => changes.push(value) };
  const { container, render } = mount(h(WheelDatePicker, props));
  const input = container.querySelector('input');
  click(input);
  key(wheel(container, 'سال'), 'ArrowUp');
  assert.equal(wheel(container, 'روز').getAttribute('aria-valuetext'), '29');

  render(h(WheelDatePicker, { ...props, minYear: 1405, maxYear: 1402 }));
  const year = wheel(container, 'سال');
  assert.equal(year.getAttribute('aria-valuemin'), '1');
  assert.equal(year.getAttribute('aria-valuemax'), '1');
  assert.equal(year.getAttribute('aria-valuetext'), '1402');
  confirm(container);
  assert.match(changes[0], /^1402\//);
});

test('confirm and close actions in a form do not submit', () => {
  let submits = 0;
  const { container } = mount(h('form', {
    onSubmit: event => { event.preventDefault(); submits++; }
  }, h(WheelDatePicker, { defaultValue: '2024/02/29', calendarType: 'miladi' })));
  const input = container.querySelector('input');
  input.focus();
  key(input, 'Enter');
  const close = container.querySelector('.wd-modal-close');
  const set = container.querySelector('.wd-datepicker-confirm-button');
  assert.equal(document.activeElement, close);
  key(close, 'Tab', true);
  assert.equal(document.activeElement, set);
  key(set, 'Tab');
  assert.equal(document.activeElement, close);
  click(close);
  click(input);
  confirm(container);
  assert.equal(submits, 0);
});
