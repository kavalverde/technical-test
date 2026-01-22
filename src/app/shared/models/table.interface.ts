export interface TableColumn<T = any> {
  key: keyof T | string;
  label: string;
  type?: 'image' | 'content' | 'description' | 'date' | 'status' | 'actions';
  align?: 'left' | 'center' | 'right';
  nowrap?: boolean;
  tooltip?: string;
  format?: (value: any, row: T) => string;
  sortable?: boolean;
  width?: 'auto' | 'min' | 'max';
}

export interface TableAction<T = any> {
  label: string;
  value: string;
  icon?: string;
  disabled?: boolean;
  visible?: boolean | ((row: T) => boolean);
}