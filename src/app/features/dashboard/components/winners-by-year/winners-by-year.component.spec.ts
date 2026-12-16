import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import {
  createMoviesServiceMock,
  MoviesServiceMock,
  provideMoviesServiceMock,
  tableRows,
} from '../../../../../testing/movies-service.mock';
import { WinnersByYearComponent } from './winners-by-year.component';

const holmesAndWatson = {
  id: 197,
  year: 2018,
  title: 'Holmes & Watson',
  studios: ['Columbia Pictures'],
  producers: ['Adam McKay'],
  winner: true,
};

describe('WinnersByYearComponent', () => {
  let movies: MoviesServiceMock;
  let fixture: ComponentFixture<WinnersByYearComponent>;
  let el: HTMLElement;

  beforeEach(async () => {
    movies = createMoviesServiceMock();
    TestBed.configureTestingModule({ providers: [provideMoviesServiceMock(movies)] });
    fixture = TestBed.createComponent(WinnersByYearComponent);
    el = fixture.nativeElement;
    await fixture.whenStable();
  });

  async function searchFor(value: string) {
    const input = el.querySelector<HTMLInputElement>('input')!;
    input.value = value;
    input.dispatchEvent(new Event('input'));
    el.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await fixture.whenStable();
  }

  it('does not request anything and shows only the header before a search', () => {
    expect(movies.getWinnersByYear).not.toHaveBeenCalled();
    expect(el.querySelectorAll('thead th')).toHaveLength(3);
    expect(tableRows(el)).toEqual([]);
  });

  it('has an accessible label for the input and the search button', () => {
    const input = el.querySelector('input')!;

    expect(el.querySelector(`label[for="${input.id}"]`)?.textContent).toContain('Search by year');
    expect(el.querySelector('button[type="submit"]')?.getAttribute('aria-label')).toBe('Search');
  });

  it('lists the winners of the searched year', async () => {
    movies.getWinnersByYear.mockReturnValue(of([holmesAndWatson]));

    await searchFor('2018');

    expect(movies.getWinnersByYear).toHaveBeenCalledWith(2018);
    expect(tableRows(el)).toEqual([['197', '2018', 'Holmes & Watson']]);
  });

  it('shows a message when the year has no winners', async () => {
    await searchFor('1900');

    expect(tableRows(el)).toEqual([['No winners found for 1900']]);
  });

  it('reloads when the same year is searched again', async () => {
    await searchFor('2018');
    await searchFor('2018');

    expect(movies.getWinnersByYear).toHaveBeenCalledTimes(2);
  });

  it('does not search with an empty or out-of-range year and shows a validation error', async () => {
    await searchFor('');
    expect(movies.getWinnersByYear).not.toHaveBeenCalled();

    await searchFor('1800');
    expect(movies.getWinnersByYear).not.toHaveBeenCalled();
    expect(el.querySelector('input')?.classList).toContain('is-invalid');
    expect(el.querySelector('.invalid-feedback')?.textContent).toContain(
      'Enter a year between 1900 and 2100',
    );
  });

  it('hides the validation error while retyping after blur or submit', async () => {
    const input = el.querySelector<HTMLInputElement>('input')!;
    const errorEl = () => el.querySelector('.invalid-feedback')!;

    input.value = '2101';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(errorEl().textContent?.trim()).toBe('');

    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(errorEl().textContent).toContain('Enter a year between 1900 and 2100');

    input.value = '';
    input.dispatchEvent(new Event('input'));
    input.value = '19';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(errorEl().textContent?.trim()).toBe('');
    expect(input.classList).not.toContain('is-invalid');
  });

  it('shows an error when the request fails', async () => {
    movies.getWinnersByYear.mockReturnValue(throwError(() => new Error('boom')));

    await searchFor('2018');

    expect(el.querySelector('[role="alert"]')).not.toBeNull();
  });
});
