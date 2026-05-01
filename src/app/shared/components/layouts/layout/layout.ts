import { Component, PLATFORM_ID, Inject, OnInit, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { environment } from '../../../../../environments/environment';


// INTERFACES
import { layout } from '../../../interface/layout';
import { ESystems } from '../../../enum/esystems.enum';

// SERVICES
import { VersionService } from '../../../services/version.service';
import { ApplicationService } from '../../../services/application.service';
import { UnsubscriberService } from '../../../services/unsubscriber.service';
import { WebsiteConfigurationService } from '../../../services/website-configuration.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout extends UnsubscriberService implements OnInit, AfterViewInit {

  showFooter = false;

  data?: layout;

  get isWebsiteAuthorized() { return this._applicationService.isConfigurationLoaded; };

  constructor(private _router: Router,
              private _versionService: VersionService,
              private _applicationService: ApplicationService,
              private _websiteConfiguration: WebsiteConfigurationService,
              private _cdr: ChangeDetectorRef,
              @Inject(DOCUMENT) private document: Document,
              @Inject(PLATFORM_ID) private platformId: Object
  ) {
    super();
  }

  ngOnInit() : void {

    this.anotherSubscription = this._versionService.checkVersion(ESystems.WEBSITE_CUSTOMER).subscribe({
      next: async (lastVersion) => {

        if (lastVersion) {

          const splitAppVersion = environment.version.split('.');
          const splitServerVersion = lastVersion.version.split('.');

          if (+splitServerVersion[0] > +splitAppVersion[0]) {
            this.refreshPage();
          } else if (+splitServerVersion[1] > +splitAppVersion[1]) {
            this.refreshPage();
          } else if (+splitServerVersion[2] > +splitAppVersion[2]) {
            this.refreshPage();
          } else {
            this.applyInitialStyles();
          }

        } else {
          this.applyInitialStyles();
        }
      }
    });

  }

  ngAfterViewInit(): void {
    // Defer showFooter initialization to prevent ExpressionChangedAfterItHasBeenCheckedError
    // This ensures the value doesn't change during the initial change detection cycle
    setTimeout(() => {
      this.initializeFooterVisibility();
    }, 0);
  }

  private initializeFooterVisibility(): void {
    // Check if configuration is loaded and theme is available
    if (this._websiteConfiguration.theme_default) {
      this.showFooter = true;
      this._cdr.detectChanges();
    }
  }

  private applyInitialStyles() {
    if (this._websiteConfiguration.theme_default) {
      this.updateThemeColors(this._websiteConfiguration.theme_default);
      this.updateMenuFont();

      // Don't set showFooter here - it's now handled in ngAfterViewInit
      // to prevent ExpressionChangedAfterItHasBeenCheckedError
    }
  }

  private updateThemeColors(theme_default: string) {
    // Only update DOM in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Set the primary theme color
    this.document.documentElement.style.setProperty('--theme-default', theme_default);

    // Calculate derived colors using CSS variables
    const darkColor = this.darkenColor(theme_default, 20);
    const lightColor = this.lightenColor(theme_default, 20);

    this.document.documentElement.style.setProperty('--theme-default2', darkColor);
    this.document.documentElement.style.setProperty('--theme-default4', lightColor);
    this.document.documentElement.style.setProperty('--theme-default6', theme_default);
    this.document.documentElement.style.setProperty('--theme-default7', lightColor);
    this.document.documentElement.style.setProperty('--theme-default3', darkColor);
  }
    
  // Helper function to darken a color
  private darkenColor(color: string, percent: number): string {
      const num = parseInt(color.replace('#', ''), 16),
          amt = Math.round(2.55 * percent),
          R = (num >> 16) - amt,
          G = (num >> 8 & 0x00FF) - amt,
          B = (num & 0x0000FF) - amt;

      return '#' + (
          0x1000000 +
          (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
          (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
          (B < 255 ? (B < 1 ? 0 : B) : 255)
      ).toString(16).slice(1).toUpperCase();
  }

  private lightenColor(color: string, percent: number): string {
      const num = parseInt(color.replace('#', ''), 16),
          amt = Math.round(2.55 * percent),
          R = Math.min(255, (num >> 16) + amt),
          G = Math.min(255, (num >> 8 & 0x00FF) + amt),
          B = Math.min(255, (num & 0x0000FF) + amt);

      return '#' + (
          0x1000000 +
          (R * 0x10000) +
          (G * 0x100) +
          B
      ).toString(16).slice(1).toUpperCase();
  }

  private updateMenuFont() {
    // Only update DOM in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.document.documentElement.style.setProperty('--menu-font-size', `${this._websiteConfiguration.menuFontSize}px`);

    if (this._websiteConfiguration.menuFontColor) {
      this.document.documentElement.style.setProperty('--menu-font-color', this._websiteConfiguration.menuFontColor.colorValue);
    }
  }

  private refreshPage() {
    // Only reload in browser environment
    if (isPlatformBrowser(this.platformId)) {
      window.location.reload();
    }
  }
}