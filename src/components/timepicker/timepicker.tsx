import React, { useEffect, useState } from 'react';
import Button from '../button/button';
import Input from '../input/input';
import Modal from '../modal/modal';
import type { TimepickerProps } from '../types';
import WheelPicker from '../wheel-picker/wheel-picker';
import '../datepicker/datepicker.css';

const pad = (value: number) => String(value).padStart(2, '0');
const hours = Array.from({ length: 24 }, (_, index) => pad(index));
const minutes = Array.from({ length: 60 }, (_, index) => pad(index));

function parseTime(value?: string): string {
  return value?.length === 5 && /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(value) ? value : '';
}

function getCurrentTime(): string {
  const now = new Date();
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

const WheelTimePicker: React.FC<TimepickerProps> = ({
  value,
  defaultValue,
  onChange,
  locale = 'fa',
  className,
  input,
  modal,
  button,
  ...wheelPickerProps
}) => {
  const [stored, setStored] = useState(() => parseTime(defaultValue));
  const [draft, setDraft] = useState<string | null>(null);
  const selected = value === undefined ? stored : parseTime(value);
  const disabled = input?.disabled;
  const isOpen = draft !== null && !disabled;
  const rtl = locale === 'fa';
  const pickerLabel = rtl ? 'انتخاب زمان' : 'Choose time';

  useEffect(() => {
    setDraft(current => current === null ? null : selected || getCurrentTime());
  }, [selected]);

  useEffect(() => {
    if (disabled) setDraft(null);
  }, [disabled]);

  const open = () => {
    if (!disabled) setDraft(selected || getCurrentTime());
  };

  const confirm = () => {
    if (draft === null || disabled) return;
    if (value === undefined) setStored(draft);
    setDraft(null);
    onChange?.(draft);
  };

  return (
    <>
      <Input
        rtl={rtl}
        {...input}
        value={selected}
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
          <div className={`wd-datepicker-wheels-container ${className || ''}`} dir="ltr">
            {draft !== null && (
              <>
                <WheelPicker
                  {...wheelPickerProps}
                  label={rtl ? 'ساعت' : 'Hour'}
                  items={hours}
                  value={draft.slice(0, 2)}
                  containerClassName="wd-datepicker-wheel-container"
                  onChange={hour => setDraft(current => current === null ? null : `${hour}:${current.slice(3)}`)}
                />
                <WheelPicker
                  {...wheelPickerProps}
                  label={rtl ? 'دقیقه' : 'Minute'}
                  items={minutes}
                  value={draft.slice(3)}
                  containerClassName="wd-datepicker-wheel-container"
                  onChange={minute => setDraft(current => current === null ? null : `${current.slice(0, 2)}:${minute}`)}
                />
              </>
            )}
          </div>
          <Button
            size={button?.size}
            className={`wd-datepicker-confirm-button ${button?.className || ''}`.trim()}
            onClick={confirm}
          >
            {button?.text || (rtl ? 'تایید' : 'Set')}
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default WheelTimePicker;
