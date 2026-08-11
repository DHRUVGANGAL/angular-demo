import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';

import { ProductService } from '../../services/product.service';
import { ApiError } from '../../models/api-error.model';
import * as ProductActions from './product.actions';

@Injectable()
export class ProductEffects {
  private actions$ = inject(Actions);
  private productService = inject(ProductService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),
      mergeMap(() =>
        this.productService.getProducts().pipe(
          map((res) =>
            ProductActions.loadProductsSuccess({
              products: res.products,
              total: res.total
            })
          ),
          catchError((err: ApiError) =>
            of(
              ProductActions.loadProductsFailure({
                error: err.message || 'Failed to load products list.'
              })
            )
          )
        )
      )
    )
  );

  deleteProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProduct),
      mergeMap(({ id }) =>
        this.productService.deleteProduct(id).pipe(
          map(() => ProductActions.deleteProductSuccess({ id })),
          catchError((err: ApiError) =>
            of(
              ProductActions.deleteProductFailure({
                error: err.message || `Failed to delete product #${id}.`
              })
            )
          )
        )
      )
    )
  );
}
