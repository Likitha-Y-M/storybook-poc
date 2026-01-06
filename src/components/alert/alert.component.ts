import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CloseButton } from "../close-button/close-button";

@Component({
  selector: 'app-alert',
  imports: [CommonModule, CloseButton],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
})
export class Alert {
  @Input() message = 'This is an alert message';
  @Input() title?: string;

  /** Semantic meaning */
  @Input() type: 'success' | 'info' | 'warning' | 'error' = 'info';

  /** Visual style */
  @Input() variant: 'default' | 'subtle' | 'warning' | 'error' = 'default';
  @Output() close = new EventEmitter<void>();

  get iconPath(): string {
    return `/icons/${this.type}.svg`;
  }
  onClose() {
    this.close.emit();
    console.log('Alert closed');
  }
}
