import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';

import { OrderService } from '../../services/order.service';
import { ApiError } from '../../models/api-error.model';
import * as OrderActions from './order.actions';

@Injectable()
export class OrderEffects {
  private actions$ = inject(Actions);
  private orderService = inject(OrderService);

  loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.loadOrders),
      mergeMap(() =>
        this.orderService.getOrders().pipe(
          map((res) =>
            OrderActions.loadOrdersSuccess({
              orders: res.orders,
              total: res.total
            })
          ),
          catchError((err: ApiError) =>
            of(
              OrderActions.loadOrdersFailure({
                error: err.message || 'Failed to load orders list.'
              })
            )
          )
        )
      )
    )
  );

  updateOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.updateOrder),
      mergeMap(({ id, payload }) =>
        this.orderService.updateOrder(id, payload).pipe(
          map((order) => OrderActions.updateOrderSuccess({ order })),
          catchError((err: ApiError) =>
            of(
              OrderActions.updateOrderFailure({
                error: err.message || `Failed to update order ${id}.`
              })
            )
          )
        )
      )
    )
  );

  deleteOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrderActions.deleteOrder),
      mergeMap(({ id }) =>
        this.orderService.deleteOrder(id).pipe(
          map(() => OrderActions.deleteOrderSuccess({ id })),
          catchError((err: ApiError) =>
            of(
              OrderActions.deleteOrderFailure({
                error: err.message || `Failed to delete order ${id}.`
              })
            )
          )
        )
      )
    )
  );
}
