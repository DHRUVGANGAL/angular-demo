import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, take } from 'rxjs';
import { loadCustomers } from '../store/customer/customer.actions';
import { selectCustomersIsLoading } from '../store/customer/customer.selectors';

export const customerResolver: ResolveFn<boolean> = () => {
  const store = inject(Store);

  store.dispatch(loadCustomers());

  return store.select(selectCustomersIsLoading).pipe(
    filter((isLoading) => !isLoading),
    take(1),
    map(() => true)
  );
};
