import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-skeleton',
  imports: [],
  templateUrl: './skeleton.html',
  styleUrl: './skeleton.css',
})
export class SkeletonComponent {
  @Input() rows: number = 5;

  get rowsArray(): number[] {
    const validRows = Math.max(0, this.rows);
    return Array(validRows).fill(0);
  }
}
