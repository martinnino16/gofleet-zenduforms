import { Injectable, signal } from '@angular/core';
import { Form } from '../models/form.model';

@Injectable({
  providedIn: 'root',
})
export class FormsService {
  private readonly formsData: Form[] = [
    {
      id: 1,
      name: 'Product Delivery Form Test',
      createdAt: new Date('2020-12-24'),
      modifiedAt: new Date('2020-12-24'),
      owner: 'zendumademo-trax@zenduit.com',
      submissions: 2,
    },
    {
      id: 2,
      name: 'Bill of Landing Page',
      createdAt: new Date('2020-12-26'),
      modifiedAt: new Date('2020-12-26'),
      owner: 'johndodson@zenduit.com',
      submissions: 5,
    },
    {
      id: 3,
      name: 'Geotab odometer Test',
      createdAt: new Date('2020-12-27'),
      modifiedAt: new Date('2020-12-29'),
      owner: 'joshuatreffue@zenduit.com',
      submissions: 1,
    },
    {
      id: 4,
      name: 'Billing Regular Form',
      createdAt: new Date('2020-12-28'),
      modifiedAt: new Date('2020-12-29'),
      owner: 'christianbale@zenduit.com',
      submissions: 3,
    },
    {
      id: 5,
      name: 'Test Form Submissions',
      createdAt: new Date('2020-12-30'),
      modifiedAt: new Date('2020-12-30'),
      owner: 'margaretleblane@zenduit.com',
      submissions: 7,
    },
  ];

  readonly forms = signal<Form[]>(this.formsData);
  readonly searchTerm = signal<string>('');

  readonly filteredForms = () => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.forms();
    return this.forms().filter(
      (f) =>
        f.name.toLowerCase().includes(term) ||
        f.owner.toLowerCase().includes(term)
    );
  };

  updateSearch(term: string): void {
    this.searchTerm.set(term);
  }

  addForm(name: string): void {
    const newForm: Form = {
      id: Date.now(),
      name,
      createdAt: new Date(),
      modifiedAt: new Date(),
      owner: 'current-user@zenduit.com',
      submissions: 0,
    };
    this.forms.update((forms) => [...forms, newForm]);
  }

  deleteForm(id: number): void {
    this.forms.update((forms) => forms.filter((f) => f.id !== id));
  }
}
