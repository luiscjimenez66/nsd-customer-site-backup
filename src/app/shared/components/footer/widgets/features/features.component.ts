import { Component } from '@angular/core';
import { WebsiteConfigurationService } from '../../../../services/website-configuration.service';

@Component({
  selector: 'app-features',
  standalone: false,
  templateUrl: './features.component.html',
  styleUrls: ['./features.component.scss'],
})

export class FeaturesComponent {

  public isFeatureData: boolean = false;

  featuresFooterData: any = [
    // {
    //     title : 'Services',
    //     path : '/page/other-pages/services',
    // }
  ]

  constructor(private _websiteConfiguration: WebsiteConfigurationService
  ) {

    if (this._websiteConfiguration.showProducts) {
      this.featuresFooterData.push({
        title: 'Products',
        path : 'products'
      });
    }

    if (this._websiteConfiguration.showCollections) {
      this.featuresFooterData.push({
        title: 'Collections',
        path : 'collections'
      });
    }

    if (this._websiteConfiguration.showRemnants) {
      this.featuresFooterData.push({
        title: 'Remnants',
        path : 'remnants'
      });
    }

    if (this._websiteConfiguration.showEdges) {
      this.featuresFooterData.push({
        title: 'Edges',
        path : 'edges'
      });
    }

    if (this._websiteConfiguration.showGallery) {
      this.featuresFooterData.push({
        title: 'Gallery',
        path : 'gallery'
      });
    }
    
  }

  openFeature() {
    this.isFeatureData = !this.isFeatureData;
  }
}