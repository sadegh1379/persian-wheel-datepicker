import React from 'react';
import type { CalendarType } from './datepicker/helper/date-utils';
import type { DisplayFormat } from './datepicker/helper/format-utils';

interface WheelPickerProps {
  label: string;
  items: string[];
  onChange?: (item: string) => void;
  value?: string;
  visibleCount?: 1 | 3 | 5 | 7;
  itemClassName?: string;
  containerClassName?: string;
  scrollContainerClassName?: string;
  indicatorClassName?: string;
  itemHeight?: number;
  indicatorBorderColor?: string;
  indicatorBorderWidth?: number;
}

interface InputProps extends Pick<React.InputHTMLAttributes<HTMLInputElement>, 'onKeyDown' | 'aria-label' | 'aria-haspopup' | 'aria-expanded'> {
  label?: string;
  error?: string;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  value?: string;
  name?: string;
  onClick?: () => void;
  rtl?: boolean;
}

interface ButtonProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
  text?: string;
}

interface ModalProps {
  ariaLabel: string;
  closeLabel: string;
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  placement?: 'bottom' | 'center';
  children: React.ReactNode;
  className?: string;
  rtl?: boolean;
  closeIcon?: React.ReactNode;
}

type DatepickerInputProps = Omit<InputProps, 'onClick' | 'onKeyDown' | 'value' | 'aria-label' | 'aria-haspopup' | 'aria-expanded'>;
type DatepickerModalProps = Omit<ModalProps, 'isOpen' | 'onClose' | 'children' | 'ariaLabel' | 'closeLabel'>;
type DatepickerButtonProps = Omit<ButtonProps, 'onClick' | 'children'>;

interface PickerProps extends Omit<
  WheelPickerProps,
  'onChange' | 'items' | 'containerClassName' | 'label' | 'value'
> {
  value?: string;
  defaultValue?: string;
  className?: string;
  input?: DatepickerInputProps;
  modal?: DatepickerModalProps;
  button?: DatepickerButtonProps;
}

interface DatepickerProps extends PickerProps {
  onChange?: (date: string) => void;
  minYear?: number;
  maxYear?: number;
  calendarType?: CalendarType;
  displayFormat?: DisplayFormat;
}

interface TimepickerProps extends PickerProps {
  onChange?: (time: string) => void;
  locale?: 'fa' | 'en';
}

export type {
  WheelPickerProps,
  InputProps,
  ButtonProps,
  DatepickerProps,
  TimepickerProps,
  ModalProps,
  DatepickerButtonProps,
  DatepickerInputProps,
  DatepickerModalProps
};
