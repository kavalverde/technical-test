export interface Product {
  id: string;
  name: string;
  description: string;
  logo: string;
  date_release: string;
  date_revision: string;
}

export interface CreateProductDto extends Product {}

export interface UpdateProductDto extends Omit<Product, 'id'> {}

export interface ProductsResponse {
  data: Product[];
}

export interface ProductResponse {
  message: string;
  data: Product;
}