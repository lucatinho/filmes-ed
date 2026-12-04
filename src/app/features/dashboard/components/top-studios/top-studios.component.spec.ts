import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import {
  createMoviesServiceMock,
  MoviesServiceMock,
  provideMoviesServiceMock,
  tableRows,
} from '../../../../../testing/movies-service.mock';
import { TopStudiosComponent } from './top-studios.component';

describe('TopStudiosComponent', () => {
  let movies: MoviesServiceMock;

  beforeEach(() => {
    movies = createMoviesServiceMock();
    TestBed.configureTestingModule({ providers: [provideMoviesServiceMock(movies)] });
  });

  async function render() {
    const fixture = TestBed.createComponent(TopStudiosComponent);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('shows only the 3 studios with most wins, sorted by win count', async () => {
    movies.getStudiosWithWinCount.mockReturnValue(
      of([
        { name: 'MGM', winCount: 3 },
        { name: 'Warner Bros.', winCount: 5 },
        { name: 'Columbia Pictures', winCount: 7 },
        { name: '20th Century Fox', winCount: 4 },
        { name: 'Paramount Pictures', winCount: 6 },
      ]),
    );

    const el = await render();

    expect(el.querySelector('h2')?.textContent).toContain('Top 3 studios with winners');
    expect(tableRows(el)).toEqual([
      ['Columbia Pictures', '7'],
      ['Paramount Pictures', '6'],
      ['Warner Bros.', '5'],
    ]);
  });

  it('shows an empty message when there are no studios', async () => {
    const el = await render();

    expect(tableRows(el)).toEqual([['No results']]);
  });

  it('shows an error when the request fails', async () => {
    movies.getStudiosWithWinCount.mockReturnValue(throwError(() => new Error('boom')));

    const el = await render();

    expect(el.querySelector('[role="alert"]')).not.toBeNull();
  });
});
