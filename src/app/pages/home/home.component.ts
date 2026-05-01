import { Component } from '@angular/core';
import { WebsiteConfigurationService } from '../../shared/services/website-configuration.service';

@Component({
    selector: 'app-home',
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.scss']
})
export class HomeComponent  {    
    get showCollections() { return this._websiteConfiguration.showCollections; }
    get showArticles() { return this._websiteConfiguration.showArticles; }
    get showProjects() { return this._websiteConfiguration.showProjects; }
    get showVideo() { return this._websiteConfiguration.showVideo; }
    get showTestimonial() { return this._websiteConfiguration.showTestimonial; }
    get showProviders() { return this._websiteConfiguration.showProviders; }

    constructor(private _websiteConfiguration: WebsiteConfigurationService) { }
}