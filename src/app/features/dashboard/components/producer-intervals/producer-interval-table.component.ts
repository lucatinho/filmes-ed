import { Component, input } from '@angular/core';
import { ProducerInterval } from '../../../../core/models/movie-stats.model';

let nextId = 0;

@Component({
  selector: 'app-producer-interval-table',
  template: `
    <h3 class="h6 mt-3" [id]="captionId">{{ caption() }}</h3>
    <div class="table-responsive">
      <table
        class="table table-bordered table-striped table-sm mb-0"
        [attr.aria-labelledby]="captionId"
      >
        <thead>
          <tr>
            <th scope="col">Producer</th>
            <th scope="col">Interval</th>
            <th scope="col">Previous Year</th>
            <th scope="col">Following Year</th>
          </tr>
        </thead>
        <tbody>
          @for (item of intervals(); track item.producer + item.previousWin) {
            <tr>
              <td>{{ item.producer }}</td>
              <td>{{ item.interval }}</td>
              <td>{{ item.previousWin }}</td>
              <td>{{ item.followingWin }}</td>
            </tr>
          } @empty {
            <tr>
              <td colspan="4" class="text-center">No results</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
})
export class ProducerIntervalTableComponent {
  readonly caption = input.required<string>();
  readonly intervals = input.required<ProducerInterval[]>();

  protected readonly captionId = `producer-interval-${nextId++}`;
}
