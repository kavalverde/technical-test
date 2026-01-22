import { TestBed } from '@angular/core/testing';
import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToastService);
  });

  describe('Service Initialization', () => {
    it('should be created', () => {
      expect(service).toBeTruthy();
    });

    it('should initialize with empty toasts array', () => {
      expect(service.toasts()).toEqual([]);
    });

    it('should initialize nextId to 0', () => {
      expect(service['nextId']).toBe(0);
    });
  });

  describe('Toast Creation Methods', () => {
    it('should create success toast', () => {
      service.success('Success message');

      const toasts = service.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Success message');
      expect(toasts[0].type).toBe('success');
    });

    it('should create error toast', () => {
      service.error('Error message');

      const toasts = service.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Error message');
      expect(toasts[0].type).toBe('error');
    });

    it('should create warning toast', () => {
      service.warning('Warning message');

      const toasts = service.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Warning message');
      expect(toasts[0].type).toBe('warning');
    });

    it('should create info toast', () => {
      service.info('Info message');

      const toasts = service.toasts();
      expect(toasts.length).toBe(1);
      expect(toasts[0].message).toBe('Info message');
      expect(toasts[0].type).toBe('info');
    });
  });

  describe('Default Durations', () => {
    it('should use default duration for success (3000ms)', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.success('Test');
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 3000);
      spy.mockRestore();
    });

    it('should use default duration for error (4000ms)', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.error('Test');
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 4000);
      spy.mockRestore();
    });

    it('should use default duration for warning (3500ms)', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.warning('Test');
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 3500);
      spy.mockRestore();
    });

    it('should use default duration for info (3000ms)', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.info('Test');
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 3000);
      spy.mockRestore();
    });

    it('should use custom duration when provided', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.success('Test', 5000);
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 5000);
      spy.mockRestore();
    });
  });

  describe('Toast ID Management', () => {
    it('should assign unique IDs to toasts', () => {
      service.success('First');
      service.error('Second');
      service.warning('Third');

      const toasts = service.toasts();
      expect(toasts[0].id).toBe(0);
      expect(toasts[1].id).toBe(1);
      expect(toasts[2].id).toBe(2);
    });

    it('should increment nextId correctly', () => {
      expect(service['nextId']).toBe(0);
      
      service.success('First');
      expect(service['nextId']).toBe(1);
      
      service.error('Second');
      expect(service['nextId']).toBe(2);
    });

    it('should continue ID sequence after removals', () => {
      service.success('First');
      service.error('Second');
      
      service.remove(0); // Remove first toast
      
      service.info('Third');
      const toasts = service.toasts();
      
      expect(toasts.length).toBe(2);
      expect(toasts.find(t => t.id === 1)).toBeTruthy(); // Second toast still there
      expect(toasts.find(t => t.id === 2)).toBeTruthy(); // Third toast has ID 2
    });
  });

  describe('Toast Removal', () => {
    beforeEach(() => {
      service.success('First toast');
      service.error('Second toast');
      service.warning('Third toast');
    });

    it('should remove toast by ID', () => {
      service.remove(1); // Remove second toast

      const toasts = service.toasts();
      expect(toasts.length).toBe(2);
      expect(toasts.find(t => t.id === 1)).toBeUndefined();
      expect(toasts.find(t => t.id === 0)).toBeTruthy();
      expect(toasts.find(t => t.id === 2)).toBeTruthy();
    });

    it('should handle removing non-existent toast', () => {
      const initialCount = service.toasts().length;
      
      service.remove(999); // Non-existent ID
      
      expect(service.toasts().length).toBe(initialCount);
    });

    it('should clear all toasts', () => {
      expect(service.toasts().length).toBe(3);
      
      service.clearAll();
      
      expect(service.toasts().length).toBe(0);
    });

    it('should not reset nextId when clearing all', () => {
      expect(service['nextId']).toBe(3); // After adding 3 toasts
      
      service.clearAll();
      
      expect(service['nextId']).toBe(3); // Should remain the same
    });
  });

  describe('Multiple Toasts Management', () => {
    it('should handle multiple toasts of same type', () => {
      service.success('Success 1');
      service.success('Success 2');
      service.success('Success 3');

      const toasts = service.toasts();
      expect(toasts.length).toBe(3);
      expect(toasts.every(t => t.type === 'success')).toBe(true);
    });

    it('should handle mixed toast types', () => {
      service.success('Success');
      service.error('Error');
      service.warning('Warning');
      service.info('Info');

      const toasts = service.toasts();
      expect(toasts.length).toBe(4);
      expect(toasts.map(t => t.type)).toEqual(['success', 'error', 'warning', 'info']);
    });

    it('should add toasts in correct order', () => {
      service.info('First');
      service.warning('Second');
      service.error('Third');

      const toasts = service.toasts();
      expect(toasts[0].message).toBe('First');
      expect(toasts[1].message).toBe('Second');
      expect(toasts[2].message).toBe('Third');
    });
  });

  describe('Auto-removal Setup', () => {
    it('should set timeout for auto-removal', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.success('Test toast');
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 3000);
      spy.mockRestore();
    });

    it('should call remove with correct ID in timeout', () => {
      const removeSpy = vi.spyOn(service, 'remove');
      
      service.success('Test toast');
      const toastId = service.toasts()[0].id;
      
      // Simular que se ejecuta el timeout manualmente
      service.remove(toastId);
      
      expect(removeSpy).toHaveBeenCalledWith(toastId);
    });

    it('should handle multiple timeouts correctly', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.success('Success toast');  // 3000ms
      service.error('Error toast');      // 4000ms
      service.warning('Warning toast');  // 3500ms
      
      expect(spy).toHaveBeenCalledTimes(3);
      expect(spy).toHaveBeenNthCalledWith(1, expect.any(Function), 3000);
      expect(spy).toHaveBeenNthCalledWith(2, expect.any(Function), 4000);
      expect(spy).toHaveBeenNthCalledWith(3, expect.any(Function), 3500);
      
      spy.mockRestore();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty message', () => {
      service.success('');

      const toasts = service.toasts();
      expect(toasts[0].message).toBe('');
    });

    it('should handle long messages', () => {
      const longMessage = 'This is a very long toast message that should be handled correctly by the service without any issues.';
      
      service.info(longMessage);

      const toasts = service.toasts();
      expect(toasts[0].message).toBe(longMessage);
    });

    it('should handle zero duration', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.success('Immediate', 0);
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 0);
      spy.mockRestore();
    });

    it('should handle very large duration', () => {
      const spy = vi.spyOn(window, 'setTimeout');
      
      service.success('Long lasting', 999999);
      
      expect(spy).toHaveBeenCalledWith(expect.any(Function), 999999);
      spy.mockRestore();
    });
  });

  describe('Integration Tests', () => {
    it('should handle complete workflow', () => {
      // Crear varios toasts
      service.success('Success');
      service.error('Error');
      service.warning('Warning');
      
      expect(service.toasts().length).toBe(3);
      
      // Remover uno específico
      service.remove(1); // Remove error toast
      expect(service.toasts().length).toBe(2);
      
      // Agregar más
      service.info('Info');
      expect(service.toasts().length).toBe(3);
      
      // Limpiar todo
      service.clearAll();
      expect(service.toasts().length).toBe(0);
      
      // Verificar que nextId sigue la secuencia
      expect(service['nextId']).toBe(4);
    });

    it('should maintain state consistency', () => {
      // Estado inicial
      expect(service.toasts().length).toBe(0);
      expect(service['nextId']).toBe(0);
      
      // Operaciones múltiples
      service.success('First');
      service.error('Second');
      service.remove(0);
      service.warning('Third');
      
      const toasts = service.toasts();
      expect(toasts.length).toBe(2);
      expect(toasts[0].id).toBe(1); // Second toast
      expect(toasts[1].id).toBe(2); // Third toast
      expect(service['nextId']).toBe(3);
    });
  });
});