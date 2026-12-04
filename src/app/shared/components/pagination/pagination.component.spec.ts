import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PaginationComponent } from './pagination.component';

@Component({
  imports: [PaginationComponent],
  template: `<app-pagination [(page)]="page" [totalPages]="totalPages()" />`,
})
class HostComponent {
  readonly page = signal(0);
  readonly totalPages = signal(10);
}

describe('PaginationComponent', () => {
  async function setup(page: number, totalPages = 10) {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.page.set(page);
    fixture.componentInstance.totalPages.set(totalPages);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const button = (label: string) =>
      el.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)!;
    const pageNumbers = () =>
      Array.from(el.querySelectorAll('button[aria-label^="Page "]')).map((b) =>
        b.textContent?.trim(),
      );
    return { fixture, el, host: fixture.componentInstance, button, pageNumbers };
  }

  it('renders nothing when there is a single page', async () => {
    const { el } = await setup(0, 1);

    expect(el.querySelector('nav')).toBeNull();
  });

  it('shows a window of 5 pages centered on the current page', async () => {
    const { pageNumbers, el } = await setup(4);

    expect(pageNumbers()).toEqual(['3', '4', '5', '6', '7']);
    expect(el.querySelector('[aria-current="page"]')?.textContent?.trim()).toBe('5');
  });

  it('keeps the window inside the bounds at the edges', async () => {
    expect((await setup(0)).pageNumbers()).toEqual(['1', '2', '3', '4', '5']);
    expect((await setup(9)).pageNumbers()).toEqual(['6', '7', '8', '9', '10']);
    expect((await setup(0, 3)).pageNumbers()).toEqual(['1', '2', '3']);
  });

  it('disables first/previous on the first page and next/last on the last page', async () => {
    const first = await setup(0);
    expect(first.button('First page').disabled).toBe(true);
    expect(first.button('Previous page').disabled).toBe(true);
    expect(first.button('Next page').disabled).toBe(false);

    const last = await setup(9);
    expect(last.button('Next page').disabled).toBe(true);
    expect(last.button('Last page').disabled).toBe(true);
    expect(last.button('Previous page').disabled).toBe(false);
  });

  it('updates the bound page when navigating', async () => {
    const { host, button, fixture } = await setup(4);

    button('Next page').click();
    expect(host.page()).toBe(5);

    button('Previous page').click();
    expect(host.page()).toBe(4);

    button('Last page').click();
    expect(host.page()).toBe(9);

    button('First page').click();
    expect(host.page()).toBe(0);

    await fixture.whenStable();
    button('Page 3').click();
    expect(host.page()).toBe(2);
  });
});
