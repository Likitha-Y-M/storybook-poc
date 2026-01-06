import type { Meta, StoryObj } from '@storybook/angular';
import { Badge } from './badge';

const COLORS = ['gray', 'green', 'red', 'orange', 'purple', 'teal'] as const;

const meta: Meta<Badge> = {
    title: 'Example/Badge',
    component: Badge,
    tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<Badge>;

/* ---------------- Reusable Renderer ---------------- */

const renderBadges = (appearance?: 'solid' | 'subtle' | 'outline') => ({
    props: {
        colors: COLORS,
        appearance,
    },
    template: `
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
  @for (color of colors; track color) {
    <app-badge
      [color]="color"
      [appearance]="appearance"
    >
      {{ color.toUpperCase() }}
    </app-badge>
  }
</div>

  `,
});

/* ---------------- Stories ---------------- */

export const Default: Story = {
    render: () => ({
        template: `<app-badge>SUCCESS</app-badge>`,
    }),
};

export const SolidBadges: Story = {
    name: 'Solid Badges',
    render: () => renderBadges('solid'),
};

export const SubtleBadges: Story = {
    name: 'Subtle Badges',
    render: () => renderBadges('subtle'),
};

export const OutlineBadges: Story = {
    name: 'Outline Badges',
    render: () => renderBadges('outline'),
};
