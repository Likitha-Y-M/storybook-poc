import { Meta, StoryObj } from '@storybook/angular';
import { CloseButton } from './close-button';

const meta: Meta<CloseButton> = {
  title: 'Example/Close Button',
  component: CloseButton,
  tags: ['autodocs'],
  argTypes: {
    close: { action: 'close clicked' },
  },
};

export default meta;

type Story = StoryObj<CloseButton>;

export const Default: Story = {
  args: {
    size: 'medium',
  },
};

export const Small: Story = {
  args: {
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    size: 'large',
  },
};
