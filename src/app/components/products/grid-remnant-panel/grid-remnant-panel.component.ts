import { Component, OnDestroy, OnInit } from '@angular/core';
import { Lightbox } from 'ng-gallery/lightbox';
import { map, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';

// INTERFACES
import { Remnant, RemnantPicture } from 'src/app/shared/interface/remnant.interface';
import { AdvancedFilterRemnant } from 'src/app/shared/interface/filter-remnant.interface';

// SERVICES
import { FilterBoxService } from '../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../shared/services/application.service';
import { PropertyBoxGridService } from '../../../shared/services/property-box-grid.service';
import { WebsiteConfigurationService } from 'src/app/shared/services/website-configuration.service';

@Component({
  selector: 'app-grid-remnant-panel',
  templateUrl: './grid-remnant-panel.component.html',
  styleUrl: './grid-remnant-panel.component.scss'
})
export class GridRemnantPanelComponent implements OnInit, OnDestroy{
  pageSize = 15;
  currentPage = 1;
  totalRowCount = 0;
  tagClass: string = 'color-2';
  infiniteScrollDisabled = true;

  //  COLUMNS
  type: string = 'grid-3';
  listView: boolean = false;
  col_lg_6: boolean = false;
  col_md_6: boolean = false;
  col_lg_4: boolean = false;
  col_xxl_3: boolean = false;
  col_xl_6: boolean = false;
  col_6: boolean = false;
  col_xl_12: boolean = false;
  col_xl_4: boolean = false;
  col_md_12: boolean = false;

  filterSubscription: Subscription;
  advancedFilterRemnant: AdvancedFilterRemnant | null;

  items: GalleryItem[];
  remnants: Remnant[] = [];
  showRemnantPrices = false;

  constructor(public _gallery: Gallery,
              private _lightbox: Lightbox,
              private _activatedRoute: ActivatedRoute,
              public _filterBoxService: FilterBoxService,
              private _applicationService: ApplicationService,
              private _propertyBoxGridService: PropertyBoxGridService,
              private _websiteConfiguration: WebsiteConfigurationService,
  ) { }

  ngOnInit() {

    this.filterSubscription = this._filterBoxService.filterCriteria$.subscribe(advancedFilterRemnant => {

      if (advancedFilterRemnant) {
        this.advancedFilterRemnant = advancedFilterRemnant;
      } else {
        this._activatedRoute.queryParams.subscribe((params) => {
          this.advancedFilterRemnant = {
            subCategoryId: params['subc'] ? +params['subc'] : null,
            productId: params['prod'] ? +params['prod'] : null
          }
        });
      }

      this.infiniteScrollDisabled = false;
      this.loadRemnants();
    });
    
    this.showRemnantPrices = this._websiteConfiguration.showRemnantPrices;

    if (this.type == 'grid-2') {
      this._propertyBoxGridService.col_md_6 = true;
      this._propertyBoxGridService.col_xl_4 = false;
    }

    if (this.type == 'grid-3') {
      this._propertyBoxGridService.col_xl_4 = true;
      this._propertyBoxGridService.col_md_6 = true;
    }

    if (this.type == 'map') {
      this._propertyBoxGridService.col_md_6 = true;
      this._propertyBoxGridService.col_lg_6 = true;
    }

    if (this.type == 'list') {
      this._propertyBoxGridService.listView = true;
      this._propertyBoxGridService.col_xl_12 = true;
      this._propertyBoxGridService.col_md_6 = false;
    }
  }

  ngOnDestroy(): void {
    this._propertyBoxGridService.listView = false;
    this._propertyBoxGridService.col_lg_6 = false;
    this._propertyBoxGridService.col_md_6 = false;
    this._propertyBoxGridService.col_lg_4 = false;
    this._propertyBoxGridService.col_xxl_3 = false;
    this._propertyBoxGridService.col_6 = false;
    this._propertyBoxGridService.col_xl_12 = false;
    this._propertyBoxGridService.col_xl_4 = false;
    this._propertyBoxGridService.col_xl_6 = false;

    if (this.filterSubscription) {
      this.filterSubscription.unsubscribe();
      this._filterBoxService.setFilterCriteria(null);
    }
  }

  openLightboxForAllImages(pictures: RemnantPicture[]) {
    this.items = pictures.map(item => new ImageItem({ src: item.url, thumb: item.url }));

    const lightboxRef = this._gallery.ref('lightbox');

    lightboxRef.setConfig({
      imageSize: ImageSize.Cover,
      thumbPosition: ThumbnailsPosition.Top,
    });

    this._lightbox.open()
    lightboxRef.load(this.items)
  }

  onScroll() {
    this.filterSubscription = this._filterBoxService.filterCriteria$.subscribe(advancedFilterRemnant => {
      
      if (advancedFilterRemnant) {
        this.advancedFilterRemnant = advancedFilterRemnant;
      }

      this.currentPage++;
      this.infiniteScrollDisabled = true;
      this.getRemnantsGrid().subscribe({
        next: (response) => {
          this.remnants.push(...response);
        }
      });
    });

  }

  private loadRemnants() {
    this.currentPage = 1;
    this.remnants = [];
    this.infiniteScrollDisabled = true;
    this.getRemnantsGrid().subscribe({
      next: (response) => {
        this.remnants = response;
      }
    });
  }

  getFirstLetters(input: string): string {
      if (!input || typeof input !== 'string') {
        return '';
      }
      
      return input
        .split(/\s+/)
        .filter(word => word.length > 0)
        .map(word => word.charAt(0).toUpperCase())
        .join('');
  }

  private getRemnantsGrid() {
    
    const params = {
      SubCategoryId: this.advancedFilterRemnant && this.advancedFilterRemnant.subCategoryId ? this.advancedFilterRemnant.subCategoryId : 0,
      ProductId: this.advancedFilterRemnant && this.advancedFilterRemnant.productId ? this.advancedFilterRemnant.productId : 0,
      currentPage: this.currentPage.toString(),
      pageSize: this.pageSize.toString(),
      PriceListId: this._websiteConfiguration.showRemnantPrices ? (this._websiteConfiguration.priceListId ?? 0) : 0,
      Length: this.advancedFilterRemnant && this.advancedFilterRemnant.minLengthValue ? this.advancedFilterRemnant.minLengthValue : 0,
      Width: this.advancedFilterRemnant && this.advancedFilterRemnant.minWidthValue ? this.advancedFilterRemnant.minWidthValue : 0,
    }

    return this._applicationService.getRemnantsGrid(params)
      .pipe(map(
        data => {
          this.currentPage = data.currentPage;
          this.pageSize = data.pageSize;
          this.totalRowCount = data.totalRowCount;
          
          if (this.totalRowCount > (this.remnants.length + data.results.length)) {
            this.infiniteScrollDisabled = false;
          }

          return data.results;
        }
      ));
  }

  ngDoCheck() {
    this.listView = this._propertyBoxGridService.listView;
    this.col_lg_6 = this._propertyBoxGridService.col_lg_6;
    this.col_md_6 = this._propertyBoxGridService.col_md_6;
    this.col_lg_4 = this._propertyBoxGridService.col_lg_4;
    this.col_xl_4 = this._propertyBoxGridService.col_xl_4;
    this.col_xxl_3 = this._propertyBoxGridService.col_xxl_3;
    this.col_6 = this._propertyBoxGridService.col_6;
    this.col_xl_12 = this._propertyBoxGridService.col_xl_12;
    this.col_xl_6 = this._propertyBoxGridService.col_xl_6;
  }

}
