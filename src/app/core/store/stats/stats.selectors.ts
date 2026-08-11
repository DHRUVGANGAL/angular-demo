import { createFeatureSelector, createSelector } from '@ngrx/store';
import { StatsState } from './stats.reducer';

export const selectStatsFeature = createFeatureSelector<StatsState>('stats');

export const selectStatsData = createSelector(
  selectStatsFeature,
  (state: StatsState) => state?.stats ?? null
);

export const selectStatsIsLoading = createSelector(
  selectStatsFeature,
  (state: StatsState) => state?.isLoading ?? false
);

export const selectStatsErrorMessage = createSelector(
  selectStatsFeature,
  (state: StatsState) => state?.error ?? null
);
