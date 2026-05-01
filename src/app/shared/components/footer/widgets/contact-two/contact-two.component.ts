import { Component } from '@angular/core';
import { WebsiteConfigurationService } from '../../../../services/website-configuration.service';

@Component({
  selector: 'app-contact-two',
  standalone: false,
  templateUrl: './contact-two.component.html',
  styleUrls: ['./contact-two.component.scss']
})
export class ContactTwoComponent {

  footerLogo?: string = '';
  footerLogoSize?: number = 0;
  footerContent?: string = '';

  constructor(private _websiteConfiguration: WebsiteConfigurationService
  ) {
    this.footerLogo = this._websiteConfiguration.footerLogo;     
    this.footerLogoSize = this._websiteConfiguration.footerLogoSize; 
    this.footerContent = this._websiteConfiguration.footerContent; 
  }
}