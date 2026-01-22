import { 
  Component, 
  Input, 
  Output, 
  EventEmitter, 
  signal, 
  HostListener, 
  ViewChild, 
  ElementRef,
  Renderer2,
  OnDestroy
} from '@angular/core';

@Component({
  selector: 'app-dropdown',
  standalone: true,
  templateUrl: './dropdown.html',
  styleUrls: ['./dropdown.css']
})
export class DropdownComponent implements OnDestroy {
  @Input() label: string = '⋮';
  @Input() options: { label: string; value: any }[] = [];
  @Output() selectOption = new EventEmitter<any>();

  @ViewChild('dropdownBtn', { static: true }) dropdownBtn!: ElementRef;

  isOpen = signal(false);
  private portalElement: HTMLElement | null = null;

  constructor(private renderer: Renderer2) {}

  ngOnDestroy() {
    this.removePortal();
  }

  toggle() {
    if (this.isOpen()) {
      this.close();
    } else {
      this.open();
    }
  }

  private open() {
    this.isOpen.set(true);
    this.createPortal();
  }

  private close() {
    this.isOpen.set(false);
    this.removePortal();
  }

  private createPortal() {
    const dropdown = this.renderer.createElement('div');
    this.renderer.addClass(dropdown, 'dropdown-portal');
    
    const btnRect = this.dropdownBtn.nativeElement.getBoundingClientRect();
    this.renderer.setStyle(dropdown, 'position', 'fixed');
    this.renderer.setStyle(dropdown, 'top', `${btnRect.bottom + 2}px`);
    this.renderer.setStyle(dropdown, 'right', `${window.innerWidth - btnRect.right}px`);
    this.renderer.setStyle(dropdown, 'background', 'white');
    this.renderer.setStyle(dropdown, 'border', '1px solid #ddd');
    this.renderer.setStyle(dropdown, 'border-radius', '6px');
    this.renderer.setStyle(dropdown, 'min-width', '140px');
    this.renderer.setStyle(dropdown, 'padding', '6px 0');
    this.renderer.setStyle(dropdown, 'box-shadow', '0 4px 12px rgba(0,0,0,0.15)');
    this.renderer.setStyle(dropdown, 'z-index', '99999');

    this.options.forEach(option => {
      const item = this.renderer.createElement('div');
      this.renderer.addClass(item, 'dropdown-item-portal');
      this.renderer.setStyle(item, 'padding', '8px 12px');
      this.renderer.setStyle(item, 'cursor', 'pointer');
      this.renderer.setStyle(item, 'font-size', '14px');
      this.renderer.setStyle(item, 'transition', 'background-color 0.15s');
      
      const text = this.renderer.createText(option.label);
      this.renderer.appendChild(item, text);
      
      this.renderer.listen(item, 'mouseenter', () => {
        this.renderer.setStyle(item, 'background', '#f0f0f0');
      });
      
      this.renderer.listen(item, 'mouseleave', () => {
        this.renderer.setStyle(item, 'background', 'transparent');
      });
      
      this.renderer.listen(item, 'click', () => {
        this.choose(option.value);
      });
      
      this.renderer.appendChild(dropdown, item);
    });

    this.renderer.appendChild(document.body, dropdown);
    this.portalElement = dropdown;
  }

  private removePortal() {
    if (this.portalElement) {
      this.renderer.removeChild(document.body, this.portalElement);
      this.portalElement = null;
    }
  }

  choose(option: any) {
    this.selectOption.emit(option);
    this.close();
  }

  @HostListener('document:click', ['$event'])
  handleClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    const clickedInside = target.closest('app-dropdown') || 
                          target.closest('.dropdown-portal');

    if (!clickedInside) {
      this.close();
    }
  }

  @HostListener('window:resize')
  @HostListener('window:scroll')
  handlePositionChange() {
    if (this.isOpen()) {
      this.close();
    }
  }
}