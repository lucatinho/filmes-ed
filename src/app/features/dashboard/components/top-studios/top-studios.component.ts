import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MoviesService } from '../../../../core/services/movies.service';
import { PanelComponent } from '../../../../shared/components/panel/panel.component';

const TOP_STUDIOS_LIMIT = 3;

@Component({
  selector: 'app-top-studios',
  imports: [PanelComponent],
  template: `
    <app-panel
      heading="Top 3 studios with winners"
      [loading]="resource.isLoading()"
      [error]="!!resource.error()"
    >
      <div class="table-responsive">
        <table class="table table-bordered table-striped table-sm mb-0">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Win Count</th>
            </tr>
          </thead>
          <tbody>
            @for (studio of topStudios(); track studio.name) {
              <tr>
                <td>{{ studio.name }}</td>
                <td>{{ studio.winCount }}</td>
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
export class TopStudiosComponent {
  private readonly movies = inject(MoviesService);

  protected readonly resource = rxResource({
    stream: () => this.movies.getStudiosWithWinCount(),
  });

  protected readonly topStudios = computed(() => {
    const studios = this.resource.hasValue() ? this.resource.value() : [];
    return [...studios].sort((a, b) => b.winCount - a.winCount).slice(0, TOP_STUDIOS_LIMIT);
  });
}
