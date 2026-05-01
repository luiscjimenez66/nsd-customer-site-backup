import { Component, HostListener } from '@angular/core';
import { ApplicationService } from '../../services/application.service';
import { WebsiteConfigurationService } from '../../services/website-configuration.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {

  headerLogo = '';
  headerLogoSize = 0;
  branchOfficeName = ''
  branchOfficePhoneNumber = ''
  facebookLink: string | undefined = undefined;
  instagramLink: string | undefined = undefined;
  youtubeLink: string | undefined = undefined;
  headerFixed: boolean = false;



  constructor(private _applicationService: ApplicationService,
              private _websiteConfiguration: WebsiteConfigurationService
  ) {
    this.headerLogo = this._websiteConfiguration.headerLogo;
    this.headerLogoSize = this._websiteConfiguration.headerLogoSize;
    this.facebookLink = this._applicationService.companyInfo.mainBranchOffice?.facebook;
    this.instagramLink = this._applicationService.companyInfo.mainBranchOffice?.instagram;
    this.youtubeLink = this._applicationService.companyInfo.mainBranchOffice?.video;

    if (this._applicationService.companyInfo.mainBranchOffice) {
      this.branchOfficePhoneNumber = this._applicationService.companyInfo.mainBranchOffice.phoneNumber;
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    let number = window.pageYOffset || 0;
    if (number > 400) {
      this.headerFixed = true;
    } else {
      this.headerFixed = false;
    }
  }
}