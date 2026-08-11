import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';

import { StatsService } from '../../services/stats.service';
import { ApiError } from '../../models/api-error.model';
import * as StatsActions from './stats.actions';

@Injectable()
export class StatsEffects {
  private actions$ = inject(Actions);
  private statsService = inject(StatsService);

  loadStats$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StatsActions.loadStats),
      mergeMap(() =>
        this.statsService.getDashboardStats().pipe(
          map((stats) => StatsActions.loadStatsSuccess({ stats })),
          catchError((err: ApiError) =>
            of(
              StatsActions.loadStatsFailure({
                error: err.message || 'Failed to load dashboard statistics.'
              })
            )
          )
        )
      )
    )
  );
}
