import { Component, input } from '@angular/core';

let nextId = 0;

@Component({
  selector: 'app-panel',
  template: `
    <section
      class="card h-100 shadow-sm"
      [attr.aria-labelledby]="headingId"
      [attr.aria-busy]="loading()"
    >
      <div class="card-body">
        <h2 class="h5 card-title mb-3" [id]="headingId">{{ heading() }}</h2>
        @if (error()) {
          <div class="alert alert-danger mb-0" role="alert">
            Could not load the data. Please try again later.
          </div>
        } @else {
          <ng-content />
          @if (loading()) {
            <p class="mb-0 mt-2" role="status">Loading...</p>
          }
        }
      </div>
    </section>
  `,
  host: { class: 'd-block' },
})
export class PanelComponent {
  readonly heading = input.required<string>();
  readonly loading = input(false);
  readonly error = input(false);

  protected readonly headingId = `panel-heading-${nextId++}`;
}
