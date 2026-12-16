import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlurValidationDirective } from './blur-validation.directive';

@Component({
  imports: [BlurValidationDirective],
  template: `
    <input
      [appBlurValidation]="invalid()"
      #validation="blurValidation"
      [class.is-invalid]="validation.showError()"
    />
    @if (validation.showError()) {
      <span class="error">Invalid value</span>
    }
  `,
})
class TestHostComponent {
  readonly invalid = signal(false);
}

describe('BlurValidationDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let input: HTMLInputElement;
  let el: HTMLElement;

  beforeEach(async () => {
    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    el = fixture.nativeElement;
    input = el.querySelector('input')!;
    await fixture.whenStable();
  });

  it('hides the error until blur and clears it again on input', async () => {
    host.invalid.set(true);
    await fixture.whenStable();
    expect(el.querySelector('.error')).toBeNull();

    input.dispatchEvent(new Event('blur'));
    await fixture.whenStable();
    expect(el.querySelector('.error')).not.toBeNull();
    expect(input.classList).toContain('is-invalid');

    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(el.querySelector('.error')).toBeNull();
    expect(input.classList).not.toContain('is-invalid');
  });
});
