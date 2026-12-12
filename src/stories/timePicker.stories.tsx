import type { Meta, StoryObj } from '@storybook/react-webpack5';
import WheelTimePicker from '../components/timepicker/timepicker';

const meta = {
  title: 'Components/WheelTimePicker',
  component: WheelTimePicker,
  parameters: { layout: 'centered' }
} satisfies Meta<typeof WheelTimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = {
  args: { defaultValue: '14:30', input: { label: 'زمان' } }
};

export const English: Story = {
  args: { locale: 'en', input: { label: 'Time', placeholder: 'Choose time' } }
};
