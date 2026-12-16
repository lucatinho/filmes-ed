import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { Movie } from '../../core/models/movie.model';
import { Page } from '../../core/models/page.model';
import {
  createMoviesServiceMock,
  MoviesServiceMock,
  provideMoviesServiceMock,
  tableRows,
} from '../../../testing/movies-service.mock';
import { MovieListComponent, PAGE_SIZE } from './movie-list.component';

function moviePage(content: Movie[], totalPages: number, number = 0): Page<Movie> {
  return {
    content,
    totalPages,
    number,
    totalElements: totalPages * PAGE_SIZE,
    size: PAGE_SIZE,
    numberOfElements: content.length,
    first: number === 0,
    last: number === totalPages - 1,
    empty: content.length === 0,
  };
}

const movies: Movie[] = [
  {
    id: 1,
    year: 1980,
    title: "Can't Stop the Music",
    studios: [],
    producers: [],
    winner: true,
  },
  { id: 2, year: 1980, title: 'Cruising', studios: [], producers: [], winner: false },
];

describe('MovieListComponent', () => {
  let service: MoviesServiceMock;
  let fixture: ComponentFixture<MovieListComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    service = createMoviesServiceMock();
    service.getMovies.mockReturnValue(of(moviePage(movies, 10)));
    TestBed.configureTestingModule({ providers: [provideMoviesServiceMock(service)] });
    fixture = TestBed.createComponent(MovieListComponent);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  const lastQuery = () => service.getMovies.mock.lastCall?.[0];
  const yearInput = () => el.querySelector<HTMLInputElement>('#filter-year')!;
  const winnerSelect = () => el.querySelector<HTMLSelectElement>('#filter-winner')!;

  async function typeYear(value: string) {
    yearInput().value = value;
    yearInput().dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  async function blurYear() {
    yearInput().dispatchEvent(new Event('blur'));
    await fixture.whenStable();
  }

  async function selectWinner(value: string) {
    winnerSelect().value = value;
    winnerSelect().dispatchEvent(new Event('input'));
    winnerSelect().dispatchEvent(new Event('change'));
    await fixture.whenStable();
  }

  async function clickButton(label: string) {
    el.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!.click();
    await fixture.whenStable();
  }

  it('loads the first page without filters', () => {
    expect(lastQuery()).toEqual({ page: 0, size: PAGE_SIZE, year: undefined, winner: undefined });
  });

  it('renders the movies with the winner column as Yes/No', () => {
    expect(el.querySelector('h1')?.textContent).toContain('List movies');
    expect(tableRows(el)).toEqual([
      ['1', '1980', "Can't Stop the Music", 'Yes'],
      ['2', '1980', 'Cruising', 'No'],
    ]);
  });

  it('has labelled filters', () => {
    expect(el.querySelector('label[for="filter-year"]')?.textContent).toContain('Year');
    expect(el.querySelector('label[for="filter-winner"]')?.textContent).toContain('Winner?');
    expect(Array.from(winnerSelect().options).map((o) => o.text)).toEqual(['Yes/No', 'Yes', 'No']);
  });

  it('requests another page when paginating', async () => {
    await clickButton('Next page');
    expect(lastQuery()).toMatchObject({ page: 1 });

    await clickButton('Last page');
    expect(lastQuery()).toMatchObject({ page: 9 });
  });

  it('filters by year', async () => {
    await typeYear('1980');

    expect(lastQuery()).toMatchObject({ page: 0, year: 1980 });
  });

  it('ignores an incomplete or out-of-range year', async () => {
    const callsBefore = service.getMovies.mock.calls.length;

    await typeYear('198');

    expect(service.getMovies.mock.calls.length).toBe(callsBefore);
    expect(lastQuery()?.year).toBeUndefined();
  });

  it('shows the year error only on blur and hides it while editing again', async () => {
    const errorText = () => el.querySelector('#filter-year-error')?.textContent?.trim();

    await typeYear('2101');
    expect(errorText()).toBe('');
    expect(yearInput().classList).not.toContain('is-invalid');
    expect(yearInput().getAttribute('aria-invalid')).toBe('false');

    await blurYear();
    expect(errorText()).toBe('Enter a year between 1900 and 2100.');
    expect(yearInput().classList).toContain('is-invalid');
    expect(yearInput().getAttribute('aria-invalid')).toBe('true');

    await typeYear('');
    await typeYear('1');
    await typeYear('19');
    await typeYear('198');
    expect(errorText()).toBe('');
    expect(yearInput().classList).not.toContain('is-invalid');

    await blurYear();
    expect(errorText()).toBe('Enter a year between 1900 and 2100.');

    await typeYear('1980');
    await blurYear();
    expect(errorText()).toBe('');
    expect(yearInput().classList).not.toContain('is-invalid');
  });

  it('filters by winner and clears the filter with Yes/No', async () => {
    await selectWinner('true');
    expect(lastQuery()).toMatchObject({ winner: true });

    await selectWinner('false');
    expect(lastQuery()).toMatchObject({ winner: false });

    await selectWinner('');
    expect(lastQuery()?.winner).toBeUndefined();
  });

  it('goes back to the first page when a filter changes', async () => {
    await clickButton('Page 3');
    expect(lastQuery()).toMatchObject({ page: 2 });

    await selectWinner('true');

    expect(lastQuery()).toMatchObject({ page: 0, winner: true });
  });

  it('shows an empty message when no movie matches the filters', async () => {
    service.getMovies.mockReturnValue(of(moviePage([], 0)));

    await typeYear('1900');

    expect(tableRows(el)).toEqual([['No movies found']]);
    expect(el.querySelector('app-pagination nav')).toBeNull();
  });

  it('shows an error when the request fails', async () => {
    service.getMovies.mockReturnValue(throwError(() => new Error('boom')));

    await selectWinner('true');

    expect(el.querySelector('[role="alert"]')?.textContent).toContain('Could not load the movies');
  });
});
