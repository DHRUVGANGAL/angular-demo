import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrderState } from './order.reducer';

export const selectOrderState = createFeatureSelector<OrderState>('order');

export const selectAllOrders = createSelector(
  selectOrderState,
  (state: OrderState) => state?.orders ?? []
);

export const selectOrdersTotal = createSelector(
  selectOrderState,
  (state: OrderState) => state?.total ?? 0
);

export const selectOrdersIsLoading = createSelector(
  selectOrderState,
  (state: OrderState) => state?.isLoading ?? false
);

export const selectOrdersError = createSelector(
  selectOrderState,
  (state: OrderState) => state?.error ?? null
);

export const selectOrderById = (orderId: string) =>
  createSelector(
    selectAllOrders,
    (orders) => orders.find((o) => o.order_id === orderId) ?? null
  );
