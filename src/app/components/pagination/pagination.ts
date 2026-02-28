import { Component, computed, input, output } from '@angular/core';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-pagination',
  imports: [Icon],
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly currentPage = input.required<number>();
  readonly totalItems = input.required<number>();
  readonly pageSize = input<number>(5);

  readonly pageChange = output<number>();

  readonly totalPages = computed(() =>
    Math.ceil(this.totalItems() / this.pageSize())
  );

  readonly startItem = computed(() =>
    this.totalItems() === 0 ? 0 : (this.currentPage() - 1) * this.pageSize() + 1
  );

  readonly endItem = computed(() =>
    Math.min(this.currentPage() * this.pageSize(), this.totalItems())
  );

  /**
   * Builds the page numbers to display.
   * Always shows first, last, current ± 1, with ellipsis where needed.
   * Example for 9 pages, current=4: [1, 2, 3, 4, 5, '...', 9]
   */
  readonly visiblePages = computed<(number | '...')[]>(() => {
    const total = this.totalPages();
    const current = this.currentPage();
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const pages: (number | '...')[] = [];
    const addPage = (p: number) => {
      if (!pages.includes(p)) pages.push(p);
    };

    addPage(1);
    if (current > 3) pages.push('...');
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
      addPage(i);
    }
    if (current < total - 2) pages.push('...');
    addPage(total);

    return pages;
  });

  goTo(page: number): void {
    if (page < 1 || page > this.totalPages() || page === this.currentPage()) return;
    this.pageChange.emit(page);
  }
}
