import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';

import { loadProducts, deleteProduct } from '../../../core/store/product/product.actions';
import {
  selectAllProducts,
  selectProductsTotal,
  selectProductsIsLoading,
  selectProductsError
} from '../../../core/store/product/product.selectors';
import { Product } from '../../../core/models/product.models';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, MatIconModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  private store = inject(Store);

  products = this.store.selectSignal(selectAllProducts);
  total = this.store.selectSignal(selectProductsTotal);
  isLoading = this.store.selectSignal(selectProductsIsLoading);
  errorMessage = this.store.selectSignal(selectProductsError);

  searchQuery = signal<string>('');

  filteredProducts = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    const list = this.products();
    if (!query) {
      return list;
    }
    return list.filter(
      (p: Product) =>
        p.name.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query))
    );
  });

  refresh(): void {
    this.store.dispatch(loadProducts());
  }

  onSearchChange(val: string): void {
    this.searchQuery.set(val);
  }

  onDeleteProduct(id: number, name: string): void {
    if (confirm(`Are you sure you want to delete product "${name}"?`)) {
      this.store.dispatch(deleteProduct({ id }));
    }
  }

  handleImageError(event: Event): void {
    const imgElement = event.target as HTMLImageElement;
    if (imgElement) {
      imgElement.style.display = 'none';
    }
  }
}
