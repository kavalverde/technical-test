import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SkeletonComponent } from './skeleton';

describe('SkeletonComponent', () => {
  let component: SkeletonComponent;
  let fixture: ComponentFixture<SkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkeletonComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SkeletonComponent);
    component = fixture.componentInstance;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.rows).toBe(5);
    });

    it('should accept input property', () => {
      component.rows = 10;
      expect(component.rows).toBe(10);
    });
  });

  describe('Rows Array Generation', () => {
    it('should generate array with default number of rows', () => {
      const result = component.rowsArray;
      expect(result.length).toBe(5);
      expect(result).toEqual([0, 0, 0, 0, 0]);
    });

    it('should generate array with custom number of rows', () => {
      component.rows = 3;
      const result = component.rowsArray;
      expect(result.length).toBe(3);
      expect(result).toEqual([0, 0, 0]);
    });

    it('should generate array with single row', () => {
      component.rows = 1;
      const result = component.rowsArray;
      expect(result.length).toBe(1);
      expect(result).toEqual([0]);
    });

    it('should handle zero rows', () => {
      component.rows = 0;
      const result = component.rowsArray;
      expect(result.length).toBe(0);
      expect(result).toEqual([]);
    });

    it('should handle large number of rows', () => {
      component.rows = 100;
      const result = component.rowsArray;
      expect(result.length).toBe(100);
    });
  });

  describe('Rendering', () => {
    it('should render skeleton container', () => {
      fixture.detectChanges();
      const container = fixture.nativeElement.querySelector('.skeleton-container');
      expect(container).toBeTruthy();
    });

    it('should render default number of skeleton rows', () => {
      fixture.detectChanges();
      const rows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      expect(rows.length).toBe(5);
    });

    it('should render custom number of skeleton rows', () => {
      component.rows = 8;
      fixture.detectChanges();
      const rows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      expect(rows.length).toBe(8);
    });

    it('should render no rows when rows is zero', () => {
      component.rows = 0;
      fixture.detectChanges();
      const rows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      expect(rows.length).toBe(0);
    });

    it('should render skeleton cells in each row', () => {
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector('.skeleton-row');
      const cells = firstRow?.querySelectorAll('.skeleton-cell');
      expect(cells?.length).toBe(5);
    });

    it('should render correct cell types', () => {
      fixture.detectChanges();
      const firstRow = fixture.nativeElement.querySelector('.skeleton-row');
      const cells = firstRow?.querySelectorAll('.skeleton-cell');
      
      expect(cells?.[0]?.classList.contains('skeleton-logo')).toBe(true);
      expect(cells?.[1]?.classList.contains('skeleton-text')).toBe(true);
      expect(cells?.[2]?.classList.contains('skeleton-text')).toBe(true);
      expect(cells?.[3]?.classList.contains('skeleton-date')).toBe(true);
      expect(cells?.[4]?.classList.contains('skeleton-date')).toBe(true);
    });

    it('should render same structure for all rows', () => {
      component.rows = 3;
      fixture.detectChanges();
      
      const rows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      
      rows.forEach((row: Element) => {
        const cells = row.querySelectorAll('.skeleton-cell');
        expect(cells.length).toBe(5);
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle negative rows value', () => {
      component.rows = -1;
      const result = component.rowsArray;
      expect(result.length).toBe(0);
    });

    it('should handle very large rows value', () => {
      component.rows = 1000;
      fixture.detectChanges();
      
      const rows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      expect(rows.length).toBe(1000);
    });

    it('should update DOM when rows property changes', () => {
      component.rows = 2;
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.skeleton-row').length).toBe(2);
      
      component.rows = 7;
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.skeleton-row').length).toBe(7);
    });
  });

  describe('Integration Tests', () => {
    it('should complete skeleton loading simulation', () => {
      component.rows = 10;
      fixture.detectChanges();
      const initialRows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      expect(initialRows.length).toBe(10);
      component.rows = 5;
      fixture.detectChanges();
      const updatedRows = fixture.nativeElement.querySelectorAll('.skeleton-row');
      expect(updatedRows.length).toBe(5);
      const firstRow = fixture.nativeElement.querySelector('.skeleton-row');
      const cells = firstRow?.querySelectorAll('.skeleton-cell');
      expect(cells?.length).toBe(5);
    });

    it('should handle dynamic rows updates', () => {
      const testValues = [1, 5, 0, 15, 3];
      
      testValues.forEach(value => {
        component.rows = value;
        fixture.detectChanges();
        
        const rows = fixture.nativeElement.querySelectorAll('.skeleton-row');
        expect(rows.length).toBe(value);
        
        if (value > 0) {
          const firstRow = rows[0];
          const cells = firstRow.querySelectorAll('.skeleton-cell');
          expect(cells.length).toBe(5);
        }
      });
    });
  });
});