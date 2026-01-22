import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { of, throwError } from 'rxjs';
import { ProductForm } from './product-form';
import { ProductService } from '@app/core/services/product/product.service';
import { ToastService } from '@shared/services';
import { provideHttpClient } from '@angular/common/http';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('ProductForm', () => {
  let component: ProductForm;
  let fixture: ComponentFixture<ProductForm>;
  let productService: any;
  let toastService: any;
  let router: any;
  let location: any;
  let activatedRoute: any;

  const mockProduct = {
    id: 'test-123',
    name: 'Test Product',
    description: 'This is a test product description',
    logo: 'https://example.com/logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  beforeEach(async () => {
    productService = {
      getProducts: vi.fn().mockReturnValue(of([mockProduct])),
      createProduct: vi.fn().mockReturnValue(of(mockProduct)),
      updateProduct: vi.fn().mockReturnValue(of(mockProduct)),
      verifyIdExists: vi.fn().mockReturnValue(of(false)),
    };

    toastService = {
      success: vi.fn(),
      error: vi.fn(),
      warning: vi.fn(),
      info: vi.fn(),
    };

    router = {
      navigate: vi.fn(),
    };

    location = {
      back: vi.fn(),
    };

    activatedRoute = {
      snapshot: {
        paramMap: {
          get: vi.fn().mockReturnValue(null),
        },
      },
    };

    await TestBed.configureTestingModule({
      imports: [ProductForm, ReactiveFormsModule],
      providers: [
        provideHttpClient(),
        { provide: ProductService, useValue: productService },
        { provide: ToastService, useValue: toastService },
        { provide: Router, useValue: router },
        { provide: Location, useValue: location },
        { provide: ActivatedRoute, useValue: activatedRoute },
      ],
      schemas: [NO_ERRORS_SCHEMA]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductForm);
    component = fixture.componentInstance;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize form with default values', () => {
      component.ngOnInit();
      
      expect(component.productForm).toBeDefined();
      expect(component.productForm.get('id')?.value).toBe('');
      expect(component.productForm.get('name')?.value).toBe('');
    });

    it('should set default release date', () => {
      component.ngOnInit();
      
      expect(component.productForm.get('date_release')?.value).toBeTruthy();
    });

    it('should disable date_revision initially', () => {
      component.ngOnInit();
      
      expect(component.productForm.get('date_revision')?.disabled).toBe(true);
    });
  });

  describe('Edit Mode', () => {
    beforeEach(() => {
      activatedRoute.snapshot.paramMap.get.mockReturnValue('test-123');
    });

    it('should set isEditMode to true when productId exists', () => {
      component.ngOnInit();
      
      expect(component.isEditMode()).toBe(true);
      expect(component.productId).toBe('test-123');
    });

    it('should load product data in edit mode', async () => {
      component.ngOnInit();
      await fixture.whenStable();
      
      expect(productService.getProducts).toHaveBeenCalled();
      expect(component.isLoading()).toBe(false);
    });
  });

  describe('Form Validation', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should validate required fields', () => {
      const idControl = component.productForm.get('id');
      const nameControl = component.productForm.get('name');
      
      idControl?.setValue('');
      nameControl?.setValue('');
      
      expect(idControl?.hasError('required')).toBe(true);
      expect(nameControl?.hasError('required')).toBe(true);
    });

    it('should validate field lengths', () => {
      const idControl = component.productForm.get('id');
      const nameControl = component.productForm.get('name');
      
      idControl?.setValue('ab');
      nameControl?.setValue('abc');
      
      expect(idControl?.hasError('minlength')).toBe(true);
      expect(nameControl?.hasError('minlength')).toBe(true);
    });
  });

  describe('Date Validation', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should reject past dates', () => {
      const dateControl = component.productForm.get('date_release');
      dateControl?.setValue('2020-01-01');
      
      expect(dateControl?.hasError('invalidReleaseDate')).toBe(true);
    });

    it('should accept current and future dates', () => {
      const dateControl = component.productForm.get('date_release');
      const today = new Date().toISOString().split('T')[0];
      
      dateControl?.setValue(today);
      expect(dateControl?.hasError('invalidReleaseDate')).toBeFalsy();
    });
  });

  describe('Form Submission - Warning for Invalid Form', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should show warning for invalid form', () => {
      component.productForm.get('name')?.setValue('');
      
      component.onSubmit();
      
      expect(productService.createProduct).not.toHaveBeenCalled();
      expect(toastService.warning).toHaveBeenCalledWith('Por favor completa todos los campos correctamente');
    });
  });

  describe('Form Submission - Create Mode', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should call createProduct service when form is valid', () => {
      vi.spyOn(component.productForm, 'invalid', 'get').mockReturnValue(false);
      vi.spyOn(component.productForm, 'getRawValue').mockReturnValue({
        id: 'valid123',
        name: 'Valid Product Name',
        description: 'Valid product description',
        logo: 'https://example.com/logo.png',
        date_release: '2025-01-15',
        date_revision: '2026-01-15'
      });
      
      component.onSubmit();
      
      expect(productService.createProduct).toHaveBeenCalled();
    });

    it('should show success toast on creation', async () => {
      vi.spyOn(component.productForm, 'invalid', 'get').mockReturnValue(false);
      vi.spyOn(component.productForm, 'getRawValue').mockReturnValue({
        id: 'valid123',
        name: 'Valid Product Name',
        description: 'Valid product description',
        logo: 'https://example.com/logo.png',
        date_release: '2025-01-15',
        date_revision: '2026-01-15'
      });
      
      component.onSubmit();
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(toastService.success).toHaveBeenCalledWith('Producto creado exitosamente');
    });

    it('should handle creation errors', async () => {
      productService.createProduct.mockReturnValue(throwError(() => new Error('Create failed')));
      
      vi.spyOn(component.productForm, 'invalid', 'get').mockReturnValue(false);
      vi.spyOn(component.productForm, 'getRawValue').mockReturnValue({
        id: 'valid123',
        name: 'Valid Product Name',
        description: 'Valid product description',
        logo: 'https://example.com/logo.png',
        date_release: '2025-01-15',
        date_revision: '2026-01-15'
      });
      
      component.onSubmit();
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(toastService.error).toHaveBeenCalledWith('Error al crear el producto');
    });
  });

  describe('Form Submission - Edit Mode', () => {
    beforeEach(() => {
      activatedRoute.snapshot.paramMap.get.mockReturnValue('test-123');
      component.ngOnInit();
    });

    it('should call updateProduct service when form is valid', () => {
      vi.spyOn(component.productForm, 'invalid', 'get').mockReturnValue(false);
      vi.spyOn(component.productForm, 'getRawValue').mockReturnValue({
        id: 'test-123',
        name: 'Updated Product Name',
        description: 'Updated product description',
        logo: 'https://example.com/logo.png',
        date_release: '2025-01-15',
        date_revision: '2026-01-15'
      });
      
      component.onSubmit();
      
      expect(productService.updateProduct).toHaveBeenCalledWith('test-123', expect.any(Object));
    });

    it('should show success toast on update', async () => {
      vi.spyOn(component.productForm, 'invalid', 'get').mockReturnValue(false);
      vi.spyOn(component.productForm, 'getRawValue').mockReturnValue({
        id: 'test-123',
        name: 'Updated Product Name',
        description: 'Updated product description',
        logo: 'https://example.com/logo.png',
        date_release: '2025-01-15',
        date_revision: '2026-01-15'
      });
      
      component.onSubmit();
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(toastService.success).toHaveBeenCalledWith('Producto actualizado exitosamente');
    });
  });

  describe('Form Reset', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should show reset modal', () => {
      component.onReset();
      expect(component.showResetModal()).toBe(true);
    });

    it('should reset form on confirm', () => {
      component.productForm.get('name')?.setValue('Test Name');
      
      component.confirmReset();
      
      expect(component.productForm.get('name')?.value).toBe(null);
      expect(component.showResetModal()).toBe(false);
      expect(toastService.info).toHaveBeenCalledWith('Formulario reiniciado');
    });

    it('should close modal on cancel', () => {
      component.showResetModal.set(true);
      
      component.cancelReset();
      
      expect(component.showResetModal()).toBe(false);
    });
  });

  describe('Error Messages', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should return correct error messages', () => {
      const nameControl = component.productForm.get('name');
      nameControl?.setValue('');
      nameControl?.markAsTouched();
      expect(component.getErrorMessage('name')).toBe('Este campo es requerido');

      nameControl?.setValue('abc');
      expect(component.getErrorMessage('name')).toBe('Mínimo 5 caracteres');

      const idControl = component.productForm.get('id');
      idControl?.setValue('12345678901');
      idControl?.markAsTouched();
      expect(component.getErrorMessage('id')).toBe('Máximo 10 caracteres');
    });

    it('should check if field has error', () => {
      const nameControl = component.productForm.get('name');
      nameControl?.setValue('');
      nameControl?.markAsTouched();
      
      expect(component.hasError('name')).toBe(true);
      
      nameControl?.setValue('Valid Name');
      expect(component.hasError('name')).toBe(false);
    });
  });

  describe('Helper Methods', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should calculate revision date correctly', () => {
      const releaseDate = '2024-06-15';
      const result = component.calculateRevisionDate(releaseDate);
      expect(result).toBe('2025-06-15');
    });

    it('should format date correctly', () => {
      const date = new Date('2024-06-15T12:00:00Z');
      const result = component.formatDate(date);
      expect(result).toMatch(/2024-06-15/);
    });
  });

  describe('Navigation', () => {
    it('should go back', () => {
      component.goBack();
      expect(location.back).toHaveBeenCalled();
    });
  });

  describe('Component Lifecycle', () => {
    it('should cleanup on destroy', () => {
      component.ngOnInit();
      
      const destroySpy = vi.spyOn(component['destroy$'], 'next');
      const completeSpy = vi.spyOn(component['destroy$'], 'complete');
      
      component.ngOnDestroy();
      
      expect(destroySpy).toHaveBeenCalled();
      expect(completeSpy).toHaveBeenCalled();
    });
  });

  describe('Async Validator Testing', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should skip validation in edit mode', async () => {
      component.isEditMode.set(true);
      const idControl = component.productForm.get('id');
      
      const result = await component.idExistsValidator(idControl!);
      
      expect(result).toBeNull();
    });

    it('should return null for empty value', async () => {
      const idControl = component.productForm.get('id');
      idControl?.setValue('');
      
      const result = await component.idExistsValidator(idControl!);
      
      expect(result).toBeNull();
    });
  });

  describe('Date Methods', () => {
    beforeEach(() => {
      component.ngOnInit();
    });

    it('should calculate revision date correctly', () => {
      const revisionDate = component.calculateRevisionDate('2024-06-15');
      expect(revisionDate).toBe('2025-06-15');
    });
  });
});