import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { TranslatePipe } from '@ngx-translate/core';
import { FooterContent } from '../footer-content/footer-content';
import { LanguageSwitcher } from '../language-switcher/language-switcher';

/**
 * Shared application layout for the presentation layer.
 *
 * Provides the main navigation shell, language switcher, routed content outlet,
 * and footer section used across feature areas.
 */
@Component({
  selector: 'app-layout',
  imports: [
    RouterLink,
    RouterOutlet,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    TranslatePipe,
    LanguageSwitcher,
    FooterContent,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  /**
   * Navigation options exposed to the layout template.
   *
   * Each option maps a route link to a translation key owned by the
   * presentation layer.
   */
  options = signal([
    { link: '/home', label: 'option.home' },
    { link: '/support/issues/new', label: 'option.new-issue' },
  ]);
}
