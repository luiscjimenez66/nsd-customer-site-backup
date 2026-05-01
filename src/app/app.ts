import { Component, inject, OnInit, PLATFORM_ID, Renderer2 } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { provideNgxMask } from 'ngx-mask';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT } from '@angular/common';
import { NgxsModule } from '@ngxs/store';

// SERVICES
import { getHostname } from './shared/providers/hostname.provider';
import { ApplicationService } from './shared/services/application.service';
import { WebsiteConfigurationService } from './shared/services/website-configuration.service';

// INTERFACES
import { SharedModule } from './shared/shared.module';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    CommonModule,
    SharedModule,
    NgxsModule
  ],
  providers: [
    provideNgxMask()
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  get isConfigurationLoaded() { return this._applicationService && this._applicationService.isConfigurationLoaded }

  private _meta = inject(Meta);
  private _title = inject(Title);
  private _router = inject(Router);
  private renderer = inject(Renderer2);
  private document = inject(DOCUMENT);
  private _applicationService = inject(ApplicationService);
  private platformId = inject(PLATFORM_ID);
  private _websiteConfiguration = inject(WebsiteConfigurationService);

  private get hostname(): string {
    return getHostname(this.platformId);
  }

  ngOnInit() {
    // Configuration is already loaded by APP_INITIALIZER
    // Now just set up meta tags and favicon

    if (!this._applicationService.isConfigurationLoaded) {
      // If config failed to load, redirect to unauthorized
      this._router.navigate(['/unauthorized']);
      return;
    }

    // Set meta tags using company information
    this.setMetaTags();

    // Set favicon if available (browser only)
    if (isPlatformBrowser(this.platformId) && this._websiteConfiguration.footerLogo) {
      this.changeFavicon(this._websiteConfiguration.footerLogo);
    }
  }

  private setMetaTags() {
    const companyInfo = this._applicationService.companyInfo;
    const companyName = companyInfo?.companyName || 'NStoneDesign';
    const mainBranch = companyInfo?.mainBranchOffice;

    // Set title
    this._title.setTitle(`${companyName} - Natural Stone Countertops`);

    // Set description
    let description = `Discover Marble, Granite & Quartz Countertops for Kitchens & Baths at ${companyName}`;
    if (mainBranch?.address) {
      description += ` in ${mainBranch.address.city}, ${mainBranch.address.state}`;
    }
    this._meta.updateTag({ name: 'description', content: description });

    // Set canonical URL (fixed: use rel instead of name)
    this._meta.updateTag({ rel: 'canonical', href: `https://${this.hostname}/` });

    // Open Graph tags
    this._meta.updateTag({ property: 'og:title', content: `${companyName} - Natural Stone Countertops` });
    this._meta.updateTag({ property: 'og:description', content: description });
    this._meta.updateTag({ property: 'og:url', content: `https://${this.hostname}/` });
    this._meta.updateTag({ property: 'og:type', content: 'website' });

    // Twitter Card tags
    this._meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this._meta.updateTag({ name: 'twitter:title', content: `${companyName} - Natural Stone Countertops` });
    this._meta.updateTag({ name: 'twitter:description', content: description });
  }

  private changeFavicon(iconUrl: string) {
    const link: HTMLLinkElement = this.document.querySelector("link[rel*='icon']") || this.renderer.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'shortcut icon';
    link.href = iconUrl;
    this.renderer.appendChild(this.document.head, link);
  }
}