import { Component, OnDestroy, OnInit } from '@angular/core';
import { Lightbox } from 'ng-gallery/lightbox';
import { BehaviorSubject, combineLatest, map, Observable, Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';

// INTERFACES
import { AdvanceFilter } from '../../../../shared/interface/filter.interfaces';
import { MaterialInventory, MaterialInventoryPicture } from '../../../../shared/interface/material-Inventory.interface';

// SERVICES
import { FilterBoxService } from '../../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../../shared/services/application.service';
import { PropertyBoxGridService } from '../../../../shared/services/property-box-grid.service';
import { WebsiteConfigurationService } from '../../../../shared/services/website-configuration.service';

@Component({
  selector: 'app-grid-collection-panel',
  standalone: false,
  templateUrl: './grid-collection-panel.component.html',
  styleUrl: './grid-collection-panel.component.scss'
})
export class GridCollectionPanelComponent implements OnInit, OnDestroy {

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

    // Use BehaviorSubject to manage materialInventories state
    private materialInventoriesSubject = new BehaviorSubject<MaterialInventory[]>([]);
    materialInventories$: Observable<MaterialInventory[]> = this.materialInventoriesSubject.asObservable();

    constructor(public _gallery: Gallery,
                private _lightbox: Lightbox,
                private _activatedRoute: ActivatedRoute,
                public _filterBoxService: FilterBoxService,
                private _applicationService: ApplicationService,
                private _propertyBoxGridService: PropertyBoxGridService,
                private _websiteConfiguration: WebsiteConfigurationService
    ) { }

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
            this.loadMaterialInventories();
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

    openLightboxForAllImages(pictures: MaterialInventoryPicture[]) {
        this.items = pictures.map(item => new ImageItem({ src: item.url, thumb: item.url }));

        const lightboxRef = this._gallery.ref('lightbox');

        lightboxRef.setConfig({
            imageSize: ImageSize.Cover,
            thumbPosition: ThumbnailsPosition.Top,
        });

        lightboxRef.load(this.items)
        this._lightbox.open()
    }

    onScroll() {
        this.currentPage++;
        this.infiniteScrollDisabled = true;
        this.getMaterialInventories().subscribe({
            next: (response) => {
                // Get current materialInventories and append new ones
                const current = this.materialInventoriesSubject.value;
                this.materialInventoriesSubject.next([...current, ...response]);
            }
        });
    }

    private loadMaterialInventories() {
        this.currentPage = 1;
        this.materialInventoriesSubject.next([]);
        this.infiniteScrollDisabled = true;
        this.getMaterialInventories().subscribe({
            next: (response) => {
                this.materialInventoriesSubject.next(response);
            }
        });
    }

    private getMaterialInventories() {

        const params = {
            SubCategoryId: this.advanceFilter && this.advanceFilter.subCategoryId ? this.advanceFilter.subCategoryId : 0,
            ProductId: this.advanceFilter && this.advanceFilter.productId ? this.advanceFilter.productId : 0,
            currentPage: this.currentPage.toString(),
            pageSize: this.pageSize.toString(),
            Length: this.advanceFilter && this.advanceFilter.minLengthValue ? this.advanceFilter.minLengthValue : 0, 
            Width: this.advanceFilter && this.advanceFilter.minWidthValue ? this.advanceFilter.minWidthValue : 0,
            PriceListId: this._websiteConfiguration.priceListId ?? 0,
            StartPrice: this.advanceFilter && this.advanceFilter.startPrice ? this.advanceFilter.startPrice : 0,
            EndPrice: this.advanceFilter && this.advanceFilter.endPrice ? this.advanceFilter.endPrice : 0,
        }

        return this._applicationService.getMaterialInventories(params)
        .pipe(map(
            (data) => {
                this.currentPage = data.currentPage;
                this.pageSize = data.pageSize;
                this.totalRowCount = data.totalRowCount;

                if (this.totalRowCount > (this.materialInventoriesSubject.value.length + data.results.length)) {
                    this.infiniteScrollDisabled = false;
                }

                return data.results;
            }
        ));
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






    

    // tag: string
    removeTag() {
        // this.category = this.category.filter((category: string) => category != tag);
        // this.status = this.status.filter((status: string) => status != tag);
        // this.rooms = this.rooms.filter((room: string) => room != tag);
        // this.beds = this.beds.filter((bed: string) => bed != tag);
        // this.bath = this.bath.filter((bath: string) => bath != tag);
        // this.agency = this.agency.filter((agency: string) => agency != tag);

        // let params = {
        //     category: this.category.length ? this.category.join(',') : null,
        //     status: this.status.length ? this.status.join(',') : null,
        //     room: this.rooms.length ? this.rooms.join(',') : null,
        //     bed: this.beds.length ? this.beds.join(',') : null,
        //     bath: this.bath.length ? this.bath.join(',') : null,
        //     agency: this.agency.length ? this.agency.join(',') : null,
        // };

        // this.router.navigate([], {
        //     relativeTo: this.route,
        //     queryParams: params,
        //     queryParamsHandling: 'merge',
        //     skipLocationChange: false,
        // });
    }
    removePrice() {
        // this.price = '';

        // let params = {
        //     minPrice: null,
        //     maxPrice: null,
        // };

        // this.router.navigate([], {
        //     relativeTo: this.route,
        //     queryParams: params,
        //     queryParamsHandling: 'merge',
        //     skipLocationChange: false,
        // });
    }

    removeArea() {
        // this.area = '';

        // let params = {
        //     minArea: null,
        //     maxArea: null,
        // };

        // this.router.navigate([], {
        //     relativeTo: this.route,
        //     queryParams: params,
        //     queryParamsHandling: 'merge',
        //     skipLocationChange: false,
        // });
    }
}