import { Component, input } from '@angular/core';

export type IconName =
  | 'search'
  | 'plus'
  | 'trash'
  | 'edit'
  | 'close'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'pie-chart'
  | 'pie-chart-filled'
  | 'document'
  | 'document-lines'
  | 'send'
  | 'copy'
  | 'nav-list'
  | 'nav-people'
  | 'nav-activity'
  | 'nav-history'
  | 'nav-table'
  | 'nav-workflow'
  | 'bell'
  | 'logout';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.html',
  host: { class: 'inline-flex items-center justify-center' },
})
export class Icon {
  readonly name = input.required<IconName>();
}
