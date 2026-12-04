import { Component } from '@angular/core';
import { ProducerIntervalsComponent } from './components/producer-intervals/producer-intervals.component';
import { TopStudiosComponent } from './components/top-studios/top-studios.component';
import { WinnersByYearComponent } from './components/winners-by-year/winners-by-year.component';
import { YearsWithMultipleWinnersComponent } from './components/years-with-multiple-winners/years-with-multiple-winners.component';

@Component({
  selector: 'app-dashboard',
  imports: [
    YearsWithMultipleWinnersComponent,
    TopStudiosComponent,
    ProducerIntervalsComponent,
    WinnersByYearComponent,
  ],
  template: `
    <h1 class="visually-hidden">Dashboard</h1>
    <div class="dashboard-grid">
      <app-years-with-multiple-winners />
      <app-top-studios />
      <app-producer-intervals />
      <app-winners-by-year />
    </div>
  `,
  styles: `
    .dashboard-grid {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(
        auto-fit,
        minmax(min(100%, max(28rem, calc(50% - 0.5rem))), 1fr)
      );
    }
  `,
})
export class DashboardComponent {}
