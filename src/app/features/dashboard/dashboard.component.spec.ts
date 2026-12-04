import { TestBed } from '@angular/core/testing';
import {
  createMoviesServiceMock,
  provideMoviesServiceMock,
} from '../../../testing/movies-service.mock';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  it('renders the four dashboard panels', async () => {
    TestBed.configureTestingModule({
      providers: [provideMoviesServiceMock(createMoviesServiceMock())],
    });
    const fixture = TestBed.createComponent(DashboardComponent);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toContain('Dashboard');
    expect(Array.from(el.querySelectorAll('h2')).map((h) => h.textContent?.trim())).toEqual([
      'List years with multiple winners',
      'Top 3 studios with winners',
      'Producers with longest and shortest interval between wins',
      'List movie winners by year',
    ]);
  });
});
