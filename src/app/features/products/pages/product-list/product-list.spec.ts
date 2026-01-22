import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ProductList } from './product-list';
import { ProductService } from '@core/services';
import { ToastService } from '@app/shared/services';
import { of, throwError } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

// Mock del modelo Product
interface Product {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

describe('ProductList', () => {
  let component: ProductList;
  let fixture: ComponentFixture<ProductList>;
  let mockProductService: any;
  let mockToastService: any;
  let router: Router;

  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'Tarjeta de Crédito',
      description: 'Tarjeta de crédito básica',
      logo: 'logo1.png',
      date_release: '2024-01-15',
      date_revision: '2024-07-15'
    },
    {
      id: '2',
      name: 'Cuenta de Ahorro',
      description: 'Cuenta de ahorro premium',
      logo: 'logo2.png',
      date_release: '2024-02-10',
      date_revision: '2024-08-10'
    }
  ];

  beforeEach(async () => {
    // Mocks de servicios
    mockProductService = {
      getProducts: vi.fn().mockReturnValue(of(mockProducts)),
      deleteProduct: vi.fn().mockReturnValue(of({}))
    };

    mockToastService = {
      success: vi.fn(),
      error: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [ProductList, RouterTestingModule],
      providers: [
        { provide: ProductService, useValue: mockProductService },
        { provide: ToastService, useValue: mockToastService }
      ],
      schemas: [NO_ERRORS_SCHEMA] // Esto permite componentes desconocidos sin errores
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductList);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.products()).toEqual([]);
      expect(component.isLoading()).toBe(true);
      expect(component.searchTerm()).toBe('');
      expect(component.pageSize()).toBe(5);
    });

    it('should have correct configuration', () => {
      expect(component.columns.length).toBe(4);
      expect(component.actions.length).toBe(2);
      expect(component.columns[0].key).toBe('name');
      expect(component.actions[0].value).toBe('edit');
    });
  });

  describe('Data Loading', () => {
    it('should load products on init', async () => {
      // Mock setTimeout para ejecutar inmediatamente
      const originalSetTimeout = window.setTimeout;
      window.setTimeout = vi.fn((fn: any) => {
        fn();
        return 1 as any;
      });

      fixture.detectChanges();
      await fixture.whenStable();
      
      expect(mockProductService.getProducts).toHaveBeenCalled();
      expect(component.products()).toEqual(mockProducts);
      expect(component.isLoading()).toBe(false);

      window.setTimeout = originalSetTimeout;
    });

    it('should handle loading error', async () => {
      mockProductService.getProducts.mockReturnValue(throwError(() => new Error('API Error')));
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      // Mock setTimeout
      const originalSetTimeout = window.setTimeout;
      window.setTimeout = vi.fn((fn: any) => {
        fn();
        return 1 as any;
      });
      
      fixture.detectChanges();
      await fixture.whenStable();
      
      expect(component.isLoading()).toBe(false);
      
      consoleSpy.mockRestore();
      window.setTimeout = originalSetTimeout;
    });
  });

  describe('Search Functionality', () => {
    beforeEach(() => {
      component.products.set(mockProducts);
    });

    it('should filter products by name', () => {
      component.searchTerm.set('crédito');
      
      const filtered = component.filteredProducts();
      expect(filtered.length).toBe(1);
      expect(filtered[0].name).toBe('Tarjeta de Crédito');
    });

    it('should filter products by description', () => {
      component.searchTerm.set('premium');
      
      const filtered = component.filteredProducts();
      expect(filtered.length).toBe(1);
      expect(filtered[0].description).toBe('Cuenta de ahorro premium');
    });

    it('should handle search change event', () => {
      const event = {
        target: { value: 'test search' }
      } as any;
      
      component.onSearchChange(event);
      expect(component.searchTerm()).toBe('test search');
    });

    it('should calculate total results correctly', () => {
      component.searchTerm.set('crédito');
      expect(component.totalResults()).toBe(1);
      
      component.searchTerm.set('');
      expect(component.totalResults()).toBe(2);
    });
  });

  describe('Pagination', () => {
    beforeEach(() => {
      component.products.set(mockProducts);
    });

    it('should handle page size changes', () => {
      component.onPageSizeChange(10);
      expect(component.pageSize()).toBe(10);
    });

    it('should limit filtered results by page size', () => {
      component.pageSize.set(1);
      
      const filtered = component.filteredProducts();
      expect(filtered.length).toBe(1);
    });
  });

  describe('Table Actions', () => {
    it('should navigate to edit page on edit action', () => {
      const navigateSpy = vi.spyOn(router, 'navigate');
      const event = { action: 'edit', row: mockProducts[0] };
      
      component.handleTableAction(event);
      
      expect(navigateSpy).toHaveBeenCalledWith(['/products/edit', '1']);
    });

    it('should open delete modal on delete action', () => {
      const event = { action: 'delete', row: mockProducts[0] };
      
      component.handleTableAction(event);
      
      expect(component.showDeleteModal()).toBe(true);
      expect(component.productToDelete()).toBe(mockProducts[0]);
    });
  });

  describe('Delete Modal Functions', () => {
    it('should open delete modal', () => {
      component.openDeleteModal(mockProducts[0]);
      
      expect(component.showDeleteModal()).toBe(true);
      expect(component.productToDelete()).toBe(mockProducts[0]);
    });

    it('should cancel delete', () => {
      component.openDeleteModal(mockProducts[0]);
      
      component.cancelDelete();
      
      expect(component.showDeleteModal()).toBe(false);
      expect(component.productToDelete()).toBeNull();
    });

    it('should confirm delete successfully', () => {
      component.products.set(mockProducts);
      component.openDeleteModal(mockProducts[0]);
      
      component.confirmDelete();
      
      expect(mockProductService.deleteProduct).toHaveBeenCalledWith('1');
      expect(mockToastService.success).toHaveBeenCalledWith('Producto eliminado correctamente');
      expect(component.showDeleteModal()).toBe(false);
      expect(component.productToDelete()).toBeNull();
    });

    it('should handle delete error', () => {
      mockProductService.deleteProduct.mockReturnValue(throwError(() => new Error('Delete error')));
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      
      component.openDeleteModal(mockProducts[0]);
      component.confirmDelete();
      
      expect(mockToastService.error).toHaveBeenCalledWith('Error al eliminar el producto');
      
      consoleSpy.mockRestore();
    });

    it('should remove product from list after successful delete', () => {
      component.products.set(mockProducts);
      component.openDeleteModal(mockProducts[0]);
      
      component.confirmDelete();
      
      const remainingProducts = component.products();
      expect(remainingProducts.length).toBe(1);
      expect(remainingProducts.find(p => p.id === '1')).toBeUndefined();
    });
  });

  describe('DOM Structure', () => {
    it('should render main container', () => {
      fixture.detectChanges();
      
      const container = fixture.nativeElement.querySelector('.container');
      expect(container).toBeTruthy();
    });

    it('should render toolbar with search and add button', () => {
      fixture.detectChanges();
      
      const toolbar = fixture.nativeElement.querySelector('.toolbar');
      const searchInput = fixture.nativeElement.querySelector('.search-input');
      const addButton = fixture.nativeElement.querySelector('.btn-add');
      
      expect(toolbar).toBeTruthy();
      expect(searchInput).toBeTruthy();
      expect(addButton).toBeTruthy();
      expect(addButton?.textContent?.trim()).toBe('Agregar');
    });
  });
});