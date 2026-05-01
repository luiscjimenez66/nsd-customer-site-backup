import { Component } from '@angular/core';
import { pagination } from '../../../../shared/interface/property';
import { PropertyBoxGridService } from '../../../../shared/services/property-box-grid.service';

@Component({
  selector: 'app-list-view-video',
  templateUrl: './list-view-video.component.html',
  styleUrls: ['./list-view-video.component.scss'],
})
export class ListViewVideoComponent {

  public themeLogo = 'assets/images/logo/2.png';
  public footerLogo = 'assets/images/logo/footer-logo2.png';
  public bgImage = 'assets/images/inner-background.jpg';
  public title = 'Thumbnail Video';
  public parent = 'Listing';
  public child = 'Thumbnail Video';

  public listView: boolean = false;
  public paginationData: pagination;
  public totalProperty: number;
  public filterValue : string;

  public theme_default3 = '#ff5c41';
  public theme_default4 = '#ff8c41';

  constructor(
    private propertyBoxGridService: PropertyBoxGridService
  ) {}
  ngOnInit() {
    document.documentElement.style.setProperty( '--theme-default', this.theme_default3);
    document.documentElement.style.setProperty( '--theme-default3',this.theme_default3);
    document.documentElement.style.setProperty('--theme-default4', this.theme_default4);
  }

  ngOnDestroy(): void {
    document.documentElement.style.removeProperty('--theme-default');
    document.documentElement.style.removeProperty('--theme-default3');
    document.documentElement.style.removeProperty('--theme-default4');
  }

  ngDoCheck() {
    this.listView = this.propertyBoxGridService.listView;
  }

  receivePropertyTotalData(value: number) {
    this.totalProperty = value;
  }

  getPaginationData(pagination: pagination) {
    this.paginationData = pagination;
  }

  sortFilter(value: string) {
    this.filterValue = value
  }
}
