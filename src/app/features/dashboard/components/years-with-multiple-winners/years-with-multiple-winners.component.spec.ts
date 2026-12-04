import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import {
  createMoviesServiceMock,
  MoviesServiceMock,
  provideMoviesServiceMock,
  tableRows,
} from '../../../../../testing/movies-service.mock';
import { YearsWithMultipleWinnersComponent } from './years-with-multiple-winners.component';

describe('YearsWithMultipleWinnersComponent', () => {
  let movies: MoviesServiceMock;

  beforeEach(() => {
    movies = createMoviesServiceMock();
    TestBed.configureTestingModule({ providers: [provideMoviesServiceMock(movies)] });
  });

  async function render() {
    const fixture = TestBed.createComponent(YearsWithMultipleWinnersComponent);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('lists the years with more than one winner', async () => {
    movies.getYearsWithMultipleWinners.mockReturnValue(
      of([
        { year: 1986, winnerCount: 2 },
        { year: 1990, winnerCount: 2 },
        { year: 2015, winnerCount: 2 },
      ]),
    );

    const el = await render();

    expect(el.querySelector('h2')?.textContent).toContain('List years with multiple winners');
    expect(tableRows(el)).toEqual([
      ['1986', '2'],
      ['1990', '2'],
      ['2015', '2'],
    ]);
  });

  it('shows an empty message when there are no years', async () => {
    const el = await render();

    expect(tableRows(el)).toEqual([['No results']]);
  });

  it('shows an error when the request fails', async () => {
    movies.getYearsWithMultipleWinners.mockReturnValue(throwError(() => new Error('boom')));

    const el = await render();

    expect(el.querySelector('[role="alert"]')).not.toBeNull();
    expect(el.querySelector('table')).toBeNull();
  });
});
