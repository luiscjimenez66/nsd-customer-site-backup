import { Component, HostListener, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApplicationService } from '../../services/application.service';
import { WebsiteConfigurationService } from '../../services/website-configuration.service';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {

  headerLogo?: string;
  headerLogoSize?: number;
  branchOfficeName = ''
  branchOfficePhoneNumber = ''
  facebookLink: string | undefined = undefined;
  instagramLink: string | undefined = undefined;
  youtubeLink: string | undefined = undefined;
  headerFixed: boolean = false;

  private platformId = inject(PLATFORM_ID);

  constructor(private _applicationService: ApplicationService,
              private _websiteConfiguration: WebsiteConfigurationService
  ) {
    this.headerLogo = this._websiteConfiguration.headerLogo;
    this.headerLogoSize = this._websiteConfiguration.headerLogoSize;
    this.facebookLink = this._applicationService.companyInfo?.mainBranchOffice?.facebook;
    this.instagramLink = this._applicationService.companyInfo?.mainBranchOffice?.instagram;
    this.youtubeLink = this._applicationService.companyInfo?.mainBranchOffice?.video;

    if (this._applicationService.companyInfo?.mainBranchOffice) {
      this.branchOfficePhoneNumber = this._applicationService.companyInfo.mainBranchOffice.phoneNumber;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Only run in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    let number = window.pageYOffset || 0;
    if (number > 400) {
      this.headerFixed = true;
    } else {
      this.headerFixed = false;
    }
  }
}