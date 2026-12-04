import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { form, FormField, max, min } from '@angular/forms/signals';
import { Movie, MovieQuery } from '../../core/models/movie.model';
import { Page } from '../../core/models/page.model';
import { MoviesService } from '../../core/services/movies.service';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';

export const PAGE_SIZE = 15;
const MIN_YEAR = 1900;
const MAX_YEAR = 2100;

type WinnerFilter = '' | 'true' | 'false';
type MovieFilters = Pick<MovieQuery, 'year' | 'winner'>;

@Component({
  selector: 'app-movie-list',
  imports: [FormField, PaginationComponent],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.scss',
})
export class MovieListComponent {
  private readonly movies = inject(MoviesService);

  protected readonly minYear = MIN_YEAR;
  protected readonly maxYear = MAX_YEAR;

  private readonly filtersModel = signal<{ year: number | null; winner: WinnerFilter }>({
    year: null,
    winner: '',
  });
  protected readonly filtersForm = form(this.filtersModel, (path) => {
    min(path.year, MIN_YEAR);
    max(path.year, MAX_YEAR);
  });

  /** Filters sent to the API: an incomplete or out-of-range year is ignored. */
  private readonly appliedFilters = computed<MovieFilters>(
    () => {
      const yearField = this.filtersForm.year();
      const year = yearField.value();
      const winner = this.filtersForm.winner().value();
      return {
        year: year !== null && !yearField.invalid() ? year : undefined,
        winner: winner === '' ? undefined : winner === 'true',
      };
    },
    { equal: (a, b) => a.year === b.year && a.winner === b.winner },
  );

  /** Goes back to the first page whenever the applied filters change. */
  protected readonly page = linkedSignal({ source: this.appliedFilters, computation: () => 0 });

  protected readonly resource = rxResource({
    params: (): MovieQuery => ({ ...this.appliedFilters(), page: this.page(), size: PAGE_SIZE }),
    stream: ({ params }) => this.movies.getMovies(params),
  });

  /** Keeps the last loaded page so the table and pagination don't flicker while loading. */
  private readonly lastPage = linkedSignal<Page<Movie> | undefined, Page<Movie> | undefined>({
    source: () => (this.resource.hasValue() ? this.resource.value() : undefined),
    computation: (current, previous) => current ?? previous?.value,
  });

  protected readonly rows = computed(() => this.lastPage()?.content ?? []);
  protected readonly totalPages = computed(() => this.lastPage()?.totalPages ?? 0);

  protected readonly showYearError = computed(() => {
    const field = this.filtersForm.year();
    return field.touched() && field.invalid();
  });
}
