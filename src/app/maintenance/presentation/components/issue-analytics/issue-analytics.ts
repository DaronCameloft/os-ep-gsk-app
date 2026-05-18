import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

import { SupportStore } from '../../../../support/application/support.store';
import { IssueTypeStats } from '../issue-type-stats/issue-type-stats';

/**
 * Issue analytics section for the Home view.
 *
 * @author Victor Paredes Maza
 */
@Component({
  selector: 'app-issue-analytics',
  imports: [
    MatCardModule,
    IssueTypeStats
  ],
  templateUrl: './issue-analytics.html',
  styleUrl: './issue-analytics.css'
})
export class IssueAnalytics {
  protected readonly store = inject(SupportStore);
}
