import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from '@app/shared/components/toast-container/toast-container';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, ToastContainerComponent],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.css'],
})
export class MainLayout {}
