import { createAction, props } from '@ngrx/store';
import { StatsResponse } from '../../models/stats.models';

export const loadStats = createAction(
  '[Dashboard] Load Stats'
);

export const loadStatsSuccess = createAction(
  '[Dashboard API] Load Stats Success',
  props<{ stats: StatsResponse }>()
);

export const loadStatsFailure = createAction(
  '[Dashboard API] Load Stats Failure',
  props<{ error: string }>()
);
