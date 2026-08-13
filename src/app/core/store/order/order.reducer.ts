import { createReducer, on } from '@ngrx/store';
import { OrderResponse } from '../../models/order.models';
import * as OrderActions from './order.actions';

export interface OrderState {
  orders: OrderResponse[];
  total: number;
  isLoading: boolean;
  error: string | null;
}

export const initialOrderState: OrderState = {
  orders: [],
  total: 0,
  isLoading: false,
  error: null
};

export const orderReducer = createReducer(
  initialOrderState,
  on(OrderActions.loadOrders, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  on(OrderActions.loadOrdersSuccess, (state, { orders, total }) => ({
    ...state,
    orders,
    total,
    isLoading: false,
    error: null
  })),
  on(OrderActions.loadOrdersFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error
  })),
  on(OrderActions.updateOrderSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map((o) => (o.order_id === order.order_id ? order : o)),
    error: null
  })),
  on(OrderActions.updateOrderFailure, (state, { error }) => ({
    ...state,
    error
  })),
  on(OrderActions.deleteOrderSuccess, (state, { id }) => ({
    ...state,
    orders: state.orders.filter((o) => o.order_id !== id),
    total: Math.max(0, state.total - 1),
    error: null
  })),
  on(OrderActions.deleteOrderFailure, (state, { error }) => ({
    ...state,
    error
  }))
);
