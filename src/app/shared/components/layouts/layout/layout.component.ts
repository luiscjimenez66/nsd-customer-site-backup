import { Component, Inject, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';

// INTERFACES
import { layout } from '../../../interface/layout';

// SERVICES
import { ApplicationService } from '../../../services/application.service';
import { UnsubscriberService } from '../../../services/unsubscriber.service';
import { TokenStorageService } from '../../../services/token-storage.service';
import { WebsiteConfigurationService } from '../../../services/website-configuration.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent extends UnsubscriberService {
  
  data: layout;
  hostname = '';
  isWebsiteAuthorized = false;
  
  get isConfigurationLoaded() { return this._applicationService && this._applicationService.isConfigurationLoaded; }

  constructor(private _meta: Meta, 
              private _title: Title,
              private _router: Router,
              private renderer: Renderer2, 
              @Inject(DOCUMENT) private document: Document,
              private _applicationService: ApplicationService,
              private _tokenStorageService: TokenStorageService,
              private _websiteConfiguration: WebsiteConfigurationService
  ) {

    super();

    this.hostname = window.location.hostname;
    if (this.hostname.startsWith('www.')) {
      this.hostname = this.hostname.replace(/^www\./, '');
    }

    // this.hostname = 'nstonedesign.com';

    this._title.setTitle('Natural Stone Countertops - Kitchen & Bath | NStoneDesign');
    this._meta.updateTag({ name: 'description', content: 'Discover Marble, Granite & Quartz Countertops for Kitchens & Baths at NStoneDesign in Fuquay-Varina, NC.' });
    this._meta.addTag({ name: 'canonical', href: `https://${this.hostname}/` });

    const params = {
      companyDomain: this.hostname
    }

    this.anotherSubscription = this._applicationService.getInitialConfiguration(params).subscribe({
      next: (setting) => {

        console.log(setting);        

        if (setting.apiKey) {

          if (this._router.url.indexOf("unauthorized") >= 0) {
            this._router.navigate(['/home']);
          }          
          
          this._tokenStorageService.apiKey = setting.apiKey;

          this._websiteConfiguration.theme_default = setting.websiteColor;
          this._websiteConfiguration.showCollections = setting.showCollections;
          this._websiteConfiguration.showProducts = setting.showCollections;
          this._websiteConfiguration.showRemnants = setting.showRemnants;
          this._websiteConfiguration.showRemnantPrices = setting.showRemnantPrices;
          this._websiteConfiguration.showGallery = setting.showGallery;
          this._websiteConfiguration.showEdges = setting.showEdges;
          this._websiteConfiguration.useAreaHierarchy = setting.useAreaHierarchy;
          this._websiteConfiguration.showArticles = setting.showArticles;
          this._websiteConfiguration.showProjects = false;
          this._websiteConfiguration.showVideo = true;
          this._websiteConfiguration.showTestimonial = false;
          this._websiteConfiguration.showProviders = false;
          this._websiteConfiguration.headerLogo = setting.headerLogo;
          this._websiteConfiguration.headerLogoSize = setting.headerLogoSize;
          this._websiteConfiguration.footerLogo = setting.footerLogo;
          this._websiteConfiguration.footerLogoSize = setting.footerLogoSize;
          this._websiteConfiguration.footerContent = setting.footerContent;
          this._websiteConfiguration.menuFontSize = setting.menuFontSize;
          this._websiteConfiguration.menuFontColor = setting.menuFontColor;     
          this._websiteConfiguration.priceListId = setting.priceListId;     

          // Variables para tama�os de fuente
          // $menu-font-size: 11px!default;
          // Variables para colores
          // $menu-font-color: #586167!default;

          if (setting.favicon) {
            this.changeFavicon(setting.favicon);
          }

          this.updateThemeColors(this._websiteConfiguration.theme_default);

          this.updateMenuFont();
          
          this.anotherSubscription = this._applicationService.getCompanyInfo().subscribe({
            next: (companyInformation) => {
              this._applicationService.companyInfo = companyInformation;
      
              this.isWebsiteAuthorized = true;
              this._applicationService.isConfigurationLoaded = true;
            },
            error: () => {
              this._applicationService.isConfigurationLoaded = true;
              this._router.navigate(['/unauthorized']);
            }
          });

        } else {
          this._applicationService.isConfigurationLoaded = true;
          this._router.navigate(['/unauthorized']);
        }

      },
      error: () => {
        this._applicationService.isConfigurationLoaded = true;
        this._router.navigate(['/unauthorized']);
      }
    });
  }

  updateThemeColors(theme_default: string) {
    // Set the primary theme color
    document.documentElement.style.setProperty('--theme-default', theme_default);

    // Calculate derived colors using CSS variables
    const darkColor = this.darkenColor(theme_default, 20);
    const lightColor = this.lightenColor(theme_default, 20);

    document.documentElement.style.setProperty('--theme-default2', darkColor);
    document.documentElement.style.setProperty('--theme-default4', lightColor);
    document.documentElement.style.setProperty('--theme-default6', theme_default);
    document.documentElement.style.setProperty('--theme-default7', lightColor);
    document.documentElement.style.setProperty('--theme-default3', darkColor);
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
  // Helper function to lighten a color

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

  private changeFavicon(iconUrl: string) {
    const link: HTMLLinkElement = this.document.querySelector("link[rel*='icon']") || this.renderer.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'shortcut icon';
    link.href = iconUrl;
    this.renderer.appendChild(this.document.head, link);
  }

  private updateMenuFont() {
    document.documentElement.style.setProperty('--menu-font-size', `${this._websiteConfiguration.menuFontSize}px`);
    
    if (this._websiteConfiguration.menuFontColor) {
      document.documentElement.style.setProperty('--menu-font-color', this._websiteConfiguration.menuFontColor.colorValue);
    }
  }
}