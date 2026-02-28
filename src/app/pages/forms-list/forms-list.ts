import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FormRow } from '../../components/form-row/form-row';
import { Icon } from '../../components/icon/icon';
import { FormsService } from '../../services/forms.service';

@Component({
  selector: 'app-forms-list',
  imports: [FormsModule, FormRow, Icon],
  templateUrl: './forms-list.html',
})
export class FormsList {
  private readonly formsService = inject(FormsService);

  readonly searchTerm = this.formsService.searchTerm;
  readonly filteredForms = computed(() => this.formsService.filteredForms());
  readonly selectedFormId = signal<number | null>(1);

  onSearch(term: string): void {
    this.formsService.updateSearch(term);
  }

  onSelectForm(id: number): void {
    this.selectedFormId.set(id === this.selectedFormId() ? null : id);
  }

  onDeleteForm(id: number): void {
    this.formsService.deleteForm(id);
  }

  onAddNewForm(): void {
    const name = prompt('Enter form name:');
    if (name?.trim()) {
      this.formsService.addForm(name.trim());
    }
  }
}
