import type { Meta, StoryObj } from '@storybook/angular';
import { Breadcrumb } from './breadcrumb';

const meta: Meta<Breadcrumb> = {
  title: 'Example/Breadcrumb',
  component: Breadcrumb,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<Breadcrumb>;

const ITEMS = ['Home', 'About', 'Current'];

/* ---------------- default ---------------- */

export const Default: Story = {
  name: 'default',
  args: {
    items: ITEMS,
    separator: '/',
  },
};

/* ---------------- separator ---------------- */

export const Separator: Story = {
  name: 'separator',
  args: {
    items: ITEMS,
    separator: '>',
  },
};

/* ---------------- separator v2 ---------------- */

export const SeparatorV2: Story = {
  name: 'separator v2',
  args: {
    items: ITEMS,
    separator: '>>',
  },
};

/* ---------------- triangle ---------------- */
export const Triangle: Story = {
  name: 'triangle',
  args: {
    items: ITEMS,
    separator: 'triangle',
  },
};
