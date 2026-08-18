import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';
import { take } from 'rxjs';

import { OrderService } from '../../../core/services/order.service';
import { Actions, ofType } from '@ngrx/effects';
import { updateOrder, updateOrderSuccess, updateOrderFailure } from '../../../core/store/order/order.actions';
import { selectOrderById } from '../../../core/store/order/order.selectors';
import { loadCustomers } from '../../../core/store/customer/customer.actions';
import { selectAllCustomers } from '../../../core/store/customer/customer.selectors';
import { loadProducts } from '../../../core/store/product/product.actions';
import { selectAllProducts } from '../../../core/store/product/product.selectors';
import { Product } from '../../../core/models/product.models';
import { OrderCreateRequest, OrderItemRequest, OrderResponse } from '../../../core/models/order.models';

@Component({
  selector: 'app-order-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MatIconModule],
  templateUrl: './order-edit.html',
  styleUrl: './order-edit.css'
})
export class OrderEdit implements OnInit {
  private store = inject(Store);
  private actions$ = inject(Actions);
  private fb = inject(FormBuilder);
  private orderService = inject(OrderService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  orderId: string = '';
  existingOrder = signal<OrderResponse | null>(null);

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
      items: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.orderId = this.route.snapshot.paramMap.get('id') || '';

    if (this.customers().length === 0) {
      this.store.dispatch(loadCustomers());
    }
    if (this.products().length === 0) {
      this.store.dispatch(loadProducts());
    }

    if (this.orderId) {
      const target = this.store.selectSignal(selectOrderById(this.orderId))();
      if (target) {
        this.populateForm(target);
      } else {
        this.serverError.set(`Order "${this.orderId}" not found in state.`);
      }
    }
  }

  get itemsFormArray(): FormArray {
    return this.form.get('items') as FormArray;
  }

  populateForm(order: OrderResponse): void {
    this.existingOrder.set(order);
    this.form.patchValue({
      customer: order.customer_id,
      status: order.status
    });

    this.itemsFormArray.clear();
    if (order.items && order.items.length > 0) {
      for (const item of order.items) {
        this.itemsFormArray.push(
          this.fb.group({
            product: [item.product_id, [Validators.required]],
            quantity: [item.quantity, [Validators.required, Validators.min(1)]]
          })
        );
      }
    } else {
      this.addItem();
    }
  }

  createItemGroup(productId: number | null = null, quantity: number = 1): FormGroup {
    return this.fb.group({
      product: [productId, [Validators.required]],
      quantity: [quantity, [Validators.required, Validators.min(1)]]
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

    this.actions$.pipe(
      ofType(updateOrderSuccess, updateOrderFailure),
      take(1)
    ).subscribe((action: any) => {
      this.isLoading.set(false);
      if (action.type === updateOrderSuccess.type) {
        this.successMessage.set(`Order updated successfully! Total: ${action.order.total_price}`);
        setTimeout(() => this.router.navigate(['/orders']), 1500);
      } else {
        this.serverError.set(action.error);
      }
    });

    this.store.dispatch(updateOrder({ id: this.orderId, payload }));
  }
}
