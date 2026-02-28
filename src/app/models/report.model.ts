export interface Report {
  id: number;
  name: string;
  createdAt: Date;
  modifiedAt: Date;
  owner: string;
  formName: string;
}

export type SortOption = 'newest' | 'oldest' | 'name-asc' | 'name-desc';

export interface SortChoice {
  label: string;
  value: SortOption;
}
