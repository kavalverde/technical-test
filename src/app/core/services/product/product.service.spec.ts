import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { ProductService } from './product.service';
import { Product, CreateProductDto, UpdateProductDto, ProductsResponse, ProductResponse } from '@core/models';
import { environment } from '@environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let httpTestingController: HttpTestingController;
  const apiUrl = environment.apiUrl + '/products';

  const mockProduct: Product = {
    id: 'test-id',
    name: 'Test Product',
    description: 'Test Description',
    logo: 'test-logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01'
  };

  const mockProducts: Product[] = [mockProduct];

  const mockCreateProductDto: CreateProductDto = {
    id: 'new-id',
    name: 'New Product',
    description: 'New Description',
    logo: 'new-logo.png',
    date_release: '2024-03-01',
    date_revision: '2025-03-01'
  };

  const mockUpdateProductDto: UpdateProductDto = {
    name: 'Updated Product',
    description: 'Updated Description',
    logo: 'updated-logo.png',
    date_release: '2024-04-01',
    date_revision: '2025-04-01'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    
    service = TestBed.inject(ProductService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  describe('Service Creation', () => {
    it('should be created', () => {
      expect(service).toBeTruthy();
    });
  });

  describe('getProducts', () => {
    it('should retrieve products from API', () => {
      const mockResponse: ProductsResponse = { data: mockProducts };

      service.getProducts().subscribe({
        next: (products) => {
          expect(products).toEqual(mockProducts);
          expect(products.length).toBe(1);
        }
      });

      const req = httpTestingController.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should return empty array when no products found', () => {
      const mockResponse: ProductsResponse = { data: [] };

      service.getProducts().subscribe({
        next: (products) => {
          expect(products).toEqual([]);
          expect(products.length).toBe(0);
        }
      });

      const req = httpTestingController.expectOne(apiUrl);
      req.flush(mockResponse);
    });
  });

  describe('createProduct', () => {
    it('should create a new product', () => {
      const mockResponse: ProductResponse = {
        message: 'Product added successfully',
        data: { ...mockCreateProductDto }
      };

      service.createProduct(mockCreateProductDto).subscribe({
        next: (product) => {
          expect(product).toEqual(mockCreateProductDto);
          expect(product.id).toBe('new-id');
          expect(product.name).toBe('New Product');
        }
      });

      const req = httpTestingController.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(mockCreateProductDto);
      req.flush(mockResponse);
    });

    it('should send correct data structure', () => {
      const mockResponse: ProductResponse = {
        message: 'Product added successfully',
        data: mockCreateProductDto
      };

      service.createProduct(mockCreateProductDto).subscribe();

      const req = httpTestingController.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toHaveProperty('id');
      expect(req.request.body).toHaveProperty('name');
      expect(req.request.body).toHaveProperty('description');
      req.flush(mockResponse);
    });
  });

  describe('updateProduct', () => {
    const productId = 'test-id';

    it('should update an existing product', () => {
      const mockResponse: ProductResponse = {
        message: 'Product updated successfully',
        data: { id: productId, ...mockUpdateProductDto }
      };

      service.updateProduct(productId, mockUpdateProductDto).subscribe({
        next: (product) => {
          expect(product.name).toBe('Updated Product');
          expect(product.description).toBe('Updated Description');
        }
      });

      const req = httpTestingController.expectOne(`${apiUrl}/${productId}`);
      expect(req.request.method).toBe('PUT');
      expect(req.request.body).toEqual(mockUpdateProductDto);
      req.flush(mockResponse);
    });

    it('should not include id in request body', () => {
      const mockResponse: ProductResponse = {
        message: 'Product updated successfully',
        data: { id: productId, ...mockUpdateProductDto }
      };

      service.updateProduct(productId, mockUpdateProductDto).subscribe();

      const req = httpTestingController.expectOne(`${apiUrl}/${productId}`);
      expect(req.request.body).not.toHaveProperty('id');
      expect(req.request.body).toHaveProperty('name');
      req.flush(mockResponse);
    });
  });

  describe('deleteProduct', () => {
    const productId = 'test-id';

    it('should delete a product', () => {
      service.deleteProduct(productId).subscribe({
        next: (response) => {
          expect(response == null || typeof response === 'object').toBe(true);
        }
      });

      const req = httpTestingController.expectOne(`${apiUrl}/${productId}`);
      expect(req.request.method).toBe('DELETE');
      req.flush({});
    });

    it('should make DELETE request to correct URL', () => {
      const testId = 'specific-product-id';
      
      service.deleteProduct(testId).subscribe();

      const req = httpTestingController.expectOne(`${apiUrl}/${testId}`);
      expect(req.request.method).toBe('DELETE');
      expect(req.request.body).toBeNull();
      req.flush({});
    });
  });

  describe('verifyIdExists', () => {
    const productId = 'test-id';

    it('should return true when product exists', () => {
      service.verifyIdExists(productId).subscribe({
        next: (exists) => {
          expect(exists).toBe(true);
          expect(typeof exists).toBe('boolean');
        }
      });

      const req = httpTestingController.expectOne(`${apiUrl}/verification/${productId}`);
      expect(req.request.method).toBe('GET');
      req.flush(true);
    });

    it('should return false when product does not exist', () => {
      service.verifyIdExists('non-existent-id').subscribe({
        next: (exists) => {
          expect(exists).toBe(false);
          expect(typeof exists).toBe('boolean');
        }
      });

      const req = httpTestingController.expectOne(`${apiUrl}/verification/non-existent-id`);
      req.flush(false);
    });

    it('should make request to correct endpoint', () => {
      const testId = 'verification-test-id';
      
      service.verifyIdExists(testId).subscribe();

      const req = httpTestingController.expectOne(`${apiUrl}/verification/${testId}`);
      expect(req.request.method).toBe('GET');
      expect(req.request.body).toBeNull();
      req.flush(false);
    });
  });

  describe('Basic Error Handling', () => {
    it('should log errors to console', () => {
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      service.getProducts().subscribe({
        error: () => {
          expect(consoleSpy).toHaveBeenCalled();
        }
      });

      const req = httpTestingController.expectOne(apiUrl);
      req.flush('Error', { status: 500, statusText: 'Server Error' });
      
      consoleSpy.mockRestore();
    });
  });

  describe('Integration Tests', () => {
    it('should handle basic CRUD workflow', () => {
      const createResponse: ProductResponse = {
        message: 'Product added successfully',
        data: mockCreateProductDto
      };

      service.createProduct(mockCreateProductDto).subscribe({
        next: (product) => {
          expect(product.id).toBe('new-id');
        }
      });

      let req = httpTestingController.expectOne(apiUrl);
      req.flush(createResponse);

      service.verifyIdExists('new-id').subscribe({
        next: (exists) => {
          expect(exists).toBe(true);
        }
      });

      req = httpTestingController.expectOne(`${apiUrl}/verification/new-id`);
      req.flush(true);

      const updateResponse: ProductResponse = {
        message: 'Product updated successfully',
        data: { id: 'new-id', ...mockUpdateProductDto }
      };

      service.updateProduct('new-id', mockUpdateProductDto).subscribe({
        next: (product) => {
          expect(product.name).toBe('Updated Product');
        }
      });

      req = httpTestingController.expectOne(`${apiUrl}/new-id`);
      req.flush(updateResponse);

      service.deleteProduct('new-id').subscribe();

      req = httpTestingController.expectOne(`${apiUrl}/new-id`);
      req.flush({});
    });
  });
});