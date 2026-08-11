export interface ProductCreateRequest {
  name: string;
  description?: string;
  price: number;
  stock?: number;
  image?: string | null;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  image: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProductListResponse {
  total: number;
  products: Product[];
}
