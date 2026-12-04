import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MoviesService } from '../../../../core/services/movies.service';
import { PanelComponent } from '../../../../shared/components/panel/panel.component';
import { ProducerIntervalTableComponent } from './producer-interval-table.component';

@Component({
  selector: 'app-producer-intervals',
  imports: [PanelComponent, ProducerIntervalTableComponent],
  template: `
    <app-panel
      heading="Producers with longest and shortest interval between wins"
      [loading]="resource.isLoading()"
      [error]="!!resource.error()"
    >
      @if (resource.hasValue()) {
        <app-producer-interval-table caption="Maximum" [intervals]="resource.value().max" />
        <app-producer-interval-table caption="Minimum" [intervals]="resource.value().min" />
      }
    </app-panel>
  `,
})
export class ProducerIntervalsComponent {
  private readonly movies = inject(MoviesService);

  protected readonly resource = rxResource({
    stream: () => this.movies.getMaxMinWinIntervalForProducers(),
  });
}
