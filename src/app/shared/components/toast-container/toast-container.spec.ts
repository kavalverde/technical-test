import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToastContainerComponent } from './toast-container';
import { ToastService } from '@shared/services';

describe('ToastContainerComponent', () => {
  let component: ToastContainerComponent;
  let fixture: ComponentFixture<ToastContainerComponent>;
  let toastService: ToastService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastContainerComponent],
      providers: [ToastService]
    }).compileComponents();

    fixture = TestBed.createComponent(ToastContainerComponent);
    component = fixture.componentInstance;
    toastService = TestBed.inject(ToastService);
    
    // Limpiar toasts antes de cada prueba
    toastService.clearAll();
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should inject ToastService', () => {
      expect(component.toastService).toBeTruthy();
      expect(component.toastService).toBe(toastService);
    });
  });

  describe('Rendering', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should render toast container', () => {
      const container = fixture.nativeElement.querySelector('.toast-container');
      expect(container).toBeTruthy();
    });

    it('should render no toasts when service has empty array', () => {
      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      expect(toasts.length).toBe(0);
    });

    it('should render toast when service has toast', () => {
      toastService.success('Test message');
      fixture.detectChanges();

      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      expect(toasts.length).toBe(1);
    });

    it('should display correct toast message', () => {
      toastService.info('Test toast message');
      fixture.detectChanges();

      const message = fixture.nativeElement.querySelector('.toast-message');
      expect(message?.textContent?.trim()).toBe('Test toast message');
    });

    it('should apply correct CSS class for toast type', () => {
      toastService.error('Error toast');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast?.classList.contains('toast-error')).toBe(true);
    });

    it('should render correct icon for each toast type', () => {
      toastService.success('Success');
      toastService.error('Error');
      toastService.warning('Warning');
      toastService.info('Info');
      fixture.detectChanges();

      const icons = fixture.nativeElement.querySelectorAll('.toast-icon');
      expect(icons[0]?.textContent?.trim()).toBe('✓');
      expect(icons[1]?.textContent?.trim()).toBe('✕');
      expect(icons[2]?.textContent?.trim()).toBe('⚠');
      expect(icons[3]?.textContent?.trim()).toBe('ℹ');
    });

    it('should render close button for each toast', () => {
      toastService.success('Test toast');
      fixture.detectChanges();

      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      expect(closeButton).toBeTruthy();
      expect(closeButton?.textContent?.trim()).toBe('×');
    });

    it('should render multiple toasts', () => {
      toastService.success('First');
      toastService.error('Second');
      toastService.warning('Third');
      fixture.detectChanges();

      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      expect(toasts.length).toBe(3);
    });
  });

  describe('User Interaction', () => {
    beforeEach(() => {
      toastService.success('First toast');
      toastService.error('Second toast');
      fixture.detectChanges();
    });

    it('should call service remove when toast is clicked', () => {
      const spy = vi.spyOn(toastService, 'remove');
      const toast = fixture.nativeElement.querySelector('.toast');
      
      toast?.click();

      expect(spy).toHaveBeenCalledWith(0); // First toast has ID 0
    });

    it('should call service remove when close button is clicked', () => {
      const spy = vi.spyOn(toastService, 'remove');
      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      
      closeButton?.click();

      expect(spy).toHaveBeenCalledWith(0); // First toast has ID 0
    });

    it('should call service remove with correct toast ID', () => {
      const spy = vi.spyOn(toastService, 'remove');
      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      
      // Click en el segundo toast
      toasts[1]?.click();

      expect(spy).toHaveBeenCalledWith(1); // Second toast has ID 1
    });

    it('should actually remove toast from DOM when service removes it', () => {
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(2);
      
      // Remover primer toast
      toastService.remove(0);
      fixture.detectChanges();
      
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(1);
      
      // El mensaje del toast restante debe ser el segundo
      const message = fixture.nativeElement.querySelector('.toast-message');
      expect(message?.textContent?.trim()).toBe('Second toast');
    });

    it('should prevent event propagation on close button click', () => {
      const spy = vi.spyOn(toastService, 'remove');
      const closeButton = fixture.nativeElement.querySelector('.toast-close');
      
      closeButton?.click();
      
      // Debería llamarse solo una vez (del close button), no dos veces
      expect(spy).toHaveBeenCalledTimes(1);
    });
  });

  describe('Toast Type Styling', () => {
    it('should apply success styling', () => {
      toastService.success('Success');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast?.classList.contains('toast-success')).toBe(true);
      expect(toast?.classList.contains('toast-error')).toBe(false);
    });

    it('should apply error styling', () => {
      toastService.error('Error');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast?.classList.contains('toast-error')).toBe(true);
      expect(toast?.classList.contains('toast-success')).toBe(false);
    });

    it('should apply warning styling', () => {
      toastService.warning('Warning');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast?.classList.contains('toast-warning')).toBe(true);
    });

    it('should apply info styling', () => {
      toastService.info('Info');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast?.classList.contains('toast-info')).toBe(true);
    });
  });

  describe('Dynamic Updates', () => {
    it('should update when service toasts change', () => {
      // Estado inicial vacío
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(0);

      // Agregar toast
      toastService.success('New toast');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(1);

      // Agregar otro
      toastService.error('Another toast');
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(2);

      // Limpiar todos
      toastService.clearAll();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(0);
    });

    it('should handle rapid toast additions and removals', () => {
      // Agregar varios toasts rápidamente
      toastService.success('First');
      toastService.error('Second');
      toastService.warning('Third');
      fixture.detectChanges();
      
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(3);

      // Remover uno del medio
      toastService.remove(1);
      fixture.detectChanges();
      
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(2);
      
      // Verificar que quedan los toasts correctos
      const messages = fixture.nativeElement.querySelectorAll('.toast-message');
      expect(messages[0]?.textContent?.trim()).toBe('First');
      expect(messages[1]?.textContent?.trim()).toBe('Third');
    });
  });

  describe('Integration Tests', () => {
    it('should handle complete toast lifecycle', () => {
      // Crear toast
      toastService.warning('Integration test toast');
      fixture.detectChanges();

      // Verificar renderizado
      const toast = fixture.nativeElement.querySelector('.toast');
      expect(toast).toBeTruthy();
      expect(toast?.classList.contains('toast-warning')).toBe(true);
      
      const message = fixture.nativeElement.querySelector('.toast-message');
      expect(message?.textContent?.trim()).toBe('Integration test toast');

      const icon = fixture.nativeElement.querySelector('.toast-icon');
      expect(icon?.textContent?.trim()).toBe('⚠');

      // Simular click para remover
      const initialCount = toastService.toasts().length;
      toast?.click();
      fixture.detectChanges();
      
      expect(toastService.toasts().length).toBe(initialCount - 1);
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(0);
    });

    it('should work with real service methods and different durations', () => {
      // Crear toasts con diferentes duraciones (sin esperar los timeouts)
      toastService.success('Success', 3000);
      toastService.error('Error', 4000);
      toastService.warning('Warning', 3500);
      toastService.info('Info', 3000);
      fixture.detectChanges();
      
      // Verificar que todos se renderizan
      const toasts = fixture.nativeElement.querySelectorAll('.toast');
      expect(toasts.length).toBe(4);
      
      // Verificar tipos y estilos
      expect(toasts[0]?.classList.contains('toast-success')).toBe(true);
      expect(toasts[1]?.classList.contains('toast-error')).toBe(true);
      expect(toasts[2]?.classList.contains('toast-warning')).toBe(true);
      expect(toasts[3]?.classList.contains('toast-info')).toBe(true);
      
      // Simular remoción manual
      toastService.remove(1); // Remove error toast
      fixture.detectChanges();
      
      expect(fixture.nativeElement.querySelectorAll('.toast').length).toBe(3);
    });
  });
});