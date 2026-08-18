import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../tokens/api-url.token';
import { ProductCreateRequest, ProductListResponse } from '../models/product.models';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(
    private http: HttpClient,
    @Inject(API_BASE_URL) private baseUrl: string
  ) {}

  getProducts(): Observable<ProductListResponse> {
    return this.http.get<ProductListResponse>(`${this.baseUrl}/products`);
  }

  createProduct(data: FormData | ProductCreateRequest): Observable<ProductListResponse> {
    return this.http.post<ProductListResponse>(
      `${this.baseUrl}/products`,
      data
    );
  }

  deleteProduct(productId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/products/${productId}`);
  }
}
