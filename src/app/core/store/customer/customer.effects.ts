import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';

import { CustomerService } from '../../services/customer.service';
import { ApiError } from '../../models/api-error.model';
import * as CustomerActions from './customer.actions';

@Injectable()
export class CustomerEffects {
  private actions$ = inject(Actions);
  private customerService = inject(CustomerService);

  loadCustomers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomerActions.loadCustomers),
      mergeMap(() =>
        this.customerService.getCustomers().pipe(
          map((res) =>
            CustomerActions.loadCustomersSuccess({
              customers: res.customers,
              total: res.total
            })
          ),
          catchError((err: ApiError) =>
            of(
              CustomerActions.loadCustomersFailure({
                error: err.message || 'Failed to load customers list.'
              })
            )
          )
        )
      )
    )
  );

  deleteCustomer$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CustomerActions.deleteCustomer),
      mergeMap(({ id }) =>
        this.customerService.deleteCustomer(id).pipe(
          map(() => CustomerActions.deleteCustomerSuccess({ id })),
          catchError((err: ApiError) =>
            of(
              CustomerActions.deleteCustomerFailure({
                error: err.message || `Failed to delete customer #${id}.`
              })
            )
          )
        )
      )
    )
  );
}
