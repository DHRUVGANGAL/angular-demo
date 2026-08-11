import { createReducer, on } from '@ngrx/store';
import { Product } from '../../models/product.models';
import * as ProductActions from './product.actions';

export interface ProductState {
  products: Product[];
  total: number;
  isLoading: boolean;
  error: string | null;
}

export const initialProductState: ProductState = {
  products: [],
  total: 0,
  isLoading: false,
  error: null
};

export const productReducer = createReducer(
  initialProductState,
  on(ProductActions.loadProducts, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  on(ProductActions.loadProductsSuccess, (state, { products, total }) => ({
    ...state,
    products,
    total,
    isLoading: false,
    error: null
  })),
  on(ProductActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error
  })),
  on(ProductActions.deleteProductSuccess, (state, { id }) => ({
    ...state,
    products: state.products.filter((p) => p.id !== id),
    total: Math.max(0, state.total - 1),
    error: null
  })),
  on(ProductActions.deleteProductFailure, (state, { error }) => ({
    ...state,
    error
  }))
);
