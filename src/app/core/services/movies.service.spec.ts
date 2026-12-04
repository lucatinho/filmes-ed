import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { MOVIES_API_URL, MoviesService } from './movies.service';
import { Movie } from '../models/movie.model';

const API = 'http://api.test/movies';

const holmesAndWatson: Movie = {
  id: 197,
  year: 2018,
  title: 'Holmes & Watson',
  studios: ['Columbia Pictures'],
  producers: ['Adam McKay', 'Clayton Townsend', 'Jimmy Miller', 'Will Ferrell'],
  winner: true,
};

describe('MoviesService', () => {
  let service: MoviesService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: MOVIES_API_URL, useValue: API },
      ],
    });
    service = TestBed.inject(MoviesService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  describe('getMovies', () => {
    it('sends only page and size when there are no filters', async () => {
      const result = firstValueFrom(service.getMovies({ page: 0, size: 15 }));

      const req = http.expectOne((r) => r.url === API);
      expect(req.request.method).toBe('GET');
      expect(req.request.params.keys()).toEqual(['page', 'size']);
      expect(req.request.params.get('page')).toBe('0');
      expect(req.request.params.get('size')).toBe('15');

      const page = { content: [holmesAndWatson], totalPages: 1 };
      req.flush(page);
      expect(await result).toEqual(page);
    });

    it('sends year and winner filters when provided', () => {
      service.getMovies({ page: 2, size: 15, year: 2018, winner: false }).subscribe();

      const req = http.expectOne((r) => r.url === API);
      expect(req.request.params.get('page')).toBe('2');
      expect(req.request.params.get('year')).toBe('2018');
      expect(req.request.params.get('winner')).toBe('false');
      req.flush({});
    });
  });

  it('getYearsWithMultipleWinners returns the years array', async () => {
    const result = firstValueFrom(service.getYearsWithMultipleWinners());

    http
      .expectOne(`${API}/yearsWithMultipleWinners`)
      .flush({ years: [{ year: 1986, winnerCount: 2 }] });

    expect(await result).toEqual([{ year: 1986, winnerCount: 2 }]);
  });

  it('getStudiosWithWinCount returns the studios array', async () => {
    const result = firstValueFrom(service.getStudiosWithWinCount());

    http
      .expectOne(`${API}/studiosWithWinCount`)
      .flush({ studios: [{ name: 'Columbia Pictures', winCount: 7 }] });

    expect(await result).toEqual([{ name: 'Columbia Pictures', winCount: 7 }]);
  });

  it('getMaxMinWinIntervalForProducers returns min and max', async () => {
    const body = {
      min: [{ producer: 'Joel Silver', interval: 1, previousWin: 1990, followingWin: 1991 }],
      max: [{ producer: 'Matthew Vaughn', interval: 13, previousWin: 2002, followingWin: 2015 }],
    };
    const result = firstValueFrom(service.getMaxMinWinIntervalForProducers());

    http.expectOne(`${API}/maxMinWinIntervalForProducers`).flush(body);

    expect(await result).toEqual(body);
  });

  it('getWinnersByYear sends the year and returns the movies', async () => {
    const result = firstValueFrom(service.getWinnersByYear(2018));

    const req = http.expectOne((r) => r.url === `${API}/winnersByYear`);
    expect(req.request.params.get('year')).toBe('2018');
    req.flush([holmesAndWatson]);

    expect(await result).toEqual([holmesAndWatson]);
  });
});
