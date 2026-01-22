import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DropdownComponent } from './dropdown';
import { ElementRef } from '@angular/core';

describe('DropdownComponent', () => {
  let component: DropdownComponent;
  let fixture: ComponentFixture<DropdownComponent>;

  const mockOptions = [
    { label: 'Editar', value: 'edit' },
    { label: 'Eliminar', value: 'delete' },
    { label: 'Ver', value: 'view' }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropdownComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(DropdownComponent);
    component = fixture.componentInstance;
    
    component.dropdownBtn = {
      nativeElement: {
        getBoundingClientRect: () => ({
          bottom: 100,
          right: 200,
          top: 80,
          left: 150,
          width: 50,
          height: 20
        })
      }
    } as ElementRef;

    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.label).toBe('⋮');
      expect(component.options).toEqual([]);
      expect(component.isOpen()).toBe(false);
    });

    it('should accept input properties', () => {
      component.label = 'Acciones';
      component.options = mockOptions;

      expect(component.label).toBe('Acciones');
      expect(component.options).toEqual(mockOptions);
    });
  });

  describe('Dropdown State Management', () => {
    it('should open dropdown when closed', () => {
      expect(component.isOpen()).toBe(false);

      component.toggle();

      expect(component.isOpen()).toBe(true);
    });

    it('should close dropdown when open', () => {
      component.isOpen.set(true);

      component.toggle();

      expect(component.isOpen()).toBe(false);
    });

    it('should handle multiple toggles correctly', () => {
      expect(component.isOpen()).toBe(false);

      component.toggle();
      expect(component.isOpen()).toBe(true);

      component.toggle();
      expect(component.isOpen()).toBe(false);

      component.toggle();
      expect(component.isOpen()).toBe(true);
    });
  });

  describe('Option Selection', () => {
    it('should emit selectOption when choose is called', () => {
      const spy = vi.spyOn(component.selectOption, 'emit');

      component.choose('edit');

      expect(spy).toHaveBeenCalledWith('edit');
    });

    it('should close dropdown after selecting option', () => {
      component.isOpen.set(true);

      component.choose('delete');

      expect(component.isOpen()).toBe(false);
    });

    it('should emit and close on option selection', () => {
      const spy = vi.spyOn(component.selectOption, 'emit');
      component.isOpen.set(true);

      component.choose('view');

      expect(spy).toHaveBeenCalledWith('view');
      expect(component.isOpen()).toBe(false);
    });
  });

  describe('Event Handling', () => {
    it('should close dropdown when clicking outside', () => {
      component.isOpen.set(true);
      
      const mockEvent = {
        target: {
          closest: vi.fn().mockReturnValue(null)
        }
      } as any;

      component.handleClickOutside(mockEvent);

      expect(component.isOpen()).toBe(false);
    });

    it('should not close dropdown when clicking inside', () => {
      component.isOpen.set(true);
      
      const mockEvent = {
        target: {
          closest: vi.fn().mockReturnValue(document.createElement('div'))
        }
      } as any;

      component.handleClickOutside(mockEvent);

      expect(component.isOpen()).toBe(true);
    });

    it('should close dropdown on window resize', () => {
      component.isOpen.set(true);

      component.handlePositionChange();

      expect(component.isOpen()).toBe(false);
    });

    it('should close dropdown on window scroll', () => {
      component.isOpen.set(true);

      component.handlePositionChange();

      expect(component.isOpen()).toBe(false);
    });
  });

  describe('Lifecycle', () => {
    it('should not throw error on destroy when no portal exists', () => {
      component['portalElement'] = null;

      expect(() => component.ngOnDestroy()).not.toThrow();
    });

    it('should handle destroy with portal element', () => {
      // Simular que existe un portal
      const mockElement = document.createElement('div');
      component['portalElement'] = mockElement;

      expect(() => component.ngOnDestroy()).not.toThrow();
      expect(component['portalElement']).toBeNull();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty options array', () => {
      component.options = [];

      expect(() => component.toggle()).not.toThrow();
      expect(component.options.length).toBe(0);
    });

    it('should handle null option value', () => {
      const spy = vi.spyOn(component.selectOption, 'emit');

      component.choose(null);

      expect(spy).toHaveBeenCalledWith(null);
      expect(component.isOpen()).toBe(false);
    });

    it('should handle undefined option value', () => {
      const spy = vi.spyOn(component.selectOption, 'emit');

      component.choose(undefined);

      expect(spy).toHaveBeenCalledWith(undefined);
      expect(component.isOpen()).toBe(false);
    });
  });

  describe('Integration Tests', () => {
    beforeEach(() => {
      component.options = mockOptions;
    });

    it('should complete full workflow', () => {
      const spy = vi.spyOn(component.selectOption, 'emit');

      expect(component.isOpen()).toBe(false);

      component.toggle();
      expect(component.isOpen()).toBe(true);

      component.choose('edit');
      expect(spy).toHaveBeenCalledWith('edit');
      expect(component.isOpen()).toBe(false);
    });

    it('should handle rapid interactions', () => {
      const spy = vi.spyOn(component.selectOption, 'emit');

      component.toggle(); 
      component.toggle();
      component.toggle(); 

      expect(component.isOpen()).toBe(true);

      component.choose('delete');

      expect(spy).toHaveBeenCalledWith('delete');
      expect(component.isOpen()).toBe(false);
    });

    it('should handle external events while open', () => {
      component.toggle();
      expect(component.isOpen()).toBe(true);

      component.handlePositionChange();
      expect(component.isOpen()).toBe(false);

      component.toggle();
      expect(component.isOpen()).toBe(true);

      const mockEvent = {
        target: { closest: vi.fn().mockReturnValue(null) }
      } as any;
      
      component.handleClickOutside(mockEvent);
      expect(component.isOpen()).toBe(false);
    });
  });
});