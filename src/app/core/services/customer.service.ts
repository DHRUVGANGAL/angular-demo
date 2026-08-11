import { Injectable, Inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_BASE_URL } from '../tokens/api-url.token';
import { CustomerCreateRequest, CustomerListResponse } from '../models/customer.models';

@Injectable({
  providedIn: 'root'
})
export class CustomerService {

  constructor(
    private http: HttpClient,
    @Inject(API_BASE_URL) private baseUrl: string
  ) {}

  getCustomers(): Observable<CustomerListResponse> {
    return this.http.get<CustomerListResponse>(`${this.baseUrl}/customers`);
  }

  createCustomer(data: CustomerCreateRequest): Observable<CustomerListResponse> {
    return this.http.post<CustomerListResponse>(
      `${this.baseUrl}/customers`,
      data
    );
  }

  deleteCustomer(customerId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/customers/${customerId}`);
  }
}
