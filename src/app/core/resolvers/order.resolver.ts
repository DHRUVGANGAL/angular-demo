import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, take } from 'rxjs';
import { loadOrders } from '../store/order/order.actions';
import { selectOrdersIsLoading } from '../store/order/order.selectors';

export const orderResolver: ResolveFn<boolean> = () => {
  const store = inject(Store);

  store.dispatch(loadOrders());

  return store.select(selectOrdersIsLoading).pipe(
    filter((isLoading) => !isLoading),
    take(1),
    map(() => true)
  );
};
