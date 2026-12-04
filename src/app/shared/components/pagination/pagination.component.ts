import { Component, computed, input, model } from '@angular/core';

@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
})
export class PaginationComponent {
  /** Zero-based index of the current page. */
  readonly page = model.required<number>();
  readonly totalPages = input.required<number>();
  readonly maxVisiblePages = input(5);

  protected readonly isFirst = computed(() => this.page() <= 0);
  protected readonly isLast = computed(() => this.page() >= this.totalPages() - 1);

  protected readonly visiblePages = computed(() => {
    const total = this.totalPages();
    const size = Math.min(this.maxVisiblePages(), total);
    const start = Math.min(Math.max(this.page() - Math.floor(size / 2), 0), total - size);
    return Array.from({ length: size }, (_, i) => start + i);
  });

  protected goTo(page: number): void {
    const target = Math.min(Math.max(page, 0), this.totalPages() - 1);
    if (target !== this.page()) {
      this.page.set(target);
    }
  }
}
