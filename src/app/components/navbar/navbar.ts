import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Icon, IconName } from '../icon/icon';

interface NavItem {
  label: string;
  route: string;
  icon: IconName;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Icon],
  templateUrl: './navbar.html',
})
export class Navbar {
  readonly navItems: NavItem[] = [
    { label: 'Forms', route: '/forms', icon: 'nav-list' },
    { label: 'Customers', route: '/customers', icon: 'nav-people' },
    { label: 'Submissions', route: '/submissions', icon: 'nav-activity' },
    { label: 'History', route: '/history', icon: 'nav-history' },
    { label: 'Reports', route: '/reports', icon: 'nav-table' },
    { label: 'Workflow', route: '/workflow', icon: 'nav-workflow' },
  ];
}
