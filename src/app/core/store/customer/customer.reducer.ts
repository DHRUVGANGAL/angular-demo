import { createReducer, on } from '@ngrx/store';
import { Customer } from '../../models/customer.models';
import * as CustomerActions from './customer.actions';

export interface CustomerState {
  customers: Customer[];
  total: number;
  isLoading: boolean;
  error: string | null;
}

export const initialCustomerState: CustomerState = {
  customers: [],
  total: 0,
  isLoading: false,
  error: null
};

export const customerReducer = createReducer(
  initialCustomerState,
  on(CustomerActions.loadCustomers, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  on(CustomerActions.loadCustomersSuccess, (state, { customers, total }) => ({
    ...state,
    customers,
    total,
    isLoading: false,
    error: null
  })),
  on(CustomerActions.loadCustomersFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error
  })),
  on(CustomerActions.deleteCustomerSuccess, (state, { id }) => ({
    ...state,
    customers: state.customers.filter((c) => c.id !== id),
    total: Math.max(0, state.total - 1),
    error: null
  })),
  on(CustomerActions.deleteCustomerFailure, (state, { error }) => ({
    ...state,
    error
  }))
);
