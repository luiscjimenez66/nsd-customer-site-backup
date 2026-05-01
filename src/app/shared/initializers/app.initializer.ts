import { inject, PLATFORM_ID } from '@angular/core';
import { ApplicationService } from '../services/application.service';
import { TokenStorageService } from '../services/token-storage.service';
import { WebsiteConfigurationService } from '../services/website-configuration.service';
import { getHostname } from '../providers/hostname.provider';
import { firstValueFrom } from 'rxjs';

export function initializeApp() {

  const applicationService = inject(ApplicationService);
  const tokenStorageService = inject(TokenStorageService);
  const websiteConfigurationService = inject(WebsiteConfigurationService);
  const platformId = inject(PLATFORM_ID);

  return async () => {
    try {
      // Get hostname from current context
      const hostname = getHostname(platformId);

      // Load configuration and wait for it to complete
      const setting = await firstValueFrom(
        applicationService.getInitialConfiguration({ companyDomain: hostname })
      );

      if (setting.apiKey) {
        // Store API key
        tokenStorageService.apiKey = setting.apiKey;

        // Set website configuration
        websiteConfigurationService.theme_default = setting.websiteColor;
        websiteConfigurationService.showCollections = setting.showCollections;
        websiteConfigurationService.showProducts = setting.showCollections;
        websiteConfigurationService.showRemnants = setting.showRemnants;
        websiteConfigurationService.showRemnantPrices = setting.showRemnantPrices;
        websiteConfigurationService.showGallery = setting.showGallery;
        websiteConfigurationService.showEdges = setting.showEdges;
        websiteConfigurationService.useAreaHierarchy = setting.useAreaHierarchy;
        websiteConfigurationService.showArticles = setting.showArticles;
        websiteConfigurationService.showProjects = false;
        websiteConfigurationService.showVideo = true;
        websiteConfigurationService.showTestimonial = false;
        websiteConfigurationService.showProviders = false;
        websiteConfigurationService.headerLogo = setting.headerLogo;
        websiteConfigurationService.headerLogoSize = setting.headerLogoSize;
        websiteConfigurationService.footerLogo = setting.footerLogo;
        websiteConfigurationService.footerLogoSize = setting.footerLogoSize;
        websiteConfigurationService.footerContent = setting.footerContent;
        websiteConfigurationService.menuFontSize = setting.menuFontSize;
        websiteConfigurationService.menuFontColor = setting.menuFontColor;
        websiteConfigurationService.priceListId = setting.priceListId;

        // Store company info
        applicationService.companyInfo = setting.companyInformation;
        applicationService.isConfigurationLoaded = true;
      } else {
        applicationService.isConfigurationLoaded = true;
        throw new Error('No API key received');
      }
    } catch (error) {
      console.error('Failed to load initial configuration:', error);
      applicationService.isConfigurationLoaded = true;
      // Allow app to continue even if config fails
    }
  };
}
