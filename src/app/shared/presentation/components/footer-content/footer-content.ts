import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Footer section for shared presentation content.
 *
 * Displays localized footer text that remains outside the routed feature
 * content.
 */
@Component({
  selector: 'app-footer-content',
  imports: [TranslatePipe],
  templateUrl: './footer-content.html',
  styleUrl: './footer-content.css',
})
export class FooterContent {}
