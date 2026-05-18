import { Component, Input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

/**
 * Reusable statistics card component.
 *
 * @author Victor Paredes
 */
@Component({
  selector: 'app-issue-type-stats',
  imports: [
    CurrencyPipe,
    MatCardModule
  ],
  templateUrl: './issue-type-stats.html',
  styleUrl: './issue-type-stats.css'
})
export class IssueTypeStats {
  @Input() title = '';

  @Input() firstMetricLabel = '';
  @Input() firstMetricValue = 0;

  @Input() secondMetricLabel = '';
  @Input() secondMetricValue = 0;

  @Input() footerLabel = '';
  @Input() footerValue = 0;
}
