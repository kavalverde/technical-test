import { Component, OnInit, OnDestroy, signal, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Subject, takeUntil, map } from 'rxjs';
import { Location } from '@angular/common';
import { ProductService } from '@app/core/services/product/product.service';
import { ModalComponent } from '@shared/components';
import { ToastService } from '@shared/services';

import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';

dayjs.extend(customParseFormat);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, ModalComponent],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm implements OnInit, OnDestroy {
  private toastService = inject(ToastService);
  productForm!: FormGroup;
  isEditMode = signal<boolean>(false);
  isLoading = signal<boolean>(false);
  productId: string | null = null;

  showResetModal = signal<boolean>(false);
  showSuccessModal = signal<boolean>(false);
  showErrorModal = signal<boolean>(false);
  modalMessage = signal<string>('');

  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    this.isEditMode.set(!!this.productId);

    this.initForm();

    if (this.isEditMode()) {
      this.loadProduct();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  initForm(): void {
    const today = dayjs().format('YYYY-MM-DD');
    const defaultRevisionDate = this.calculateRevisionDate(today);

    this.productForm = this.fb.group({
      id: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(10)],
        [this.idExistsValidator.bind(this)],
      ],
      name: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(100)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(200)]],
      logo: ['', [Validators.required]],
      date_release: [today, [Validators.required, this.dateReleaseValidator.bind(this)]],
      date_revision: [{ value: defaultRevisionDate, disabled: true }, [Validators.required]],
    });

    this.productForm
      .get('date_release')
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((date) => {
        if (date) {
          const revisionDate = this.calculateRevisionDate(date);
          this.productForm.get('date_revision')?.setValue(revisionDate);
        }
      });
  }

  goBack(): void {
    this.location.back();
  }

  loadProduct(): void {
    if (!this.productId) return;

    this.isLoading.set(true);

    this.productService
      .getProducts()
      .pipe(
        takeUntil(this.destroy$),
        map((products) => products.find((p) => p.id === this.productId))
      )
      .subscribe({
        next: (product) => {
          if (product) {
            this.productForm.patchValue(product);
            this.productForm.get('id')?.disable();
            this.productForm.get('date_revision')?.enable();
          } else {
            this.toastService.error('Producto no encontrado');
            this.router.navigate(['/products']);
          }
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error al cargar producto:', error);
          this.isLoading.set(false);
          this.toastService.error('Error al cargar el producto');
          this.router.navigate(['/products']);
        },
      });
  }

  idExistsValidator(control: AbstractControl): Promise<ValidationErrors | null> {
    if (this.isEditMode()) {
      return Promise.resolve(null);
    }

    if (!control.value) {
      return Promise.resolve(null);
    }

    return new Promise((resolve) => {
      setTimeout(() => {
        this.productService
          .verifyIdExists(control.value)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (exists) => {
              resolve(exists ? { idExists: true } : null);
            },
            error: () => {
              resolve(null);
            },
          });
      }, 500);
    });
  }

  dateReleaseValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;

    const inputDate = dayjs(control.value, 'YYYY-MM-DD', true);
    const today = dayjs().startOf('day');

    if (!inputDate.isValid()) {
      return { invalidDate: true };
    }

    if (inputDate.isBefore(today)) {
      return { invalidReleaseDate: true };
    }

    return null;
  }

  calculateRevisionDate(releaseDate: string): string {
    const date = dayjs(releaseDate, 'YYYY-MM-DD', true);

    if (!date.isValid()) {
      console.error('Fecha de liberación inválida:', releaseDate);
      return '';
    }

    return date.add(1, 'year').format('YYYY-MM-DD');
  }

  formatDate(date: Date): string {
    return dayjs(date).format('YYYY-MM-DD');
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      this.toastService.warning('Por favor completa todos los campos correctamente');
      return;
    }

    this.isLoading.set(true);

    this.productForm.get('date_revision')?.enable();

    const formValue = this.productForm.getRawValue();

    if (this.isEditMode() && this.productId) {
      const { id: _id, ...updateData } = formValue;

      this.productService
        .updateProduct(this.productId, updateData)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.toastService.success('Producto actualizado exitosamente');
            setTimeout(() => {
              this.router.navigate(['/products']);
            }, 1000);
          },
          error: (error) => {
            console.error('Error al actualizar:', error);
            // 👇 Usar modal en lugar de alert
            this.toastService.error('Error al actualizar el producto');
            this.isLoading.set(false);
          },
        });
    } else {
      this.productService
        .createProduct(formValue)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.toastService.success('Producto creado exitosamente');
            setTimeout(() => {
              this.router.navigate(['/products']);
            }, 1000);
          },
          error: (error) => {
            console.error('Error al crear:', error);
            this.toastService.error('Error al crear el producto');
            this.isLoading.set(false);
          },
        });
    }
  }

  onReset(): void {
    this.showResetModal.set(true);
  }

  confirmReset(): void {
    const today = dayjs().format('YYYY-MM-DD');
    const defaultRevisionDate = this.calculateRevisionDate(today);

    this.productForm.reset({
      id: this.productForm.get('id')?.value || '',
      date_release: today,
      date_revision: defaultRevisionDate,
    });

    this.showResetModal.set(false);
    this.toastService.info('Formulario reiniciado');
  }

  cancelReset(): void {
    this.showResetModal.set(false);
  }

  closeSuccessModal(): void {
    this.showSuccessModal.set(false);
    this.router.navigate(['/products']);
  }

  closeErrorModal(): void {
    this.showErrorModal.set(false);
  }

  get f() {
    return this.productForm.controls;
  }

  hasError(fieldName: string): boolean {
    const field = this.productForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getErrorMessage(fieldName: string): string {
    const field = this.productForm.get(fieldName);
    if (!field || !field.errors) return '';

    const errors = field.errors;

    if (errors['required']) return `Este campo es requerido`;
    if (errors['minlength']) {
      return `Mínimo ${errors['minlength'].requiredLength} caracteres`;
    }
    if (errors['maxlength']) {
      return `Máximo ${errors['maxlength'].requiredLength} caracteres`;
    }
    if (errors['idExists']) return 'Este ID ya existe';
    if (errors['invalidDate']) return 'Fecha inválida';
    if (errors['invalidReleaseDate']) {
      return 'La fecha debe ser igual o mayor a la fecha actual';
    }

    return 'Campo inválido';
  }
}
