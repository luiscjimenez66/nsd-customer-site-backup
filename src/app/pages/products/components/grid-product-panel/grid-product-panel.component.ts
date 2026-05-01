import { Component, OnDestroy, OnInit } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable, Subscription } from 'rxjs';
import { Lightbox } from 'ng-gallery/lightbox';
import { ActivatedRoute } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';


// INTERFACES
import { AdvanceFilter } from '../../../../shared/interface/filter.interfaces';
import { ProductPicture, Product } from '../../../../shared/interface/product.interface';

// SERVICES
import { FilterBoxService } from '../../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../../shared/services/application.service';
import { UnsubscriberService } from '../../../../shared/services/unsubscriber.service';
import { PropertyBoxGridService } from '../../../../shared/services/property-box-grid.service';

@Component({
  selector: 'app-grid-product-panel',
  standalone: false,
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

  filterSubscription?: Subscription;
  advanceFilter: AdvanceFilter | null = null;

  items: GalleryItem[] = [];

  // Use BehaviorSubject to manage products state
  private productsSubject = new BehaviorSubject<Product[]>([]);
  products$: Observable<Product[]> = this.productsSubject.asObservable();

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

    this.filterSubscription = combineLatest([
      this._filterBoxService.filterCriteria$,
      this._activatedRoute.queryParams
    ]).subscribe(([filterCriteria, queryParams]) => {

      // Use filterCriteria if available, otherwise fall back to queryParams
      if (filterCriteria) {
        this.advanceFilter = filterCriteria;
      } else {
        this.advanceFilter = {
          subCategoryId: queryParams['subc'] ? +queryParams['subc'] : null,
          productId: queryParams['prod'] ? +queryParams['prod'] : null
        };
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

    // Load items first, then open
    lightboxRef.load(this.items);
    this._lightbox.open();
  }

  onScroll() {
    this.currentPage++;
    this.infiniteScrollDisabled = true;
    this.anotherSubscription = this.getProducts().subscribe({
      next: (response) => {
        // Get current products and append new ones
        const currentProducts = this.productsSubject.value;
        this.productsSubject.next([...currentProducts, ...response]);
      }
    });
  }

  private loadProducts() {
    this.currentPage = 1;
    this.productsSubject.next([]);
    this.infiniteScrollDisabled = true;
    this.anotherSubscription = this.getProducts().subscribe({
      next: (response) => {
        this.productsSubject.next(response);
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

        if (this.totalRowCount > (this.productsSubject.value.length + data.results.length)) {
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