import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';

import { loadCustomers, deleteCustomer } from '../../../core/store/customer/customer.actions';
import {
  selectAllCustomers,
  selectCustomersTotal,
  selectCustomersIsLoading,
  selectCustomersError
} from '../../../core/store/customer/customer.selectors';
import { Customer } from '../../../core/models/customer.models';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, MatIconModule],
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css'
})
export class CustomerList {
  private store = inject(Store);

  customers = this.store.selectSignal(selectAllCustomers);
  total = this.store.selectSignal(selectCustomersTotal);
  isLoading = this.store.selectSignal(selectCustomersIsLoading);
  errorMessage = this.store.selectSignal(selectCustomersError);

  searchQuery = signal<string>('');

  filteredCustomers = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const list = this.customers();
    if (!query) {
      return list;
    }
    return list.filter(
      (c: Customer) =>
        c.name.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query) ||
        (c.phone_number && c.phone_number.toLowerCase().includes(query))
    );
  });

  refresh(): void {
    this.store.dispatch(loadCustomers());
  }

  onSearchChange(val: string): void {
    this.searchQuery.set(val);
  }

  onDeleteCustomer(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete customer "${name}"?`)) {
      this.store.dispatch(deleteCustomer({ id }));
    }
  }
}
