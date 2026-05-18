import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

import { SupportStore } from '../../../../support/application/support.store';

/**
 * Displays the oldest high priority service order.
 *
 * @author Victor Paredes Maza
 */
@Component({
  selector: 'app-next-service-order-card',
  imports: [
    DatePipe,
    MatCardModule
  ],
  templateUrl: './next-service-order-card-stats.html',
  styleUrl: './next-service-order-card-stats.css'
})
export class NextServiceOrderCard {
  protected readonly store = inject(SupportStore);
}
