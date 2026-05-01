import { Component } from '@angular/core';

// INTERFACES
import { homeSectionSlider } from '../../../shared/interface/general.interface';
import { ApplicationService } from '../../../shared/services/application.service';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-slider-home',
  templateUrl: './slider-home.component.html',
  styleUrl: './slider-home.component.scss'
})
export class SliderHomeComponent extends UnsubscriberService {
    
    homeSectionSliderData: homeSectionSlider[] = [];
    
    Options = {
        items: 1,
        loop: true,
        nav: true,
        dots: false,
        navText: [
            "<i class='fa fa-arrow-left'></i>",
            "<i class='fa fa-arrow-right'></i>",
        ],
    };

    constructor(private _applicationService: ApplicationService
    ) {
        super();
        this.anotherSubscription = this._applicationService.getBanners().subscribe({
            next: (externalWebsitePictures) => {
                if (externalWebsitePictures) {
                    externalWebsitePictures.forEach(item => {                        
                        this.homeSectionSliderData.push({ img: item.repositoryFile.url });
                    });
                }
            }
        });
    }
}