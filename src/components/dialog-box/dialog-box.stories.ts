import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { DialogBox } from './dialog-box';

const meta: Meta<DialogBox> = {
  title: 'Example/Dialog Box',
  component: DialogBox,
  decorators: [
    moduleMetadata({
      imports: [DialogBox],
    }),
  ],
};

export default meta;
type Story = StoryObj<DialogBox>;

export const Default: Story = {};
