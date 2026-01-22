import { Component,inject } from '@angular/core';
import { ToastService } from '@shared/services';

@Component({
  selector: 'app-toast-container',
  imports: [],
  templateUrl: './toast-container.html',
  styleUrl: './toast-container.css',
})
export class ToastContainerComponent {
  toastService = inject(ToastService);
}
