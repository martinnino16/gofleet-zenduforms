import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'forms',
    loadComponent: () =>
      import('./pages/forms-list/forms-list').then((m) => m.FormsList),
  },
  {
    path: 'reports',
    loadComponent: () =>
      import('./pages/reports-list/reports-list').then((m) => m.ReportsList),
  },
  {
    path: '',
    redirectTo: 'forms',
    pathMatch: 'full',
  },
  {
    path: '**',
    redirectTo: 'forms',
  },
];
