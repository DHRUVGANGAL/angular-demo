import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CustomerState } from './customer.reducer';

export const selectCustomerState = createFeatureSelector<CustomerState>('customer');

export const selectAllCustomers = createSelector(
  selectCustomerState,
  (state: CustomerState) => state?.customers ?? []
);

export const selectCustomersTotal = createSelector(
  selectCustomerState,
  (state: CustomerState) => state?.total ?? 0
);

export const selectCustomersIsLoading = createSelector(
  selectCustomerState,
  (state: CustomerState) => state?.isLoading ?? false
);

export const selectCustomersError = createSelector(
  selectCustomerState,
  (state: CustomerState) => state?.error ?? null
);
