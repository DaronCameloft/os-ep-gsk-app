import {Routes}  from  '@angular/router';

const IssueForm = () =>
  import('./views/issue-form/issue-form').then((m) => m.IssueForm);

export const supportRoutes: Routes = [
  { path: 'issues/new', loadComponent: IssueForm }
]
