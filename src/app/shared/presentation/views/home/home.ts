import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MatCardModule } from '@angular/material/card';
import {IssueAnalytics} from '../../../../maintenance/presentation/components/issue-analytics/issue-analytics';
import {
  NextServiceOrderCard
} from '../../../../maintenance/presentation/components/next-service-order-card-stats/next-service-order-card-stats';

@Component({
  selector: 'app-home',
  imports: [
    TranslatePipe,
    MatCardModule,
    IssueAnalytics,
    NextServiceOrderCard
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
}
