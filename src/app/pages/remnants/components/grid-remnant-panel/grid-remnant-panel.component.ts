import { Component, OnDestroy, OnInit } from '@angular/core';
import { Lightbox } from 'ng-gallery/lightbox';
import { BehaviorSubject, combineLatest, map, Observable, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';

// INTERFACES
import { Remnant, RemnantPicture } from '../../../../shared/interface/remnant.interface';
import { AdvancedFilterRemnant } from '../../../../shared/interface/filter-remnant.interface';

// SERVICES
import { FilterBoxService } from '../../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../../shared/services/application.service';
import { PropertyBoxGridService } from '../../../../shared/services/property-box-grid.service';
import { WebsiteConfigurationService } from '../../../../shared/services/website-configuration.service';
import { UnsubscriberService } from '../../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-grid-remnant-panel',
  standalone: false,
  templateUrl: './grid-remnant-panel.component.html',
  styleUrl: './grid-remnant-panel.component.scss'
})
export class GridRemnantPanelComponent extends UnsubscriberService implements OnInit, OnDestroy {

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

  filterSubscription?: Subscription;
  advancedFilterRemnant: AdvancedFilterRemnant | null = null;

  showRemnantPrices: boolean | undefined = false;
  items: GalleryItem[] = [];

  // Use BehaviorSubject to manage remnants state
  private remnantsSubject = new BehaviorSubject<Remnant[]>([]);
  remnants$: Observable<Remnant[]> = this.remnantsSubject.asObservable();

  constructor(public _gallery: Gallery,
              private _lightbox: Lightbox,
              private _activatedRoute: ActivatedRoute,
              public _filterBoxService: FilterBoxService,
              private _applicationService: ApplicationService,
              private _propertyBoxGridService: PropertyBoxGridService,
              private _websiteConfiguration: WebsiteConfigurationService,
  ) { 
    super();
  }

  ngOnInit() {

    this.anotherSubscription = this.filterSubscription = combineLatest([
      this._filterBoxService.filterCriteria$,
      this._activatedRoute.queryParams
    ]).subscribe(([filterCriteria, queryParams]) => {

      // Use filterCriteria if available, otherwise fall back to queryParams
      if (filterCriteria) {
        this.advancedFilterRemnant = filterCriteria;
      } else {
        this.advancedFilterRemnant = {
          subCategoryId: queryParams['subc'] ? +queryParams['subc'] : null,
          productId: queryParams['prod'] ? +queryParams['prod'] : null
        };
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

  override ngOnDestroy(): void {

    super.ngOnDestroy();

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

    lightboxRef.load(this.items)
    this._lightbox.open();
  }

  onScroll() {
    this.currentPage++;
    this.infiniteScrollDisabled = true;
    this.getRemnantsGrid().subscribe({
      next: (response) => {
        // Get current remnants and append new ones
        const current = this.remnantsSubject.value;
        this.remnantsSubject.next([...current, ...response]);
      }
    });
  }

  private loadRemnants() {
    this.currentPage = 1;
    this.remnantsSubject.next([]);
    this.infiniteScrollDisabled = true;
    this.getRemnantsGrid().subscribe({
      next: (response) => {
        this.remnantsSubject.next(response);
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

          if (this.totalRowCount > (this.remnantsSubject.value.length + data.results.length)) {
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
