import { createAction, props } from '@ngrx/store';
import { Customer } from '../../models/customer.models';

export const loadCustomers = createAction(
  '[Customer List] Load Customers'
);

export const loadCustomersSuccess = createAction(
  '[Customer API] Load Customers Success',
  props<{ customers: Customer[]; total: number }>()
);

export const loadCustomersFailure = createAction(
  '[Customer API] Load Customers Failure',
  props<{ error: string }>()
);

export const deleteCustomer = createAction(
  '[Customer List] Delete Customer',
  props<{ id: number }>()
);

export const deleteCustomerSuccess = createAction(
  '[Customer API] Delete Customer Success',
  props<{ id: number }>()
);

export const deleteCustomerFailure = createAction(
  '[Customer API] Delete Customer Failure',
  props<{ error: string }>()
);
