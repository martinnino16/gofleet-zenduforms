import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Form } from '../../models/form.model';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-form-row',
  imports: [DatePipe, Icon],
  templateUrl: './form-row.html',
})
export class FormRow {
  readonly form = input.required<Form>();
  readonly isSelected = input<boolean>(false);
  readonly delete = output<number>();

  onDelete(): void {
    this.delete.emit(this.form().id);
  }
}
