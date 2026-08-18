import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';

import { OrderService } from '../../../core/services/order.service';
import { loadCustomers } from '../../../core/store/customer/customer.actions';
import { selectAllCustomers } from '../../../core/store/customer/customer.selectors';
import { loadProducts } from '../../../core/store/product/product.actions';
import { selectAllProducts } from '../../../core/store/product/product.selectors';
import { Customer } from '../../../core/models/customer.models';
import { Product } from '../../../core/models/product.models';
import { OrderCreateRequest, OrderItemRequest } from '../../../core/models/order.models';
import { ApiError } from '../../../core/models/api-error.model';

@Component({
  selector: 'app-order-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './order-create.html',
  styleUrl: './order-create.css'
})
export class OrderCreate implements OnInit {
  private store = inject(Store);
  private fb = inject(FormBuilder);
  private orderService = inject(OrderService);
  private router = inject(Router);

  customers = this.store.selectSignal(selectAllCustomers);
  products = this.store.selectSignal(selectAllProducts);

  form: FormGroup;
  isLoading = signal(false);
  serverError = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor() {
    this.form = this.fb.group({
      customer: [null],
      status: ['PENDING', [Validators.required]],
      items: this.fb.array([this.createItemGroup()])
    });
  }

  ngOnInit(): void {
    if (this.customers().length === 0) {
      this.store.dispatch(loadCustomers());
    }
    if (this.products().length === 0) {
      this.store.dispatch(loadProducts());
    }
  }

  get itemsFormArray(): FormArray {
    return this.form.get('items') as FormArray;
  }

  createItemGroup(): FormGroup {
    return this.fb.group({
      product: [null, [Validators.required]],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  addItem(): void {
    this.itemsFormArray.push(this.createItemGroup());
  }

  removeItem(index: number): void {
    if (this.itemsFormArray.length > 1) {
      this.itemsFormArray.removeAt(index);
    }
  }

  getProductById(productId: number | null): Product | undefined {
    if (!productId) return undefined;
    return this.products().find((p) => p.id === Number(productId));
  }

  getItemSubtotal(index: number): number {
    const group = this.itemsFormArray.at(index);
    if (!group) return 0;
    const productId = group.get('product')?.value;
    const quantity = Number(group.get('quantity')?.value) || 0;
    const product = this.getProductById(productId);
    return product ? product.price * quantity : 0;
  }

  getOrderTotal(): number {
    let total = 0;
    for (let i = 0; i < this.itemsFormArray.length; i++) {
      total += this.getItemSubtotal(i);
    }
    return total;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.serverError.set(null);
    this.successMessage.set(null);

    const formValue = this.form.value;
    const customerId = formValue.customer ? Number(formValue.customer) : null;
    const items: OrderItemRequest[] = formValue.items.map((item: any) => ({
      product: Number(item.product),
      quantity: Number(item.quantity)
    }));

    const payload: OrderCreateRequest = {
      customer: customerId,
      status: formValue.status,
      item: items
    };

    this.orderService.createOrder(payload).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        this.successMessage.set(`Order "${res.order_id}" created successfully! Total: $${res.total_price}`);
        setTimeout(() => this.router.navigate(['/dashboard']), 1800);
      },
      error: (err: ApiError) => {
        this.isLoading.set(false);
        this.serverError.set(err.message || 'Failed to create order.');
      }
    });
  }
}
