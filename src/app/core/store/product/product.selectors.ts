import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductState } from './product.reducer';

export const selectProductState = createFeatureSelector<ProductState>('product');

export const selectAllProducts = createSelector(
  selectProductState,
  (state: ProductState) => state?.products ?? []
);

export const selectProductsTotal = createSelector(
  selectProductState,
  (state: ProductState) => state?.total ?? 0
);

export const selectProductsIsLoading = createSelector(
  selectProductState,
  (state: ProductState) => state?.isLoading ?? false
);

export const selectProductsError = createSelector(
  selectProductState,
  (state: ProductState) => state?.error ?? null
);
