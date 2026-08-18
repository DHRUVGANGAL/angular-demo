import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';

import { loadStats } from '../../core/store/stats/stats.actions';
import {
  selectStatsData,
  selectStatsIsLoading,
  selectStatsErrorMessage
} from '../../core/store/stats/stats.selectors';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  private store = inject(Store);

  stats = this.store.selectSignal(selectStatsData);
  isLoading = this.store.selectSignal(selectStatsIsLoading);
  errorMessage = this.store.selectSignal(selectStatsErrorMessage);

  ngOnInit(): void {
    this.fetchStats();
  }

  fetchStats(): void {
    this.store.dispatch(loadStats());
  }
}
