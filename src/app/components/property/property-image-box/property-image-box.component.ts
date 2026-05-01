import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Select, Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { latestForRent, propertyDetailsData } from '../../../shared/interface/property';
import { PropertyService } from '../../../shared/services/property.service';
import { imageState } from '../../../shared/store/states/property-images.state';
import { getImages } from '../../../shared/store/actions/property-images.action';

@Component({
  selector: 'app-property-image-box',
  templateUrl: './property-image-box.component.html',
  styleUrls: ['./property-image-box.component.scss'],
})
export class PropertyImageBoxComponent {

  public themeLogo = 'assets/images/logo/4.png';
  public darkHeaderLogo = 'assets/images/logo/9.png';
  public footerLogo = 'assets/images/logo/footer-logo2.png';

  public propertyDetailsData: propertyDetailsData;
  public propertyData: propertyDetailsData;
  public getId: string;
  public imageID:latestForRent[];

  public dataArray = ['about','feature','gallery','video','floor_plan','location'];

  public theme_default3 = '#ff5c41';
  public theme_default4 = '#ff8c41';

  @Select(imageState.images) image$: Observable<latestForRent[]>;

  constructor(private propertyService: PropertyService,private route: ActivatedRoute,private store: Store) {
    this.route.queryParams.subscribe((params) => {
      this.getId = params['id']
    })

    this.store.dispatch(new getImages(this.getId));

    this.image$.subscribe((res) => {
      if(res){
        this.imageID = res
      }
    })
  }

  ngOnInit() {
    document.documentElement.style.setProperty('--theme-default', this.theme_default3);
    document.documentElement.style.setProperty('--theme-default3', this.theme_default3);
    document.documentElement.style.setProperty('--theme-default4', this.theme_default4);

    this.propertyService.propertyDetailsData().subscribe((response) => {
      this.propertyData = response;

      if (Array.isArray(this.dataArray)) {
        if (Array.isArray(response.data)) {
          this.propertyDetailsData = response.data.filter(
            (tabData: { value: string }) =>
              this.dataArray?.includes(tabData.value)
          );
        }
      }
    });
  }

  ngOnDestroy(): void {
    document.documentElement.style.removeProperty('--theme-default');
    document.documentElement.style.removeProperty('--theme-default3');
    document.documentElement.style.removeProperty('--theme-default4');
  }
}
