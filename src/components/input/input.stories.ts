import type { Meta, StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';
import { InputComponent } from './input';

const meta: Meta<InputComponent> = {
  title: 'Example/Input',
  component: InputComponent,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    error: { control: 'boolean' },
  },
  args: {
    valueChange: fn(),
  },
};

export default meta;
type Story = StoryObj<InputComponent>;

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    value: '',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Username',
    value: 'Likitha',
  },
};

export const ReadOnly: Story = {
  args: {
    label: 'Username',
    placeholder: 'Likitha',
    disabled: true,
  },
};

export const ErrorState: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    error: true,
    errorMessage: 'Username is required',
  },
};