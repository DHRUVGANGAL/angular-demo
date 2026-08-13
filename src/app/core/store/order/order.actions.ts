import { createAction, props } from '@ngrx/store';
import { OrderCreateRequest, OrderResponse } from '../../models/order.models';

export const loadOrders = createAction(
  '[Order List] Load Orders'
);

export const loadOrdersSuccess = createAction(
  '[Order API] Load Orders Success',
  props<{ orders: OrderResponse[]; total: number }>()
);

export const loadOrdersFailure = createAction(
  '[Order API] Load Orders Failure',
  props<{ error: string }>()
);

export const updateOrder = createAction(
  '[Order Edit] Update Order',
  props<{ id: string; payload: OrderCreateRequest }>()
);

export const updateOrderSuccess = createAction(
  '[Order API] Update Order Success',
  props<{ order: OrderResponse }>()
);

export const updateOrderFailure = createAction(
  '[Order API] Update Order Failure',
  props<{ error: string }>()
);

export const deleteOrder = createAction(
  '[Order List] Delete Order',
  props<{ id: string }>()
);

export const deleteOrderSuccess = createAction(
  '[Order API] Delete Order Success',
  props<{ id: string }>()
);

export const deleteOrderFailure = createAction(
  '[Order API] Delete Order Failure',
  props<{ error: string }>()
);
