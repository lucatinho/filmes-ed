import { Provider } from '@angular/core';
import { of } from 'rxjs';
import { Mock } from 'vitest';
import { MoviesService } from '../app/core/services/movies.service';

export type MoviesServiceMock = { [K in keyof MoviesService]: Mock<MoviesService[K]> };

/** Creates a MoviesService mock where every method returns an empty response by default. */
export function createMoviesServiceMock(): MoviesServiceMock {
  return {
    getMovies: vi.fn<MoviesService['getMovies']>(() =>
      of({
        content: [],
        totalElements: 0,
        totalPages: 0,
        number: 0,
        size: 15,
        numberOfElements: 0,
        first: true,
        last: true,
        empty: true,
      }),
    ),
    getYearsWithMultipleWinners: vi.fn<MoviesService['getYearsWithMultipleWinners']>(() => of([])),
    getStudiosWithWinCount: vi.fn<MoviesService['getStudiosWithWinCount']>(() => of([])),
    getMaxMinWinIntervalForProducers: vi.fn<MoviesService['getMaxMinWinIntervalForProducers']>(() =>
      of({ min: [], max: [] }),
    ),
    getWinnersByYear: vi.fn<MoviesService['getWinnersByYear']>(() => of([])),
  };
}

export function provideMoviesServiceMock(mock: MoviesServiceMock): Provider {
  return { provide: MoviesService, useValue: mock };
}

/** Returns the text of every cell, row by row, for the table body inside `root`. */
export function tableRows(root: Element): string[][] {
  return Array.from(root.querySelectorAll('tbody tr')).map((row) =>
    Array.from(row.querySelectorAll('td')).map((cell) => cell.textContent?.trim() ?? ''),
  );
}
