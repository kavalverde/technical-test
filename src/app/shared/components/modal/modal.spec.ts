import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModalComponent } from './modal';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should initialize with default values', () => {
      expect(component.isOpen).toBe(false);
      expect(component.message).toBe('');
      expect(component.type).toBe('confirm');
      expect(component.confirmText).toBe('Confirmar');
      expect(component.cancelText).toBe('Cancelar');
    });

    it('should accept input properties', () => {
      component.isOpen = true;
      component.message = 'Test message';
      component.type = 'alert';
      component.confirmText = 'OK';
      component.cancelText = 'Cerrar';

      expect(component.isOpen).toBe(true);
      expect(component.message).toBe('Test message');
      expect(component.type).toBe('alert');
      expect(component.confirmText).toBe('OK');
      expect(component.cancelText).toBe('Cerrar');
    });
  });

  describe('Event Emission', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should emit confirmed when onConfirm is called', () => {
      const spy = vi.spyOn(component.confirmed, 'emit');

      component.onConfirm();

      expect(spy).toHaveBeenCalled();
    });

    it('should emit cancelled when onCancel is called', () => {
      const spy = vi.spyOn(component.cancelled, 'emit');

      component.onCancel();

      expect(spy).toHaveBeenCalled();
    });
  });

  describe('Overlay Click Handling', () => {
    beforeEach(() => {
      fixture.detectChanges();
    });

    it('should call onCancel when overlay is clicked on confirm modal', () => {
      const spy = vi.spyOn(component, 'onCancel');
      component.type = 'confirm';

      component.onOverlayClick();

      expect(spy).toHaveBeenCalled();
    });

    it('should not call onCancel when overlay is clicked on alert modal', () => {
      const spy = vi.spyOn(component, 'onCancel');
      component.type = 'alert';

      component.onOverlayClick();

      expect(spy).not.toHaveBeenCalled();
    });
  });

  describe('Modal Types', () => {
    it('should handle confirm modal type', () => {
      component.type = 'confirm';
      expect(component.type).toBe('confirm');
    });

    it('should handle alert modal type', () => {
      component.type = 'alert';
      expect(component.type).toBe('alert');
    });
  });

  describe('Rendering', () => {
    it('should not render modal when isOpen is false', () => {
      component.isOpen = false;
      fixture.detectChanges();

      const modalOverlay = fixture.nativeElement.querySelector('.modal-overlay');
      expect(modalOverlay).toBeNull();
    });

    it('should render modal when isOpen is true', () => {
      component.isOpen = true;
      fixture.detectChanges();

      const modalOverlay = fixture.nativeElement.querySelector('.modal-overlay');
      expect(modalOverlay).toBeTruthy();
    });

    it('should display the message', () => {
      component.isOpen = true;
      component.message = 'Test modal message';
      fixture.detectChanges();

      const messageElement = fixture.nativeElement.querySelector('.modal-message');
      expect(messageElement?.textContent?.trim()).toBe('Test modal message');
    });

    it('should show both buttons for confirm modal', () => {
      component.isOpen = true;
      component.type = 'confirm';
      fixture.detectChanges();

      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons.length).toBe(2);
    });

    it('should show only confirm button for alert modal', () => {
      component.isOpen = true;
      component.type = 'alert';
      fixture.detectChanges();

      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons.length).toBe(1);
    });

    it('should display custom button texts', () => {
      component.isOpen = true;
      component.type = 'confirm';
      component.confirmText = 'Aceptar';
      component.cancelText = 'Rechazar';
      fixture.detectChanges();

      const buttons = fixture.nativeElement.querySelectorAll('button');
      expect(buttons[0]?.textContent?.trim()).toBe('Rechazar');
      expect(buttons[1]?.textContent?.trim()).toBe('Aceptar');
    });
  });

  describe('User Interaction', () => {
    it('should emit confirmed when confirm button is clicked', () => {
      component.isOpen = true;
      fixture.detectChanges();

      const spy = vi.spyOn(component.confirmed, 'emit');
      const confirmButton = fixture.nativeElement.querySelector('.btn-primary');

      confirmButton?.click();

      expect(spy).toHaveBeenCalled();
    });

    it('should emit cancelled when cancel button is clicked', () => {
      component.isOpen = true;
      component.type = 'confirm';
      fixture.detectChanges();
      
      const spy = vi.spyOn(component.cancelled, 'emit');
      const cancelButton = fixture.nativeElement.querySelector('.btn-secondary');

      cancelButton?.click();

      expect(spy).toHaveBeenCalled();
    });

    it('should emit cancelled when overlay is clicked on confirm modal', () => {
      component.isOpen = true;
      component.type = 'confirm';
      fixture.detectChanges();
      
      const spy = vi.spyOn(component.cancelled, 'emit');
      const overlay = fixture.nativeElement.querySelector('.modal-overlay');

      overlay?.click();

      expect(spy).toHaveBeenCalled();
    });

    it('should not emit cancelled when overlay is clicked on alert modal', () => {
      component.isOpen = true;
      component.type = 'alert';
      fixture.detectChanges();
      
      const spy = vi.spyOn(component.cancelled, 'emit');
      const overlay = fixture.nativeElement.querySelector('.modal-overlay');

      overlay?.click();

      expect(spy).not.toHaveBeenCalled();
    });

    it('should not close when modal content is clicked', () => {
      component.isOpen = true;
      fixture.detectChanges();

      const spy = vi.spyOn(component.cancelled, 'emit');
      const modalContent = fixture.nativeElement.querySelector('.modal-content');

      modalContent?.click();

      expect(spy).not.toHaveBeenCalled();
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty message', () => {
      component.isOpen = true;
      component.message = '';
      fixture.detectChanges();

      const messageElement = fixture.nativeElement.querySelector('.modal-message');
      expect(messageElement?.textContent?.trim()).toBe('');
    });

    it('should handle long message', () => {
      const longMessage = 'Este es un mensaje muy largo que podría causar problemas de renderizado si no se maneja correctamente en el componente modal.';
      component.isOpen = true;
      component.message = longMessage;
      fixture.detectChanges();

      const messageElement = fixture.nativeElement.querySelector('.modal-message');
      expect(messageElement?.textContent?.trim()).toBe(longMessage);
    });

    it('should handle special characters in message', () => {
      const specialMessage = 'Mensaje con caracteres especiales: áéíóú ñ ¿¡ @#$%&';
      component.isOpen = true;
      component.message = specialMessage;
      fixture.detectChanges();

      const messageElement = fixture.nativeElement.querySelector('.modal-message');
      expect(messageElement?.textContent?.trim()).toBe(specialMessage);
    });
  });
});