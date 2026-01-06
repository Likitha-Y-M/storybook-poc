import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';

@Component({
  selector: 'storybook-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      type="button"
      (click)="onClick.emit($event)"
      [ngClass]="classes"
    >
      <ng-content></ng-content>
    </button>
  `,
  styleUrls: ['./button.css'],
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'medium';

  @Output() onClick = new EventEmitter<Event>();

  get classes(): string[] {
    return [
      'storybook-button',
      `storybook-button--${this.variant}`,
      `storybook-button--${this.size}`,
    ];
  }
}
