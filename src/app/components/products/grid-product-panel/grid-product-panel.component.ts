import { Component, OnDestroy, OnInit } from '@angular/core';
import { map, Subscription } from 'rxjs';
import { Lightbox } from 'ng-gallery/lightbox';
import { ActivatedRoute } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';


// INTERFACES
import { AdvanceFilter } from '../../../shared/interface/filter.interfaces';
import { ProductPicture, Product } from '../../../shared/interface/product.interface';

// SERVICES
import { FilterBoxService } from '../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../shared/services/application.service';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';
import { PropertyBoxGridService } from '../../../shared/services/property-box-grid.service';

@Component({
  selector: 'app-grid-product-panel',
  templateUrl: './grid-product-panel.component.html',
  styleUrl: './grid-product-panel.component.scss'
})
export class GridProductPanelComponent extends UnsubscriberService implements OnInit, OnDestroy {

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
  advanceFilter: AdvanceFilter | null;

  items: GalleryItem[];
  products: Product[] = [];

  constructor(public _gallery: Gallery,
              private _lightbox: Lightbox,
              private _activatedRoute: ActivatedRoute,
              public _filterBoxService: FilterBoxService,
              private _applicationService: ApplicationService,
              private _propertyBoxGridService: PropertyBoxGridService
  ) { 
    super();
  }

  ngOnInit() {

    this.filterSubscription = this._filterBoxService.filterCriteria$.subscribe(advanceFilter => {

      if (advanceFilter) {
          this.advanceFilter = advanceFilter;
      } else {
        this._activatedRoute.queryParams.subscribe((params) => {
          this.advanceFilter = {
            subCategoryId: params['subc'] ? +params['subc'] : null,
            productId: params['prod'] ? +params['prod'] : null
          }
        });
      }

      this.infiniteScrollDisabled = false;
      this.loadProducts();
    });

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

  openLightboxForAllImages(pictures: ProductPicture[]) {
    this.items = pictures.map(item => new ImageItem({ src: item.url, thumb: item.url }));

    const lightboxRef = this._gallery.ref('lightbox');

      lightboxRef.setConfig({
          imageSize: ImageSize.Contain,  
          thumbPosition: ThumbnailsPosition.Top
      });

    this._lightbox.open();
    lightboxRef.load(this.items);
  }

  onScroll() {
    this.currentPage++;
    this.infiniteScrollDisabled = true;
    this.anotherSubscription = this.getProducts().subscribe({
    next: (response) => {
        this.products.push(...response);
      }
    });
  }

  private loadProducts() {
    this.currentPage = 1;
    this.products = [];
    this.infiniteScrollDisabled = true;
    this.anotherSubscription = this.getProducts().subscribe({
    next: (response) => {
        this.products = response;
      }
    });
  }

  private getProducts() {
    const params = {
      SubCategoryId: this.advanceFilter && this.advanceFilter.subCategoryId ? this.advanceFilter.subCategoryId : 0,
      ProductId: this.advanceFilter && this.advanceFilter.productId ? this.advanceFilter.productId : 0,
      currentPage: this.currentPage.toString(),
      pageSize: this.pageSize.toString()
    }

    return this._applicationService.getProducts(params)
    .pipe(map(
      data => {
        this.currentPage = data.currentPage;
        this.pageSize = data.pageSize;
        this.totalRowCount = data.totalRowCount;

        if (this.totalRowCount > (this.products.length + data.results.length)) {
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