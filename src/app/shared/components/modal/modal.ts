import { Component, EventEmitter, Input, Output } from '@angular/core';

export type ModalType = 'confirm' | 'alert';

@Component({
  selector: 'app-modal',
  imports: [],
  templateUrl: './modal.html',
  styleUrl: './modal.css',
})
export class ModalComponent {
  @Input() isOpen: boolean = false;
  @Input() message: string = '';
  @Input() type: ModalType = 'confirm';
  @Input() confirmText: string = 'Confirmar';
  @Input() cancelText: string = 'Cancelar';
  
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  onOverlayClick(): void {
    if (this.type === 'confirm') {
      this.onCancel();
    }
  }
}