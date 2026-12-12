import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';
import WheelTimePicker from '../components/timepicker/timepicker';
import type { TimepickerProps } from '../components/types';

const meta = {
  title: 'Test/WheelTimePicker',
  component: WheelTimePicker,
  parameters: { layout: 'centered' }
} satisfies Meta<typeof WheelTimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

function ControlledTimePicker({ value: initialValue, onChange, ...props }: TimepickerProps) {
  const [value, setValue] = useState(initialValue ?? '');
  const handleChange = (time: string) => {
    setValue(time);
    onChange?.(time);
  };
  return <WheelTimePicker {...props} value={value} onChange={handleChange} />;
}

const confirmChange = fn();
const cancelChange = fn();

export const ConfirmSelection: Story = {
  args: { value: '00:00', locale: 'en', onChange: confirmChange },
  render: args => <ControlledTimePicker {...args} />,
  play: async ({ args, canvasElement }) => {
    confirmChange.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Choose time' });
    await userEvent.click(input);
    const dialog = within(await canvas.findByRole('dialog', { name: 'Choose time' }));
    const hour = dialog.getByRole('spinbutton', { name: 'Hour' });
    const minute = dialog.getByRole('spinbutton', { name: 'Minute' });

    await userEvent.click(within(hour).getByText('01'));
    await userEvent.click(within(minute).getByText('01'));
    await expect(hour).toHaveAttribute('aria-valuetext', '01');
    await expect(minute).toHaveAttribute('aria-valuetext', '01');
    await expect(input).toHaveValue('00:00');
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.click(dialog.getByRole('button', { name: 'Set' }));
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
    await expect(input).toHaveValue('01:01');
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(args.onChange).toHaveBeenCalledWith('01:01');
  }
};

export const CancelWithKeyboard: Story = {
  args: { defaultValue: '14:30', onChange: cancelChange },
  play: async ({ args, canvasElement }) => {
    cancelChange.mockClear();
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'انتخاب زمان' });
    input.focus();
    await userEvent.keyboard('{Enter}');
    const modal = await canvas.findByRole('dialog', { name: 'انتخاب زمان' });
    await expect(modal).toHaveAttribute('dir', 'rtl');
    const dialog = within(modal);
    const hour = dialog.getByRole('spinbutton', { name: 'ساعت' });
    await expect(dialog.getByRole('spinbutton', { name: 'دقیقه' })).toHaveAttribute('aria-valuetext', '30');
    await userEvent.tab();
    await expect(hour).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(hour).toHaveAttribute('aria-valuetext', '23');
    await userEvent.keyboard('{Escape}');

    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
    await expect(input).toHaveFocus();
    await expect(input).toHaveValue('14:30');
    await expect(args.onChange).not.toHaveBeenCalled();

    await userEvent.keyboard('{Enter}');
    const reopened = within(await canvas.findByRole('dialog'));
    await expect(reopened.getByRole('spinbutton', { name: 'ساعت' })).toHaveAttribute('aria-valuetext', '14');
    await userEvent.keyboard('{Escape}');
  }
};

export const Disabled: Story = {
  args: { value: '09:05', locale: 'en', input: { disabled: true } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox', { name: 'Choose time' });
    await expect(input).toBeDisabled();
    await expect(input).toHaveValue('09:05');
    await userEvent.click(input);
    await expect(input).toHaveAttribute('aria-expanded', 'false');
    await expect(canvas.queryByRole('dialog')).not.toBeInTheDocument();
  }
};
