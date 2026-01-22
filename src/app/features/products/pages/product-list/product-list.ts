import { Component, OnInit, OnDestroy, signal, computed, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';

import { ProductService } from '@core/services';
import { Product } from '@core/models';
import {
  SkeletonComponent,
  ModalComponent,
  PaginationComponent,
  DataTableComponent,
} from '@shared/components';
import { ToastService } from '@app/shared/services';
import dayjs from 'dayjs';
import { TableAction, TableColumn } from '@app/shared/models';

@Component({
  selector: 'app-product-list',
  imports: [
    RouterModule,
    FormsModule,
    SkeletonComponent,
    ModalComponent,
    DataTableComponent,
    PaginationComponent,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit, OnDestroy {
  private toastService = inject(ToastService);
  products = signal<Product[]>([]);
  isLoading = signal<boolean>(true);
  searchTerm = signal<string>('');
  pageSize = signal<number>(5);

  showDeleteModal = signal<boolean>(false);
  productToDelete = signal<Product | null>(null);

  private destroy$ = new Subject<void>();

  columns: TableColumn<Product>[] = [
    {
      key: 'name',
      label: 'Nombre del producto',
      type: 'content',
      tooltip: 'Nombre del producto financiero',
    },
    {
      key: 'description',
      label: 'Descripción',
      type: 'description',
      tooltip: 'Descripción del producto',
    },
    {
      key: 'date_release',
      label: 'Fecha de liberación',
      type: 'date',
      tooltip: 'Fecha de liberación del producto',
      align: 'center',
      format: (value: string) => dayjs(value).format('DD/MM/YYYY'),
    },
    {
      key: 'date_revision',
      label: 'Fecha de reestructuración',
      type: 'date',
      tooltip: 'Fecha de reestructuración del producto',
      align: 'center',
      format: (value: string) => dayjs(value).format('DD/MM/YYYY'),
    },
  ];

  actions: TableAction[] = [
    { label: 'Editar', value: 'edit' },
    { label: 'Eliminar', value: 'delete' },
  ];

  constructor(private productService: ProductService, private router: Router) {}

  filteredProducts = computed(() => {
    const search = this.searchTerm().toLowerCase();
    const size = this.pageSize();

    let filtered = this.products();

    if (search) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(search) ||
          product.description.toLowerCase().includes(search) ||
          product.id.toLowerCase().includes(search)
      );
    }

    return filtered.slice(0, size);
  });

  totalResults = computed(() => {
    const search = this.searchTerm().toLowerCase();
    if (!search) {
      return this.products().length;
    }

    return this.products().filter(
      (product) =>
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search) ||
        product.id.toLowerCase().includes(search)
    ).length;
  });

  ngOnInit(): void {
    this.loadProducts();
  }
  
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  async loadProducts(): Promise<void> {
    this.isLoading.set(true);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    this.productService
      .getProducts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (products) => {
          this.products.set(products);
          this.isLoading.set(false);
        },
        error: (error) => {
          console.error('Error al cargar productos:', error);
          this.isLoading.set(false);
        },
      });
  }

  onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  onPageSizeChange(newSize: number): void {
    this.pageSize.set(newSize);
  }

  handleTableAction(event: { action: string; row: Product }): void {
    const { action, row } = event;

    if (action === 'edit') {
      this.router.navigate(['/products/edit', row.id]);
    }

    if (action === 'delete') {
      this.openDeleteModal(row);
    }
  }

  openDeleteModal(product: Product): void {
    this.productToDelete.set(product);
    this.showDeleteModal.set(true);
  }

  cancelDelete(): void {
    this.showDeleteModal.set(false);
    this.productToDelete.set(null);
  }

  confirmDelete(): void {
    const product = this.productToDelete();
    if (!product) return;

    this.productService
      .deleteProduct(product.id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.products.update((products) => products.filter((p) => p.id !== product.id));
          this.showDeleteModal.set(false);
          this.productToDelete.set(null);
          this.toastService.success('Producto eliminado correctamente');
        },
        error: (error) => {
          console.error('Error al eliminar producto:', error);
          this.toastService.error('Error al eliminar el producto');
        },
      });
  }
}