import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../tokens/api-url.token';
import { OrderCreateRequest, OrderListResponse, OrderResponse } from '../models/order.models';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  constructor(
    private http: HttpClient,
    @Inject(API_BASE_URL) private baseUrl: string
  ) { }

  getOrders(): Observable<OrderListResponse> {
    return this.http.get<OrderListResponse>(`${this.baseUrl}/orders`);
  }

  createOrder(payload: OrderCreateRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(`${this.baseUrl}/orders`, payload);
  }

  updateOrder(orderId: string, payload: OrderCreateRequest): Observable<OrderResponse> {
    return this.http.patch<OrderResponse>(`${this.baseUrl}/orders/${orderId}`, payload);
  }

  deleteOrder(orderId: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/orders/${orderId}`);
  }
}
