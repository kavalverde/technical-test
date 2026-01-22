import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination';

describe('PaginationComponent', () => {
  let component: PaginationComponent;
  let fixture: ComponentFixture<PaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginationComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(PaginationComponent);
    component = fixture.componentInstance;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.totalResults).toBe(0);
      expect(component.pageSize).toBe(5);
      expect(component.pageSizes).toEqual([5, 10, 20]);
    });

    it('should accept input properties', () => {
      component.totalResults = 50;
      component.pageSize = 10;
      component.pageSizes = [10, 25, 50];

      expect(component.totalResults).toBe(50);
      expect(component.pageSize).toBe(10);
      expect(component.pageSizes).toEqual([10, 25, 50]);
    });
  });

  describe('Event Handling', () => {
    it('should emit pageSizeChange when onPageSizeChange is called', () => {
      const spy = vi.spyOn(component.pageSizeChange, 'emit');
      const mockEvent = {
        target: { value: '10' }
      } as any;

      component.onPageSizeChange(mockEvent);

      expect(spy).toHaveBeenCalledWith(10);
    });

    it('should convert string value to number', () => {
      const spy = vi.spyOn(component.pageSizeChange, 'emit');
      const mockEvent = {
        target: { value: '20' }
      } as any;

      component.onPageSizeChange(mockEvent);

      expect(spy).toHaveBeenCalledWith(20);
    });
  });

  describe('Rendering', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });
    it('should display zero results correctly', () => {
      component.totalResults = 0;
      fixture.detectChanges();

      const resultsCount = fixture.nativeElement.querySelector('.results-count');
      expect(resultsCount?.textContent?.trim()).toBe('0 Resultados');
    });

    it('should render all page size options', () => {
      component.pageSizes = [5, 10, 20];
      fixture.detectChanges();

      const options = fixture.nativeElement.querySelectorAll('option');
      expect(options.length).toBe(3);
      expect(options[0]?.value).toBe('5');
      expect(options[1]?.value).toBe('10');
      expect(options[2]?.value).toBe('20');
    });
  });

  describe('User Interaction', () => {
    beforeEach(() => {
      component.totalResults = 50;
      component.pageSize = 5;
      component.pageSizes = [5, 10, 20];
      fixture.detectChanges();
    });

    it('should emit pageSizeChange when select changes', () => {
      const spy = vi.spyOn(component.pageSizeChange, 'emit');
      const selector = fixture.nativeElement.querySelector('.page-size-selector');

      // Simular cambio de valor
      selector.value = '10';
      selector.dispatchEvent(new Event('change'));

      expect(spy).toHaveBeenCalledWith(10);
    });

    it('should handle different page size selections', () => {
      const spy = vi.spyOn(component.pageSizeChange, 'emit');
      const selector = fixture.nativeElement.querySelector('.page-size-selector');

      selector.value = '20';
      selector.dispatchEvent(new Event('change'));
      expect(spy).toHaveBeenCalledWith(20);

      selector.value = '5';
      selector.dispatchEvent(new Event('change'));
      expect(spy).toHaveBeenCalledWith(5);
    });
  });

  describe('Edge Cases', () => {
    it('should handle large numbers', () => {
      component.totalResults = 999999;
      fixture.detectChanges();

      const resultsCount = fixture.nativeElement.querySelector('.results-count');
      expect(resultsCount?.textContent?.trim()).toBe('999999 Resultados');
    });

    it('should handle custom page sizes', () => {
      component.pageSizes = [1, 100, 500];
      fixture.detectChanges();

      const options = fixture.nativeElement.querySelectorAll('option');
      expect(options.length).toBe(3);
      expect(options[0]?.value).toBe('1');
      expect(options[1]?.value).toBe('100');
      expect(options[2]?.value).toBe('500');
    });

    it('should handle empty page sizes array', () => {
      component.pageSizes = [];
      fixture.detectChanges();

      const options = fixture.nativeElement.querySelectorAll('option');
      expect(options.length).toBe(0);
    });

    it('should handle single page size option', () => {
      component.pageSizes = [10];
      fixture.detectChanges();

      const options = fixture.nativeElement.querySelectorAll('option');
      expect(options.length).toBe(1);
      expect(options[0]?.value).toBe('10');
    });
  });

  describe('Integration Tests', () => {
    it('should complete full workflow', () => {
      const spy = vi.spyOn(component.pageSizeChange, 'emit');
      
      component.totalResults = 100;
      component.pageSize = 5;
      component.pageSizes = [5, 10, 20];
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelector('.results-count')?.textContent?.trim()).toBe('100 Resultados');
      expect((fixture.nativeElement.querySelector('.page-size-selector') as HTMLSelectElement)?.value).toBe('5');

      // Cambiar tamaño de página
      const selector = fixture.nativeElement.querySelector('.page-size-selector');
      selector.value = '20';
      selector.dispatchEvent(new Event('change'));

      expect(spy).toHaveBeenCalledWith(20);
    });
  });
});