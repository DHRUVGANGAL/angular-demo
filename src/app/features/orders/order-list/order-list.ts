import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';

import { loadOrders, deleteOrder } from '../../../core/store/order/order.actions';
import {
  selectAllOrders,
  selectOrdersTotal,
  selectOrdersIsLoading,
  selectOrdersError
} from '../../../core/store/order/order.selectors';
import { selectAllCustomers } from '../../../core/store/customer/customer.selectors';
import { OrderResponse } from '../../../core/models/order.models';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, MatIconModule],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css'
})
export class OrderList {
  private store = inject(Store);
  private router = inject(Router);

  orders = this.store.selectSignal(selectAllOrders);
  total = this.store.selectSignal(selectOrdersTotal);
  isLoading = this.store.selectSignal(selectOrdersIsLoading);
  errorMessage = this.store.selectSignal(selectOrdersError);

  customers = this.store.selectSignal(selectAllCustomers);

  searchQuery = signal<string>('');
  statusFilter = signal<string>('ALL');

  filteredOrders = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const status = this.statusFilter();
    let list = this.orders();

    if (status !== 'ALL') {
      list = list.filter((o) => o.status === status);
    }

    if (!query) {
      return list;
    }

    return list.filter((o: OrderResponse) => {
      const customer = this.getCustomerName(o.customer_id).toLowerCase();
      return (
        o.order_id.toLowerCase().includes(query) ||
        customer.includes(query) ||
        (o.customer_id && String(o.customer_id).includes(query))
      );
    });
  });

  getCustomerName(customerId: number | null): string {
    if (!customerId) return 'Guest Customer';
    const found = this.customers().find((c) => c.id === customerId);
    return found ? found.name : `Customer #${customerId}`;
  }

  refresh(): void {
    this.store.dispatch(loadOrders());
  }

  onSearchChange(val: string): void {
    this.searchQuery.set(val);
  }

  onStatusFilterChange(val: string): void {
    this.statusFilter.set(val);
  }

  onEditOrder(orderId: string): void {
    this.router.navigate(['/orders/edit', orderId]);
  }

  onDeleteOrder(orderId: string): void {
    if (confirm(`Are you sure you want to delete order "${orderId}"?`)) {
      this.store.dispatch(deleteOrder({ id: orderId }));
    }
  }
}
