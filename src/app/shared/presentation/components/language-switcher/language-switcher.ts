import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';

/**
 * Switches the active locale used by the application presentation layer.
 */
@Component({
  selector: 'app-language-switcher',
  imports: [MatButtonModule],
  templateUrl: './language-switcher.html',
  styleUrl: './language-switcher.css',
})
export class LanguageSwitcher {
  /**
   * Currently selected language code.
   */
  currentLanguage = 'en';

  /**
   * Creates the language switcher component.
   *
   * @param translate - Translation service used to activate the selected locale.
   */
  constructor(private translate: TranslateService) {}

  /**
   * Changes the active application language.
   *
   * Updates the local selected language state and delegates the language change
   * to the translation service.
   *
   * @param language - Language code to activate, such as `en` or `es`.
   */
  useLanguage(language: string): void {
    this.currentLanguage = language;
    this.translate.use(language);
  }
}
