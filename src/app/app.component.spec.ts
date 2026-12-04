import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';

@Component({ selector: 'app-dashboard-stub', template: '<p>dashboard page</p>' })
class DashboardStubComponent {}

@Component({ selector: 'app-list-stub', template: '<p>list page</p>' })
class ListStubComponent {}

describe('AppComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'dashboard', component: DashboardStubComponent },
          { path: 'list', component: ListStubComponent },
        ]),
      ],
    });
  });

  async function render(url: string) {
    const fixture = TestBed.createComponent(AppComponent);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the header title', async () => {
    const el = await render('/dashboard');

    expect(el.querySelector('header')?.textContent).toContain('Frontend Filmes Test');
  });

  it('renders the menu with links to the dashboard and the list', async () => {
    const el = await render('/dashboard');
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('nav a'));

    expect(links.map((a) => [a.textContent?.trim(), a.getAttribute('href')])).toEqual([
      ['Dashboard', '/dashboard'],
      ['List', '/list'],
    ]);
  });

  it('highlights the active link and renders the routed page', async () => {
    const el = await render('/list');
    const active = el.querySelector('nav a.active');

    expect(active?.textContent?.trim()).toBe('List');
    expect(active?.getAttribute('aria-current')).toBe('page');
    expect(el.querySelector('main')?.textContent).toContain('list page');
  });

  it('moves focus to the main content with the skip link', async () => {
    const el = await render('/dashboard');

    el.querySelector<HTMLButtonElement>('button.skip-link')!.click();

    expect(document.activeElement).toBe(el.querySelector('main'));
  });
});
