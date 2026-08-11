import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { StatsService } from '../../core/services/stats.service';
import { StatsResponse } from '../../core/models/stats.models';
import { ApiError } from '../../core/models/api-error.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  stats = signal<StatsResponse | null>(null);
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  constructor(private statsService: StatsService) {}

  ngOnInit(): void {
    this.fetchStats();
  }

  fetchStats(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.statsService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats.set(data);
        this.isLoading.set(false);
      },
      error: (err: ApiError) => {
        this.errorMessage.set(err.message || 'Failed to load dashboard statistics.');
        this.isLoading.set(false);
      }
    });
  }
}
