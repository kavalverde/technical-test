import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {
  Product,
  CreateProductDto,
  UpdateProductDto,
  ProductsResponse,
  ProductResponse
} from '@core/models';
import { environment } from 'src/environments/environment.development';

@Injectable({
  providedIn: 'root' 
})
export class ProductService {
  private readonly apiUrl = environment.apiUrl + '/products';
  private readonly http = inject(HttpClient);

  getProducts(): Observable<Product[]> {
    return this.http.get<ProductsResponse>(this.apiUrl).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  createProduct(product: CreateProductDto): Observable<Product> {
    return this.http.post<ProductResponse>(this.apiUrl, product).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  updateProduct(id: string, product: UpdateProductDto): Observable<Product> {
    return this.http.put<ProductResponse>(`${this.apiUrl}/${id}`, product).pipe(
      map(response => response.data),
      catchError(this.handleError)
    );
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  verifyIdExists(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verification/${id}`).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Ocurrió un error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Código: ${error.status}\nMensaje: ${error.message}`;
    }
    
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}