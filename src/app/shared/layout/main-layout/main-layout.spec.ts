import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MainLayout } from './main-layout';
import { RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from '@app/shared/components/toast-container/toast-container';
import { Component } from '@angular/core';
import { ToastService } from '@shared/services';

@Component({
  selector: 'router-outlet',
  template: '<div data-testid="mock-router-outlet">Router Content</div>',
  standalone: true
})
class MockRouterOutlet {}

@Component({
  selector: 'app-toast-container',
  template: '<div data-testid="mock-toast-container">Toast Container</div>',
  standalone: true
})
class MockToastContainerComponent {}

describe('MainLayout', () => {
  let component: MainLayout;
  let fixture: ComponentFixture<MainLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MainLayout, MockRouterOutlet, MockToastContainerComponent],
      providers: [ToastService]
    })
    .overrideComponent(MainLayout, {
      remove: { imports: [RouterOutlet, ToastContainerComponent] },
      add: { imports: [MockRouterOutlet, MockToastContainerComponent] }
    })
    .compileComponents();

    fixture = TestBed.createComponent(MainLayout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Component Initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });
  });

  describe('Layout Structure', () => {
    it('should render layout container', () => {
      const layout = fixture.nativeElement.querySelector('.layout');
      expect(layout).toBeTruthy();
    });

    it('should render header', () => {
      const header = fixture.nativeElement.querySelector('.header');
      expect(header).toBeTruthy();
    });

    it('should render main content area', () => {
      const main = fixture.nativeElement.querySelector('.content');
      expect(main).toBeTruthy();
    });
  });

  describe('Header Content', () => {
    it('should render logo section', () => {
      const logo = fixture.nativeElement.querySelector('.logo');
      expect(logo).toBeTruthy();
    });

    it('should render SVG icon', () => {
      const svg = fixture.nativeElement.querySelector('svg');
      expect(svg).toBeTruthy();
      expect(svg?.getAttribute('width')).toBe('24');
      expect(svg?.getAttribute('height')).toBe('24');
    });

    it('should render bank title', () => {
      const title = fixture.nativeElement.querySelector('h1');
      expect(title?.textContent?.trim()).toBe('BANCO');
    });

    it('should have correct SVG styling', () => {
      const rect = fixture.nativeElement.querySelector('rect');
      expect(rect?.getAttribute('fill')).toBe('#002B7A');
      
      const path = fixture.nativeElement.querySelector('path');
      expect(path?.getAttribute('stroke')).toBe('white');
    });
  });

  describe('Router Integration', () => {
    it('should render router outlet', () => {
      const routerOutlet = fixture.nativeElement.querySelector('[data-testid="mock-router-outlet"]');
      expect(routerOutlet).toBeTruthy();
    });

    it('should place router outlet inside main content', () => {
      const main = fixture.nativeElement.querySelector('.content');
      const routerOutlet = main?.querySelector('[data-testid="mock-router-outlet"]');
      expect(routerOutlet).toBeTruthy();
    });
  });

  describe('Toast Container Integration', () => {
    it('should render toast container', () => {
      const toastContainer = fixture.nativeElement.querySelector('[data-testid="mock-toast-container"]');
      expect(toastContainer).toBeTruthy();
    });

    it('should place toast container at layout level', () => {
      const layout = fixture.nativeElement.querySelector('.layout');
      const toastContainer = layout?.querySelector('[data-testid="mock-toast-container"]');
      expect(toastContainer).toBeTruthy();
    });
  });

  describe('Layout Hierarchy', () => {
    it('should have correct structure', () => {
      const layout = fixture.nativeElement.querySelector('.layout');
      expect(layout).toBeTruthy();
      
      const header = layout?.querySelector('.header');
      expect(header).toBeTruthy();
      
      const main = layout?.querySelector('.content');
      expect(main).toBeTruthy();
      
      const toastContainer = layout?.querySelector('[data-testid="mock-toast-container"]');
      expect(toastContainer).toBeTruthy();
    });
  });

  describe('Responsive Design Elements', () => {
    it('should have layout class for CSS styling', () => {
      const layout = fixture.nativeElement.querySelector('.layout');
      expect(layout?.classList.contains('layout')).toBe(true);
    });

    it('should have header class for CSS styling', () => {
      const header = fixture.nativeElement.querySelector('.header');
      expect(header?.classList.contains('header')).toBe(true);
    });

    it('should have content class for CSS styling', () => {
      const main = fixture.nativeElement.querySelector('.content');
      expect(main?.classList.contains('content')).toBe(true);
    });

    it('should have logo class for CSS styling', () => {
      const logo = fixture.nativeElement.querySelector('.logo');
      expect(logo?.classList.contains('logo')).toBe(true);
    });
  });

  describe('Accessibility', () => {
    it('should have proper heading hierarchy', () => {
      const h1 = fixture.nativeElement.querySelector('h1');
      expect(h1).toBeTruthy();
      expect(h1?.textContent?.trim()).toBe('BANCO');
    });

    it('should have SVG with proper viewBox', () => {
      const svg = fixture.nativeElement.querySelector('svg');
      expect(svg?.getAttribute('viewBox')).toBe('0 0 24 24');
    });

    it('should use semantic HTML elements', () => {
      expect(fixture.nativeElement.querySelector('header')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('main')).toBeTruthy();
    });
  });

  describe('Integration Tests', () => {
    it('should render complete layout structure', () => {
      expect(fixture.nativeElement.querySelector('.layout')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.header .logo h1')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.content [data-testid="mock-router-outlet"]')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('[data-testid="mock-toast-container"]')).toBeTruthy();
      
      const title = fixture.nativeElement.querySelector('h1');
      expect(title?.textContent?.trim()).toBe('BANCO');
    });

    it('should maintain layout structure after component updates', () => {
      fixture.detectChanges();
      
      expect(fixture.nativeElement.querySelector('.layout .header')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.layout .content')).toBeTruthy();
      expect(fixture.nativeElement.querySelector('.layout [data-testid="mock-toast-container"]')).toBeTruthy();
    });
  });
});