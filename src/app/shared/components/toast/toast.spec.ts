import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastComponent } from './toast';

describe('ToastComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with empty toasts array', () => {
      expect(component.toasts()).toEqual([]);
    });

    it('should initialize nextId signal to 0', () => {
      expect(component['nextId']()).toBe(0);
    });
  });

  describe('Toast Creation Methods', () => {
    it('should create success toast', () => {
      component.success('Success message');

      const toasts = component.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Success message');
      expect(toasts[0].type).toBe('success');
    });

    it('should create error toast', () => {
      component.error('Error message');

      const toasts = component.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Error message');
      expect(toasts[0].type).toBe('error');
    });

    it('should create warning toast', () => {
      component.warning('Warning message');

      const toasts = component.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Warning message');
      expect(toasts[0].type).toBe('warning');
    });

    it('should create info toast', () => {
      component.info('Info message');

      const toasts = component.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Info message');
      expect(toasts[0].type).toBe('info');
    });
  });

  describe('Generic Show Method', () => {
    it('should create toast with default type info', () => {
      component.show('Default message');

      const toasts = component.toasts();
      expect(toasts[0].type).toBe('info');
    });

    it('should create toast with custom type', () => {
      component.show('Custom message', 'warning');

      const toasts = component.toasts();
      expect(toasts[0].type).toBe('warning');
    });

    it('should assign unique IDs to toasts', () => {
      component.show('First toast');
      component.show('Second toast');

      const toasts = component.toasts();
      expect(toasts[0].id).toBe(0);
      expect(toasts[1].id).toBe(1);
      expect(component['nextId']()).toBe(2);
    });

    it('should increment nextId signal correctly', () => {
      expect(component['nextId']()).toBe(0);
      
      component.show('First toast');
      expect(component['nextId']()).toBe(1);
      
      component.show('Second toast');
      expect(component['nextId']()).toBe(2);
      
      component.show('Third toast');
      expect(component['nextId']()).toBe(3);
    });

    it('should add multiple toasts to array', () => {
      component.show('First toast');
      component.show('Second toast');
      component.show('Third toast');

      expect(component.toasts().length).toBe(3);
    });

    it('should set timeout for auto-removal', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      component.show('Test toast', 'info', 5000);
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 5000);
      spy.mockRestore();
    });
  });

  describe('Toast Removal', () => {
    beforeEach(() => {
      component.show('Toast 1');
      component.show('Toast 2');
      component.show('Toast 3');
    });

    it('should remove specific toast by ID', () => {
      const initialToasts = component.toasts();
      const toastToRemove = initialToasts[1];

      component.removeToast(toastToRemove.id);

      const remainingToasts = component.toasts();
      expect(remainingToasts.length).toBe(2);
      expect(remainingToasts.find(t => t.id === toastToRemove.id)).toBeUndefined();
    });

    it('should keep other toasts when removing one', () => {
      const initialToasts = component.toasts();
      const firstToast = initialToasts[0];
      const thirdToast = initialToasts[2];

      component.removeToast(1); 

      const remainingToasts = component.toasts();
      expect(remainingToasts.length).toBe(2);
      expect(remainingToasts.find(t => t.id === firstToast.id)).toBeTruthy();
      expect(remainingToasts.find(t => t.id === thirdToast.id)).toBeTruthy();
    });

    it('should clear all toasts', () => {
      expect(component.toasts().length).toBe(3);

      component.clearAll();

      expect(component.toasts().length).toBe(0);
    });

    it('should not affect nextId when removing toasts', () => {
      expect(component['nextId']()).toBe(3); 
      
      component.removeToast(1);
      expect(component['nextId']()).toBe(3);
      
      component.clearAll();
      expect(component['nextId']()).toBe(3); 
    });
  });

  describe('Manual Auto-removal Testing', () => {
    it('should call removeToast after timeout manually', () => {
      const spy = vi.spyOn(component, 'removeToast');
      
      component.show('Test toast', 'info', 0);
      
      const toastId = 0; 
      component.removeToast(toastId);
      
      expect(spy).toHaveBeenCalledWith(toastId);
      expect(component.toasts().length).toBe(0);
    });

    it('should handle auto-removal callback correctly', () => {
      component.show('Test toast 1');
      component.show('Test toast 2');
      
      expect(component.toasts().length).toBe(2);
      
      component.removeToast(0);
      
      expect(component.toasts().length).toBe(1);
      expect(component.toasts()[0].id).toBe(1);
    });
  });

  describe('DOM Rendering', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should render toast container', () => {
      const container = fixture.nativeElement.querySelector('.toast-container');
      expect(container).toBeTruthy();
    });

    it('should render no toasts initially', () => {
      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      expect(toasts.length).toBe(0);
    });

    it('should render toast with correct message', () => {
      component.success('Test message');
      fixture.detectChanges();

      const message = fixture.nativeElement.querySelector('.toast-message');
      expect(message?.textContent?.trim()).toBe('Test message');
    });

    it('should render toast with correct CSS class for type', () => {
      component.error('Error toast');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast?.classList.contains('toast-error')).toBe(true);
    });

    it('should render correct icon for each type', () => {
      component.success('Success');
      component.error('Error');
      component.warning('Warning');
      component.info('Info');
      fixture.detectChanges();

      const icons = fixture.nativeElement.querySelectorAll('.toast-icon');
      expect(icons[0]?.textContent?.trim()).toBe('✓');
      expect(icons[1]?.textContent?.trim()).toBe('✕');
      expect(icons[2]?.textContent?.trim()).toBe('⚠');
      expect(icons[3]?.textContent?.trim()).toBe('ℹ');
    });

    it('should render close button for each toast', () => {
      component.success('Test toast');
      fixture.detectChanges();

      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      expect(closeButton).toBeTruthy();
      expect(closeButton?.textContent?.trim()).toBe('×');
    });

    it('should render multiple toasts', () => {
      component.success('First');
      component.error('Second');
      component.warning('Third');
      fixture.detectChanges();

      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      expect(toasts.length).toBe(3);
    });
  });

  describe('User Interaction', () => {
    beforeEach(() => {
      component.success('First toast');
      component.error('Second toast');
      fixture.detectChanges();
    });

    it('should remove toast when clicked', () => {
      const toast = fixture.nativeElement.querySelector('.toast');
      
      toast?.click();

      expect(component.toasts().length).toBe(1);
    });

    it('should remove toast when close button is clicked', () => {
      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      
      closeButton?.click();

      expect(component.toasts().length).toBe(1);
    });

    it('should not propagate click event when close button is clicked', () => {
      const spy = vi.spyOn(component, 'removeToast');
      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      
      closeButton?.click();
      
      expect(spy).toHaveBeenCalledTimes(1);
    });
  });

  describe('Integration Tests', () => {
    it('should handle toast creation and removal workflow', () => {
      component.success('Lifecycle test');
      fixture.detectChanges();
      
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(1);
      expect(fixture.nativeElement.querySelector('.toast-message')?.textContent?.trim()).toBe('Lifecycle test');
      
      component.removeToast(0);
      fixture.detectChanges();
      
      expect(component.toasts().length).toBe(0);
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(0);
    });

    it('should handle mixed toast types and interactions', () => {
      component.success('Success');
      component.error('Error');
      component.warning('Warning');
      fixture.detectChanges();

      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(3);
      
      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      closeButton?.click();
      fixture.detectChanges();
      
      expect(component.toasts().length).toBe(2);
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(2);

      component.clearAll();
      fixture.detectChanges();
      
      expect(component.toasts().length).toBe(0);
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(0);
    });

    it('should maintain proper ID sequence after mixed operations', () => {
      component.success('First');
      component.error('Second');
      expect(component['nextId']()).toBe(2);
      
      component.removeToast(0);
      expect(component['nextId']()).toBe(2);
      
      component.info('Third');
      expect(component['nextId']()).toBe(3); 
      
      const toasts = component.toasts();
      expect(toasts.find(t => t.id === 2)).toBeTruthy(); 
    });
  });
});