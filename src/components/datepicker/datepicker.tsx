import React, { useEffect, useMemo, useState } from 'react';
import { gregorianToJalali, jalaliToGregorian } from '../../utils/jalali-date';
import Button from '../button/button';
import Input from '../input/input';
import Modal from '../modal/modal';
import type { DatepickerProps } from '../types';
import WheelPicker from '../wheel-picker/wheel-picker';
import { DEFAULT_MIN_YEARS, gregorianMonths, jalaliMonths } from './constants/constants';
import { clampDate, getCurrentDate, getDaysInMonth, isValidDate, parseDate, type CalendarDate, type CalendarType } from './helper/date-utils';
import { formatDateWithCustomFormat } from './helper/format-utils';
import { generateDays, generateYears } from './helper/wheel-utils';
import './datepicker.css';

function validYear(year: number | undefined, fallback: number): number {
  return year !== undefined && Number.isInteger(year) && year >= 1 && year <= 9999 ? year : fallback;
}

const WheelDatePicker: React.FC<DatepickerProps> = ({
  value,
  defaultValue,
  onChange,
  minYear: minYearProp,
  maxYear: maxYearProp,
  className,
  input,
  modal,
  calendarType = 'jalali',
  displayFormat = 'default',
  button,
  ...wheelPickerProps
}) => {
  const rtl = calendarType === 'jalali';
  const months = rtl ? jalaliMonths : gregorianMonths;
  const today = getCurrentDate(calendarType);
  const maxYear = validYear(maxYearProp, Math.max(today.year, validYear(minYearProp, today.year)));
  const minYear = Math.min(validYear(minYearProp, DEFAULT_MIN_YEARS[calendarType]), maxYear);
  const [stored, setStored] = useState<{ date: CalendarDate | null; calendar: CalendarType }>(() => ({
    date: parseDate(defaultValue, calendarType),
    calendar: calendarType
  }));
  const selected = useMemo(() => {
    let date = value === undefined ? stored.date : parseDate(value, calendarType);
    if (date && value === undefined && stored.calendar !== calendarType) {
      const convert = calendarType === 'jalali' ? gregorianToJalali : jalaliToGregorian;
      date = convert(date.year, date.month, date.day);
    }
    return date && isValidDate(date, calendarType) && date.year >= minYear && date.year <= maxYear
      ? date
      : null;
  }, [value, stored, calendarType, minYear, maxYear]);

  const [draft, setDraft] = useState<CalendarDate | null>(null);
  const isOpen = draft !== null && !input?.disabled;
  const resetDraft = () => clampDate(selected ?? today, calendarType, minYear, maxYear);
  const { year: todayYear, month: todayMonth, day: todayDay } = today;

  useEffect(() => {
    setDraft(current => current && clampDate(
      selected ?? { year: todayYear, month: todayMonth, day: todayDay },
      calendarType,
      minYear,
      maxYear
    ));
  }, [selected, todayYear, todayMonth, todayDay, calendarType, minYear, maxYear]);

  useEffect(() => {
    if (input?.disabled) setDraft(null);
  }, [input?.disabled]);

  const years = useMemo(() => generateYears(minYear, maxYear), [minYear, maxYear]);
  const current = draft && clampDate(draft, calendarType, minYear, maxYear);
  const dayCount = current ? getDaysInMonth(current, calendarType) : 0;
  const days = useMemo(() => generateDays(dayCount), [dayCount]);
  const pickerLabel = rtl ? 'انتخاب تاریخ' : 'Choose date';

  const update = (field: keyof CalendarDate, next: number) => {
    setDraft(previous => previous && clampDate({ ...previous, [field]: next }, calendarType, minYear, maxYear));
  };

  const confirm = () => {
    if (!current || !isValidDate(current, calendarType)) return;
    if (value === undefined) setStored({ date: current, calendar: calendarType });
    setDraft(null);
    onChange?.(formatDateWithCustomFormat(current, displayFormat));
  };

  const columns = current && {
    year: { items: years, value: String(current.year), label: rtl ? 'سال' : 'Year' },
    month: { items: months, value: months[current.month - 1], label: rtl ? 'ماه' : 'Month' },
    day: { items: days, value: String(current.day), label: rtl ? 'روز' : 'Day' }
  };
  const order: (keyof CalendarDate)[] = rtl ? ['day', 'month', 'year'] : ['year', 'month', 'day'];
  const open = () => {
    if (!input?.disabled) setDraft(resetDraft());
  };

  return (
    <>
      <Input
        rtl={rtl}
        {...input}
        value={selected ? formatDateWithCustomFormat(selected, displayFormat) : ''}
        aria-label={input?.label || pickerLabel}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={open}
        onKeyDown={event => {
          if (event.key === 'Enter' || event.key === ' ' || event.key === 'ArrowDown') {
            event.preventDefault();
            open();
          }
        }}
      />
      <Modal
        ariaLabel={pickerLabel}
        closeLabel={rtl ? 'بستن' : 'Close'}
        rtl={rtl}
        {...modal}
        isOpen={isOpen}
        onClose={() => setDraft(null)}
      >
        <div className={`wd-datepicker-modal-content ${rtl ? 'wd-datepicker-rtl' : ''}`}>
          <div className={`wd-datepicker-wheels-container ${className || ''}`}>
            {columns && order.map(field => (
              <WheelPicker
                key={field}
                {...wheelPickerProps}
                {...columns[field]}
                containerClassName="wd-datepicker-wheel-container"
                onChange={item => update(field, field === 'month' ? months.indexOf(item) + 1 : Number(item))}
              />
            ))}
          </div>
          <Button
            size={button?.size}
            className={`wd-datepicker-confirm-button ${button?.className || ''}`.trim()}
            onClick={confirm}
          >
            {button?.text || (rtl ? 'تایید' : 'set')}
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default WheelDatePicker;
