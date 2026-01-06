import type { Meta, StoryObj } from '@storybook/angular';
import { Alert } from './alert.component';

const meta: Meta<Alert> = {
  title: 'Example/Alert',
  component: Alert,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'info', 'warning', 'error'],
    },
    variant: {
      control: 'select',
      options: ['default', 'subtle', 'warning', 'error'],
    },
    close: { action: 'close clicked' },
  },
};

export default meta;
type Story = StoryObj<Alert>;

export const Default: Story = {
  args: {
    title: 'Info',
    message: 'This is a default alert',
    type: 'info',
    variant: 'default',
  },
};

export const Subtle: Story = {
  args: {
    title: 'Success',
    message: 'This is a success alert',
    type: 'success',
    variant: 'subtle',
  },
};

export const Warning: Story = {
  args: {
    title: 'This is Warning alert!',
    message: 'This will issue warning for your browser.',
    type: 'warning',
    variant: 'warning',
  },
};

export const Error: Story = {
  args: {
    title: 'This is a Error alert!',
    message: 'This may cause drawback for your browser.',
    type: 'error',
    variant: 'error',
  },
};