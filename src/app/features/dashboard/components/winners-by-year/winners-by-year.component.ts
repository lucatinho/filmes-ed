import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, FormField, max, min } from '@angular/forms/signals';
import { MoviesService } from '../../../../core/services/movies.service';
import { PanelComponent } from '../../../../shared/components/panel/panel.component';
import { BlurValidationDirective } from '../../../../shared/directives/blur-validation.directive';

export const MIN_YEAR = 1900;
export const MAX_YEAR = 2100;

@Component({
  selector: 'app-winners-by-year',
  imports: [PanelComponent, FormField, BlurValidationDirective],
  templateUrl: './winners-by-year.component.html',
})
export class WinnersByYearComponent {
  private readonly movies = inject(MoviesService);

  protected readonly minYear = MIN_YEAR;
  protected readonly maxYear = MAX_YEAR;

  private readonly searchModel = signal<{ year: number | null }>({ year: null });
  protected readonly searchForm = form(this.searchModel, (path) => {
    min(path.year, MIN_YEAR);
    max(path.year, MAX_YEAR);
  });

  protected readonly searchedYear = signal<number | undefined>(undefined);

  protected readonly resource = rxResource({
    params: () => this.searchedYear(),
    stream: ({ params: year }) => this.movies.getWinnersByYear(year),
  });

  protected readonly winners = computed(() =>
    this.resource.hasValue() ? (this.resource.value() ?? []) : [],
  );

  private readonly yearValidation = viewChild.required(BlurValidationDirective);

  protected search(event: Event): void {
    event.preventDefault();
    const field = this.searchForm.year();
    field.markAsTouched();
    this.yearValidation().reveal();
    const year = field.value();
    if (year === null || field.invalid()) {
      return;
    }
    if (year === this.searchedYear()) {
      this.resource.reload();
    } else {
      this.searchedYear.set(year);
    }
  }
}
