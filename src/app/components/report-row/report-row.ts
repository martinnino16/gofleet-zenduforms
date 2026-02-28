import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Report } from '../../models/report.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-report-row',
  imports: [DatePipe, Icon],
  templateUrl: './report-row.html',
})
export class ReportRow {
  readonly report = input.required<Report>();
  readonly isSelected = input<boolean>(false);
  readonly delete = output<number>();

  onDelete(event: MouseEvent): void {
    event.stopPropagation();
    this.delete.emit(this.report().id);
  }
}
