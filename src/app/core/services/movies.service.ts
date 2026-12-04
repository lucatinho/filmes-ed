import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, InjectionToken, Service } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Movie, MovieQuery } from '../models/movie.model';
import {
  MaxMinWinInterval,
  StudiosWithWinCountResponse,
  StudioWinCount,
  YearsWithMultipleWinnersResponse,
  YearWinnerCount,
} from '../models/movie-stats.model';
import { Page } from '../models/page.model';

export const MOVIES_API_URL = new InjectionToken<string>('MOVIES_API_URL', {
  factory: () => 'https://challenge.outsera.tech/api/movies',
});

@Service()
export class MoviesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(MOVIES_API_URL);

  getMovies({ page, size, year, winner }: MovieQuery): Observable<Page<Movie>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (year !== undefined) {
      params = params.set('year', year);
    }
    if (winner !== undefined) {
      params = params.set('winner', winner);
    }
    return this.http.get<Page<Movie>>(this.baseUrl, { params });
  }

  getYearsWithMultipleWinners(): Observable<YearWinnerCount[]> {
    return this.http
      .get<YearsWithMultipleWinnersResponse>(`${this.baseUrl}/yearsWithMultipleWinners`)
      .pipe(map((response) => response.years));
  }

  getStudiosWithWinCount(): Observable<StudioWinCount[]> {
    return this.http
      .get<StudiosWithWinCountResponse>(`${this.baseUrl}/studiosWithWinCount`)
      .pipe(map((response) => response.studios));
  }

  getMaxMinWinIntervalForProducers(): Observable<MaxMinWinInterval> {
    return this.http.get<MaxMinWinInterval>(`${this.baseUrl}/maxMinWinIntervalForProducers`);
  }

  getWinnersByYear(year: number): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.baseUrl}/winnersByYear`, {
      params: new HttpParams().set('year', year),
    });
  }
}
