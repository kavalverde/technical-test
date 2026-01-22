import { Routes } from '@angular/router';
import { MainLayout } from '@shared/layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: '/products',
        pathMatch: 'full'
      },
      {
        path: 'products',
        loadComponent: () => 
          import('./features/products/pages/product-list/product-list')
            .then(m => m.ProductList)
      },
      {
        path: 'products/add',
        loadComponent: () => 
          import('./features/products/pages/product-form/product-form')
            .then(m => m.ProductForm)
      },
      {
        path: 'products/edit/:id',
        loadComponent: () => 
          import('./features/products/pages/product-form/product-form')
            .then(m => m.ProductForm)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/products'
  }
];