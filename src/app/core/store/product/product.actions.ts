import { createAction, props } from '@ngrx/store';
import { Product } from '../../models/product.models';

export const loadProducts = createAction(
  '[Product List] Load Products'
);

export const loadProductsSuccess = createAction(
  '[Product API] Load Products Success',
  props<{ products: Product[]; total: number }>()
);

export const loadProductsFailure = createAction(
  '[Product API] Load Products Failure',
  props<{ error: string }>()
);

export const deleteProduct = createAction(
  '[Product List] Delete Product',
  props<{ id: number }>()
);

export const deleteProductSuccess = createAction(
  '[Product API] Delete Product Success',
  props<{ id: number }>()
);

export const deleteProductFailure = createAction(
  '[Product API] Delete Product Failure',
  props<{ error: string }>()
);
