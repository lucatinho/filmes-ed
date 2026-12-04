import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MoviesService } from '../../../../core/services/movies.service';
import { PanelComponent } from '../../../../shared/components/panel/panel.component';

@Component({
  selector: 'app-years-with-multiple-winners',
  imports: [PanelComponent],
  template: `
    <app-panel
      heading="List years with multiple winners"
      [loading]="resource.isLoading()"
      [error]="!!resource.error()"
    >
      <div class="table-responsive">
        <table class="table table-bordered table-striped table-sm mb-0">
          <thead>
            <tr>
              <th scope="col">Year</th>
              <th scope="col">Win Count</th>
            </tr>
          </thead>
          <tbody>
            @for (item of years(); track item.year) {
              <tr>
                <td>{{ item.year }}</td>
                <td>{{ item.winnerCount }}</td>
              </tr>
            } @empty {
              @if (!resource.isLoading()) {
                <tr>
                  <td colspan="2" class="text-center">No results</td>
                </tr>
              }
            }
          </tbody>
        </table>
      </div>
    </app-panel>
  `,
})
export class YearsWithMultipleWinnersComponent {
  private readonly movies = inject(MoviesService);

  protected readonly resource = rxResource({
    stream: () => this.movies.getYearsWithMultipleWinners(),
  });

  protected readonly years = computed(() =>
    this.resource.hasValue() ? this.resource.value() : [],
  );
}
