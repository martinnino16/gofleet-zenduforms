import { Injectable, computed, signal } from '@angular/core';
import { Report, SortOption } from '../models/report.model';

@Injectable({
  providedIn: 'root',
})
export class ReportsService {
  private readonly reportsData: Report[] = [
    {
      id: 1,
      name: 'Test Report',
      createdAt: new Date('2020-12-24'),
      modifiedAt: new Date('2020-12-24'),
      owner: 'zendumademo-trax@zenduit.com',
      formName: 'Billing Chilling Regular Form',
    },
    {
      id: 2,
      name: 'Test Report 2',
      createdAt: new Date('2020-12-26'),
      modifiedAt: new Date('2020-12-26'),
      owner: 'johndodson@zenduit.com',
      formName: 'Geotab odometer-test',
    },
    {
      id: 3,
      name: 'SAWG Install Report',
      createdAt: new Date('2020-12-27'),
      modifiedAt: new Date('2020-12-29'),
      owner: 'joshuatreffue@zenduit.com',
      formName: 'Bill of Landing Template',
    },
    {
      id: 4,
      name: 'Five and Ambulance for Wood Buffalo',
      createdAt: new Date('2020-12-28'),
      modifiedAt: new Date('2020-12-29'),
      owner: 'christianbale@zenduit.com',
      formName: 'Product Delivery Form Test',
    },
    {
      id: 5,
      name: 'Test Report 3',
      createdAt: new Date('2020-12-30'),
      modifiedAt: new Date('2020-12-30'),
      owner: 'margaretleblane@zenduit.com',
      formName: 'Product test Form',
    },
    {
      id: 6,
      name: 'Monthly Sales Report',
      createdAt: new Date('2021-01-05'),
      modifiedAt: new Date('2021-01-06'),
      owner: 'johndodson@zenduit.com',
      formName: 'Sales Form Q1',
    },
    {
      id: 7,
      name: 'Fleet Inspection Summary',
      createdAt: new Date('2021-01-10'),
      modifiedAt: new Date('2021-01-11'),
      owner: 'joshuatreffue@zenduit.com',
      formName: 'Fleet Inspection Form',
    },
    {
      id: 8,
      name: 'Customer Feedback Analysis',
      createdAt: new Date('2021-01-14'),
      modifiedAt: new Date('2021-01-15'),
      owner: 'christianbale@zenduit.com',
      formName: 'Feedback Collection Form',
    },
    {
      id: 9,
      name: 'Delivery Performance Q4',
      createdAt: new Date('2021-01-18'),
      modifiedAt: new Date('2021-01-20'),
      owner: 'zendumademo-trax@zenduit.com',
      formName: 'Product Delivery Form Test',
    },
    {
      id: 10,
      name: 'Driver Hours Compliance',
      createdAt: new Date('2021-01-22'),
      modifiedAt: new Date('2021-01-22'),
      owner: 'margaretleblane@zenduit.com',
      formName: 'Geotab odometer-test',
    },
    {
      id: 11,
      name: 'Warehouse Stock Report',
      createdAt: new Date('2021-01-25'),
      modifiedAt: new Date('2021-01-26'),
      owner: 'johndodson@zenduit.com',
      formName: 'Inventory Check Form',
    },
    {
      id: 12,
      name: 'Invoice Reconciliation Jan',
      createdAt: new Date('2021-02-01'),
      modifiedAt: new Date('2021-02-02'),
      owner: 'christianbale@zenduit.com',
      formName: 'Billing Regular Form',
    },
    {
      id: 13,
      name: 'Route Optimization Summary',
      createdAt: new Date('2021-02-05'),
      modifiedAt: new Date('2021-02-06'),
      owner: 'joshuatreffue@zenduit.com',
      formName: 'Bill of Landing Template',
    },
    {
      id: 14,
      name: 'Asset Utilization Report',
      createdAt: new Date('2021-02-10'),
      modifiedAt: new Date('2021-02-12'),
      owner: 'zendumademo-trax@zenduit.com',
      formName: 'Fleet Inspection Form',
    },
    {
      id: 15,
      name: 'Annual Compliance Overview',
      createdAt: new Date('2021-02-15'),
      modifiedAt: new Date('2021-02-16'),
      owner: 'margaretleblane@zenduit.com',
      formName: 'Billing Chilling Regular Form',
    },
  ];

  readonly reports = signal<Report[]>(this.reportsData);
  readonly searchTerm = signal<string>('');
  readonly sortOption = signal<SortOption>('newest');

  readonly filteredAndSorted = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const sort = this.sortOption();

    let result = this.reports().filter(
      (r) =>
        !term ||
        r.name.toLowerCase().includes(term) ||
        r.owner.toLowerCase().includes(term) ||
        r.formName.toLowerCase().includes(term)
    );

    switch (sort) {
      case 'newest':
        result = [...result].sort(
          (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
        );
        break;
      case 'oldest':
        result = [...result].sort(
          (a, b) => a.createdAt.getTime() - b.createdAt.getTime()
        );
        break;
      case 'name-asc':
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        result = [...result].sort((a, b) => b.name.localeCompare(a.name));
        break;
    }

    return result;
  });

  updateSearch(term: string): void {
    this.searchTerm.set(term);
  }

  updateSort(option: SortOption): void {
    this.sortOption.set(option);
  }

  addReport(name: string): void {
    const newReport: Report = {
      id: Date.now(),
      name,
      createdAt: new Date(),
      modifiedAt: new Date(),
      owner: 'current-user@zenduit.com',
      formName: 'Unassigned',
    };
    this.reports.update((r) => [...r, newReport]);
  }

  deleteReport(id: number): void {
    this.reports.update((r) => r.filter((report) => report.id !== id));
  }
}
