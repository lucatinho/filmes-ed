import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import {
  createMoviesServiceMock,
  MoviesServiceMock,
  provideMoviesServiceMock,
  tableRows,
} from '../../../../../testing/movies-service.mock';
import { ProducerIntervalsComponent } from './producer-intervals.component';

describe('ProducerIntervalsComponent', () => {
  let movies: MoviesServiceMock;

  beforeEach(() => {
    movies = createMoviesServiceMock();
    TestBed.configureTestingModule({ providers: [provideMoviesServiceMock(movies)] });
  });

  async function render() {
    const fixture = TestBed.createComponent(ProducerIntervalsComponent);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const tables = Array.from(el.querySelectorAll('app-producer-interval-table'));
    return { el, tables };
  }

  it('shows the maximum and minimum intervals in separate tables', async () => {
    movies.getMaxMinWinIntervalForProducers.mockReturnValue(
      of({
        min: [
          { producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 },
          { producer: 'Another Producer', interval: 1, previousWin: 2000, followingWin: 2001 },
        ],
        max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
      }),
    );

    const { el, tables } = await render();

    expect(el.querySelector('h2')?.textContent).toContain(
      'Producers with longest and shortest interval between wins',
    );
    expect(tables.map((t) => t.querySelector('h3')?.textContent)).toEqual(['Maximum', 'Minimum']);
    expect(tableRows(tables[0])).toEqual([['Matthew Vaughn', '13', '2002', '2015']]);
    expect(tableRows(tables[1])).toEqual([
      ['Joel Silver', '1', '1990', '1991'],
      ['Another Producer', '1', '2000', '2001'],
    ]);
  });

  it('labels each table with its heading', async () => {
    const { tables } = await render();

    for (const table of tables) {
      const headingId = table.querySelector('h3')!.id;
      expect(table.querySelector('table')?.getAttribute('aria-labelledby')).toBe(headingId);
    }
  });

  it('shows an error when the request fails', async () => {
    movies.getMaxMinWinIntervalForProducers.mockReturnValue(throwError(() => new Error('boom')));

    const { el, tables } = await render();

    expect(el.querySelector('[role="alert"]')).not.toBeNull();
    expect(tables).toHaveLength(0);
  });
});
