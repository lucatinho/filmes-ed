import { computed, Directive, input, signal } from '@angular/core';

/**
 * Shows a control's validation error only after blur (or an explicit `reveal()`),
 * hiding it again as soon as the user starts editing the value.
 */
@Directive({
  selector: '[appBlurValidation]',
  exportAs: 'blurValidation',
  host: {
    '(input)': 'hide()',
    '(blur)': 'reveal()',
  },
})
export class BlurValidationDirective {
  readonly invalid = input.required<boolean>({ alias: 'appBlurValidation' });

  private readonly revealed = signal(false);

  readonly showError = computed(() => this.revealed() && this.invalid());

  reveal(): void {
    this.revealed.set(true);
  }

  hide(): void {
    this.revealed.set(false);
  }
}
