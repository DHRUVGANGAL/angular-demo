import { createReducer, on } from '@ngrx/store';
import { StatsResponse } from '../../models/stats.models';
import * as StatsActions from './stats.actions';

export interface StatsState {
  stats: StatsResponse | null;
  isLoading: boolean;
  error: string | null;
}

export const initialStatsState: StatsState = {
  stats: null,
  isLoading: false,
  error: null
};

export const statsReducer = createReducer(
  initialStatsState,
  on(StatsActions.loadStats, (state) => ({
    ...state,
    isLoading: true,
    error: null
  })),
  on(StatsActions.loadStatsSuccess, (state, { stats }) => ({
    ...state,
    stats,
    isLoading: false,
    error: null
  })),
  on(StatsActions.loadStatsFailure, (state, { error }) => ({
    ...state,
    isLoading: false,
    error
  }))
);
