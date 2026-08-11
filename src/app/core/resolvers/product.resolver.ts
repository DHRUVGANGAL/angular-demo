import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { filter, map, take } from 'rxjs';
import { loadProducts } from '../store/product/product.actions';
import { selectProductsIsLoading } from '../store/product/product.selectors';

export const productResolver: ResolveFn<boolean> = () => {
  const store = inject(Store);

  store.dispatch(loadProducts());

  return store.select(selectProductsIsLoading).pipe(
    filter((isLoading) => !isLoading),
    take(1),
    map(() => true)
  );
};
