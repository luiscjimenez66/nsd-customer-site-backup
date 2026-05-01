import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { WebsiteConfigurationService } from '../../shared/services/website-configuration.service';
import { UnsubscriberService } from '../../shared/services/unsubscriber.service';
import { homeSectionSlider } from '../../shared/interface/property';
import { ApplicationService } from '../../shared/services/application.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home extends UnsubscriberService implements OnInit {

  get showCollections() { return this._websiteConfiguration.showCollections; }
  get showArticles() { return this._websiteConfiguration.showArticles; }
  get showProjects() { return this._websiteConfiguration.showProjects; }
  get showVideo() { return this._websiteConfiguration.showVideo; }
  get showTestimonial() { return this._websiteConfiguration.showTestimonial; }
  get showProviders() { return this._websiteConfiguration.showProviders; }

  homeSectionSliderData: homeSectionSlider[] = [];

  constructor(private _applicationService: ApplicationService,
              private _websiteConfiguration: WebsiteConfigurationService,
              private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {

    this.anotherSubscription = this._applicationService.getBanners().subscribe({
      next: (externalWebsitePictures) => {
        if (externalWebsitePictures) {
          this.homeSectionSliderData = externalWebsitePictures.map(item => ({
            id: 0,
            type: '',
            img: item.repositoryFile.url
          }));
          this._cdr.detectChanges();
        }
      },
      error: (err) => console.error('Banner fetch error:', err)
    });

  }

}