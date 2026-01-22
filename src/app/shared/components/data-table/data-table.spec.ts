import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { DataTableComponent } from './data-table';
import { TableAction, TableColumn } from '@app/shared/models';


interface TestProduct {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  status: 'active' | 'inactive';
  price?: number;
}

@Component({
  selector: 'app-dropdown',
  template: '<div data-testid="mock-dropdown">Mock Dropdown</div>',
  standalone: true
})
class MockDropdownComponent {
  options: any[] = [];
  placeholder = '';
}

describe('DataTableComponent', () => {
  let component: DataTableComponent<TestProduct>;
  let fixture: ComponentFixture<DataTableComponent<TestProduct>>;

  const mockProducts: TestProduct[] = [
    {
      id: '1',
      name: 'Producto Test 1',
      description: 'Descripción del producto 1',
      logo: 'https://example.com/logo1.png',
      date_release: '2024-01-01',
      status: 'active',
      price: 100
    },
    {
      id: '2',
      name: 'Producto Test 2',
      description: 'Descripción del producto 2',
      logo: 'invalid-url',
      date_release: '2024-02-01',
      status: 'inactive',
      price: 200
    },
    {
      id: '3',
      name: 'Producto Sin Logo',
      description: 'Producto sin imagen',
      logo: '',
      date_release: '2024-03-01',
      status: 'active'
    }
  ];

  const mockColumns: TableColumn<TestProduct>[] = [
    {
      key: 'logo',
      label: 'Logo',
      type: 'image',
      width: 'min'
    },
    {
      key: 'name',
      label: 'Nombre',
      type: 'content',
      sortable: true
    },
    {
      key: 'description',
      label: 'Descripción',
      type: 'description',
      width: 'max'
    },
    {
      key: 'date_release',
      label: 'Fecha',
      type: 'date',
      format: (value: string) => new Date(value).toLocaleDateString('es-ES')
    },
    {
      key: 'status',
      label: 'Estado',
      type: 'status',
      format: (value: string) => value === 'active' ? 'Activo' : 'Inactivo'
    },
    {
      key: 'price',
      label: 'Precio',
      type: 'content',
      format: (value: number) => value ? `$${value}` : 'N/A',
      tooltip: 'Precio del producto'
    }
  ];

  const mockActions: TableAction<TestProduct>[] = [
    {
      value: 'edit',
      label: 'Editar',
      icon: 'edit'
    },
    {
      value: 'delete',
      label: 'Eliminar',
      icon: 'delete',
      visible: (row: TestProduct) => row.status === 'active'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTableComponent, MockDropdownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataTableComponent<TestProduct>);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.columns).toEqual([]);
      expect(component.data).toEqual([]);
      expect(component.actions).toEqual([]);
      expect(component.emptyMessage).toBe('No se encontraron resultados');
    });

    it('should accept input properties', () => {
      component.columns = mockColumns;
      component.data = mockProducts;
      component.actions = mockActions;
      component.emptyMessage = 'Custom empty message';

      expect(component.columns).toEqual(mockColumns);
      expect(component.data).toEqual(mockProducts);
      expect(component.actions).toEqual(mockActions);
      expect(component.emptyMessage).toBe('Custom empty message');
    });
  });

  describe('Event Handling', () => {
    beforeEach(() => {
      component.columns = mockColumns;
      component.data = mockProducts;
      component.actions = mockActions;
    });

    it('should emit actionSelected when handleAction is called', () => {
      const spy = vi.spyOn(component.actionSelected, 'emit');

      component.handleAction('edit', mockProducts[0]);

      expect(spy).toHaveBeenCalledWith({
        action: 'edit',
        row: mockProducts[0]
      });
    });

    it('should emit rowClicked when onRowClick is called', () => {
      const spy = vi.spyOn(component.rowClicked, 'emit');

      component.onRowClick(mockProducts[0]);

      expect(spy).toHaveBeenCalledWith(mockProducts[0]);
    });

    it('should not emit rowClicked when row is disabled', () => {
      const spy = vi.spyOn(component.rowClicked, 'emit');
      component.isRowDisabled = (row: TestProduct) => row.status === 'inactive';

      component.onRowClick(mockProducts[1]);

      expect(spy).not.toHaveBeenCalled();
    });
  });

  describe('Cell Value Handling', () => {
    beforeEach(() => {
      component.columns = mockColumns;
      component.data = mockProducts;
    });

    it('should return raw value when no format function is provided', () => {
      const column = mockColumns[1];
      const result = component.getCellValue(mockProducts[0], column);

      expect(result).toBe('Producto Test 1');
    });

    it('should apply format function when provided', () => {
      const column = mockColumns[3];
      const result = component.getCellValue(mockProducts[0], column);

      expect(result).toMatch(/^\d{1,2}\/\d{1,2}\/\d{4}$/);
    });

    it('should handle null values gracefully', () => {
      const column = mockColumns[1];
      const rowWithNull = { ...mockProducts[0], name: null as any };
      
      const result = component.getCellValue(rowWithNull, column);

      expect(result).toBe('-');
    });

    it('should handle undefined values', () => {
      const column = mockColumns[5];
      const result = component.getCellValue(mockProducts[2], column);

      expect(result).toBe('N/A');
    });

    it('should format status values correctly', () => {
      const column = mockColumns[4];
      const activeResult = component.getCellValue(mockProducts[0], column);
      const inactiveResult = component.getCellValue(mockProducts[1], column);

      expect(activeResult).toBe('Activo');
      expect(inactiveResult).toBe('Inactivo');
    });
  });

  describe('Cell Title Handling', () => {
    it('should return tooltip when provided', () => {
      const column = mockColumns[5];
      const result = component.getCellTitle(mockProducts[0], column);

      expect(result).toBe('Precio del producto');
    });

    it('should return formatted value when no tooltip', () => {
      const column = mockColumns[4];
      const result = component.getCellTitle(mockProducts[0], column);

      expect(result).toBe('Activo');
    });
  });

  describe('Image Handling', () => {
    beforeEach(() => {
      component.data = mockProducts;
      component.imageKey = 'logo';
    });

    it('should return image URL when available', () => {
      const result = component.getImageUrl(mockProducts[0]);
      expect(result).toBe('https://example.com/logo1.png');
    });

    it('should return empty string when image URL is not available', () => {
      const result = component.getImageUrl(mockProducts[2]);
      expect(result).toBe('');
    });

    it('should generate appropriate alt text', () => {
      const result = component.getImageAlt(mockProducts[0]);
      expect(result).toBe('Imagen de Producto Test 1');
    });

    it('should generate placeholder from name', () => {
      const result = component.getImagePlaceholder(mockProducts[0]);
      expect(result).toBe('PT');
    });
  });

  describe('CSS Class Generation', () => {
    it('should generate correct classes for image column', () => {
      const column: TableColumn<TestProduct> = {
        key: 'logo',
        label: 'Logo',
        type: 'image',
        width: 'min'
      };

      const result = component.getCellClass(column);
      expect(result).toBe('cell-image cell-min-width');
    });

    it('should generate correct classes for content column', () => {
      const column: TableColumn<TestProduct> = {
        key: 'name',
        label: 'Nombre',
        type: 'content'
      };

      const result = component.getCellClass(column);
      expect(result).toBe('cell-content');
    });

    it('should use default class for undefined type', () => {
      const column: TableColumn<TestProduct> = {
        key: 'name',
        label: 'Nombre'
      };

      const result = component.getCellClass(column);
      expect(result).toBe('cell-content');
    });
  });

  describe('Row Actions Filtering', () => {
    beforeEach(() => {
      component.actions = mockActions;
    });

    it('should return all actions when no visibility conditions', () => {
      const simpleActions: TableAction<TestProduct>[] = [
        { value: 'edit', label: 'Editar', icon: 'edit' },
        { value: 'view', label: 'Ver', icon: 'view' }
      ];
      component.actions = simpleActions;

      const result = component.getRowActions(mockProducts[0]);
      expect(result).toEqual(simpleActions);
    });

    it('should filter actions based on visibility function', () => {
      const result = component.getRowActions(mockProducts[0]);
      expect(result.length).toBe(2);
      expect(result.find(a => a.value === 'edit')).toBeTruthy();
      expect(result.find(a => a.value === 'delete')).toBeTruthy();
    });

    it('should filter actions for inactive product', () => {
      const result = component.getRowActions(mockProducts[1]);
      expect(result.length).toBe(1);
      expect(result.find(a => a.value === 'edit')).toBeTruthy();
      expect(result.find(a => a.value === 'delete')).toBeFalsy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty data array', () => {
      component.data = [];
      component.columns = mockColumns;
      expect(component.data.length).toBe(0);
    });

    it('should handle empty columns array', () => {
      component.columns = [];
      component.data = mockProducts;
      expect(component.columns.length).toBe(0);
    });

    it('should handle missing properties in data', () => {
      const incompleteProduct = { id: '4', name: 'Incomplete' } as TestProduct;
      const column = mockColumns[2];

      const result = component.getCellValue(incompleteProduct, column);
      expect(result).toBe('-');
    });

    it('should handle null data items gracefully', () => {
      expect(() => {
        component.getCellValue(null as any, mockColumns[0]);
      }).toThrow();
    });
  });

  describe('Integration Tests', () => {
    beforeEach(() => {
      component.columns = mockColumns;
      component.data = mockProducts;
      component.actions = mockActions;
    });

    it('should handle complete workflow', () => {
      const nameValue = component.getCellValue(mockProducts[0], mockColumns[1]);
      expect(nameValue).toBe('Producto Test 1');

      const actions = component.getRowActions(mockProducts[0]);
      expect(actions.length).toBeGreaterThan(0);

      const imageUrl = component.getImageUrl(mockProducts[0]);
      expect(imageUrl).toBeTruthy();
    });

    it('should emit events correctly', () => {
      const actionSpy = vi.spyOn(component.actionSelected, 'emit');
      const rowSpy = vi.spyOn(component.rowClicked, 'emit');

      component.onRowClick(mockProducts[0]);
      expect(rowSpy).toHaveBeenCalledWith(mockProducts[0]);

      component.handleAction('edit', mockProducts[0]);
      expect(actionSpy).toHaveBeenCalledWith({
        action: 'edit',
        row: mockProducts[0]
      });
    });
  });
});