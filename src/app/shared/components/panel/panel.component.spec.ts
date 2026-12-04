import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PanelComponent } from './panel.component';

@Component({
  imports: [PanelComponent],
  template: `
    <app-panel heading="My panel" [loading]="loading()" [error]="error()">
      <p class="projected">Content</p>
    </app-panel>
  `,
})
class HostComponent {
  readonly loading = signal(false);
  readonly error = signal(false);
}

describe('PanelComponent', () => {
  async function setup(state: { loading?: boolean; error?: boolean } = {}) {
    const fixture = TestBed.createComponent(HostComponent);
    fixture.componentInstance.loading.set(state.loading ?? false);
    fixture.componentInstance.error.set(state.error ?? false);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the heading linked to the section and the projected content', async () => {
    const el = await setup();
    const section = el.querySelector('section')!;
    const heading = el.querySelector('h2')!;

    expect(heading.textContent).toContain('My panel');
    expect(section.getAttribute('aria-labelledby')).toBe(heading.id);
    expect(el.querySelector('.projected')).not.toBeNull();
    expect(el.querySelector('[role="status"]')).toBeNull();
  });

  it('shows a loading status while loading', async () => {
    const el = await setup({ loading: true });

    expect(el.querySelector('[role="status"]')?.textContent).toContain('Loading');
    expect(el.querySelector('section')?.getAttribute('aria-busy')).toBe('true');
  });

  it('shows an error alert instead of the content on error', async () => {
    const el = await setup({ error: true });

    expect(el.querySelector('[role="alert"]')).not.toBeNull();
    expect(el.querySelector('.projected')).toBeNull();
  });
});
