import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ReportRow } from '../../components/report-row/report-row';
import { Pagination } from '../../components/pagination/pagination';
import { ConfirmDialog } from '../../components/confirm-dialog/confirm-dialog';
import { Icon } from '../../components/icon/icon';
import { ReportsService } from '../../services/reports.service';
import { SortOption, SortChoice } from '../../models/report.model';

@Component({
  selector: 'app-reports-list',
  imports: [FormsModule, ReportRow, Pagination, ConfirmDialog, Icon],
  templateUrl: './reports-list.html',
})
export class ReportsList {
  private readonly reportsService = inject(ReportsService);

  readonly PAGE_SIZE = 5;

  readonly searchTerm = this.reportsService.searchTerm;
  readonly sortOption = this.reportsService.sortOption;
  readonly filteredAndSorted = computed(() => this.reportsService.filteredAndSorted());

  readonly currentPage = signal<number>(1);
  readonly selectedReportId = signal<number | null>(1);
  readonly sortDropdownOpen = signal<boolean>(false);

  // Delete confirmation dialog state
  readonly deleteDialogOpen = signal<boolean>(false);
  readonly pendingDeleteId = signal<number | null>(null);
  readonly pendingDeleteName = signal<string>('');

  readonly sortChoices: SortChoice[] = [
    { label: 'Newest', value: 'newest' },
    { label: 'Oldest', value: 'oldest' },
    { label: 'Name A-Z', value: 'name-asc' },
    { label: 'Name Z-A', value: 'name-desc' },
  ];

  readonly currentSortLabel = computed(
    () =>
      this.sortChoices.find((s) => s.value === this.sortOption())?.label ?? 'Newest'
  );

  readonly pagedReports = computed(() => {
    const all = this.filteredAndSorted();
    const start = (this.currentPage() - 1) * this.PAGE_SIZE;
    return all.slice(start, start + this.PAGE_SIZE);
  });

  onSearch(term: string): void {
    this.reportsService.updateSearch(term);
    this.currentPage.set(1);
  }

  onSelectReport(id: number): void {
    this.selectedReportId.set(id === this.selectedReportId() ? null : id);
  }

  /** Called from report-row delete button — opens the confirmation dialog */
  onRequestDelete(id: number): void {
    const report = this.reportsService.filteredAndSorted().find((r) => r.id === id);
    this.pendingDeleteId.set(id);
    this.pendingDeleteName.set(report?.name ?? '');
    this.deleteDialogOpen.set(true);
  }

  /** Confirmed: actually delete */
  onConfirmDelete(): void {
    const id = this.pendingDeleteId();
    if (id !== null) {
      this.reportsService.deleteReport(id);
      const newTotal = this.filteredAndSorted().length;
      const maxPage = Math.ceil(newTotal / this.PAGE_SIZE) || 1;
      if (this.currentPage() > maxPage) {
        this.currentPage.set(maxPage);
      }
    }
    this.closeDeleteDialog();
  }

  /** Cancelled: just close */
  onCancelDelete(): void {
    this.closeDeleteDialog();
  }

  private closeDeleteDialog(): void {
    this.deleteDialogOpen.set(false);
    this.pendingDeleteId.set(null);
    this.pendingDeleteName.set('');
  }

  onAddNewReport(): void {
    const name = prompt('Enter report name:');
    if (name?.trim()) {
      this.reportsService.addReport(name.trim());
    }
  }

  selectSort(value: SortOption): void {
    this.reportsService.updateSort(value);
    this.sortDropdownOpen.set(false);
    this.currentPage.set(1);
  }

  toggleSortDropdown(): void {
    this.sortDropdownOpen.update((v) => !v);
  }

  onPageChange(page: number): void {
    this.currentPage.set(page);
  }
}
