import { Component, Input, Output, EventEmitter, TrackByFunction } from '@angular/core';
import { TableAction, TableColumn } from '@app/shared/models';
import { DropdownComponent } from '@shared/components';

@Component({
  selector: 'app-data-table',
  imports: [DropdownComponent],
  templateUrl: './data-table.html',
  styleUrl: './data-table.css',
})
export class DataTableComponent<T = any> {
  @Input() columns: TableColumn<T>[] = [];
  @Input() data: T[] = [];
  @Input() actions: TableAction[] = [];
  @Input() emptyMessage: string = 'No se encontraron resultados';
  @Input() showImage: boolean = false;
  @Input() imageKey: string = 'logo';
  @Input() trackByFn?: TrackByFunction<T>;
  @Input() isRowSelected?: (row: T) => boolean;
  @Input() isRowDisabled?: (row: T) => boolean;

  @Output() actionSelected = new EventEmitter<{ action: string; row: T }>();
  @Output() rowClicked = new EventEmitter<T>();

  handleAction(action: string, row: T): void {
    this.actionSelected.emit({ action, row });
  }

  onRowClick(row: T): void {
    if (!this.isRowDisabled?.(row)) {
      this.rowClicked.emit(row);
    }
  }

  getCellValue(row: T, column: TableColumn<T>): any {
    const value = (row as any)[column.key];

    if (column.format) {
      return column.format(value, row);
    }

    return value !== null && value !== undefined ? value : '-';
  }

  getCellTitle(row: T, column: TableColumn<T>): string {
    const value = this.getCellValue(row, column);
    return column.tooltip || String(value);
  }

  getImageUrl(row: T): string {
    const url = (row as any)[this.imageKey];
    return url || '';
  }

  getImageAlt(row: T): string {
    return `Imagen de ${(row as any).name || (row as any).title || 'elemento'}`;
  }

  getImagePlaceholder(row: T): string {
    const name = (row as any).name || (row as any).title || (row as any).label || '??';
    return name
      .split(' ')
      .map((word: string) => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase();
  }


  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }

  getCellClass(column: TableColumn<T>): string {
    const classes: string[] = [];

    switch (column.type) {
      case 'image':
        classes.push('cell-image');
        break;
      case 'description':
        classes.push('cell-description');
        break;
      case 'date':
        classes.push('cell-date');
        break;
      case 'status':
        classes.push('cell-status');
        break;
      case 'actions':
        classes.push('cell-actions');
        break;
      default:
        classes.push('cell-content');
    }

    if (column.width === 'min') {
      classes.push('cell-min-width');
    } else if (column.width === 'max') {
      classes.push('cell-max-width');
    }

    return classes.join(' ');
  }

  getRowActions(row: T): TableAction<T>[] {
    return this.actions.filter(action => {
      if (action.visible !== undefined) {
        return typeof action.visible === 'function' 
          ? (action.visible as (row: T) => boolean)(row) 
          : action.visible;
      }
      return true;
    });
  }
}