import { Component, signal } from '@angular/core';
import { Toast, ToastType } from '@app/shared/models';

@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styleUrl: './toast.css',
})
export class ToastComponent {
toasts = signal<Toast[]>([]);
 private nextId = signal(0);

 success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  warning(message: string): void {
    this.show(message, 'warning');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  show(message: string, type: ToastType = 'info', duration: number = 3000): void {
    const id = this.nextId();
    this.nextId.set(id + 1);
    const toast: Toast = { id, message, type };

    this.toasts.update(toasts => [...toasts, toast]);

    setTimeout(() => {
      this.removeToast(id);
    }, duration);
  }

  removeToast(id: number): void {
    this.toasts.update(toasts => toasts.filter(t => t.id !== id));
  }

  clearAll(): void {
    this.toasts.set([]);
  }
}
