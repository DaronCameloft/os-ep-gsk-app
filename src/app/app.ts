import { Component, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Layout } from './shared/presentation/components/layout/layout';

/**
 * Root application component.
 *
 * Initializes cross-cutting presentation concerns and renders the shared
 * layout that hosts the routed feature views.
 */
@Component({
  selector: 'app-root',
  imports: [Layout],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /**
   * Application title used by the root component.
   */
  protected readonly title = signal('hign-nursing');

  /**
   * Translation service used to configure available locales.
   */
  private translate: TranslateService;

  /**
   * Creates the root application component.
   *
   * Registers the supported languages and sets English as the default
   * presentation language.
   */
  constructor() {
    this.translate = inject(TranslateService);
    this.translate.addLangs(['en', 'es']);
    this.translate.use('en');
  }
}
