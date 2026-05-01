import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { combineLatest } from 'rxjs';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';
import { Area } from '../../../shared/interface/area.interface';
import { AreaTree } from '../../../shared/interface/area-tree.interface';
import { SubCategory } from '../../../shared/interface/sub-categories.interface';
import { Product } from '../../../shared/interface/product.interface';
import { Edge } from '../../../shared/interface/edge.interface';
import { Backsplash } from '../../../shared/interface/backsplash.interface';
import { Color } from '../../../shared/interface/color.interface';
import { AdvanceFilter } from '../../../shared/interface/filter.interfaces';
import { PropertyService } from '../../../shared/services/property.service';
import { FilterBoxService } from '../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../shared/services/application.service';
import { WebsiteConfigurationService } from '../../../shared/services/website-configuration.service';
import { convertToNumber } from '../../../shared/helper/convert';

// INTERFACES

// SERVICES

@Component({
    selector: 'app-filter-panel-selector',
    standalone: false,
    templateUrl: './filter-panel-selector.component.html',
    styleUrl: './filter-panel-selector.component.scss'
})
export class FilterPanelSelectorComponent extends UnsubscriberService implements OnInit {

    isPageLoaded = false;

    areas: Area[] = [];
    areaTrees: AreaTree[] = [];
    areaTreesParent: AreaTree[] = [];
    areaTreesChild: AreaTree[] = [];
    subCategories: SubCategory[] = [];
    products: Product[] = [];
    edges: Edge[] = [];
    backsplashes: Backsplash[] = [];
    colors: Color[] = [];

    @Input() buttonClass: string = '';

    @Output() searchButton = new EventEmitter<AdvanceFilter>();

    formSearch: FormGroup = new FormGroup({
        areaId: new FormControl(null),
        subAreaId: new FormControl(null),
        subCategoryId: new FormControl(null),
        productId: new FormControl(''),
        edgeId: new FormControl(''),
        backsplashId: new FormControl(''),
        cabinetColorId: new FormControl(''),
        floorColorId: new FormControl(''),
    });

    constructor(private _router: Router,
        private _activatedRoute: ActivatedRoute,
        private _cdr: ChangeDetectorRef,
        public propertyService: PropertyService,
        public filterBoxService: FilterBoxService,
        private _applicationService: ApplicationService,
        private _websiteConfiguration: WebsiteConfigurationService
    ) {
        super();
    }

    ngOnInit(): void {
        // Initially disable productId and floorColorId until data is loaded
        this.formSearch.get('productId')?.disable();
        this.formSearch.get('floorColorId')?.disable();

        this.anotherSubscription = combineLatest([
            this._applicationService.getAreas(),
            this._applicationService.getAreaHierarchies(),
            this._applicationService.getCompositions(),
            this._applicationService.getEdges(),
            this._applicationService.getBacksplash(),
            this._applicationService.getColors(),
        ]).subscribe({
            next: ([areas, areaTrees, subCategories, edges, backsplashes, colors]) => {

                if (this._websiteConfiguration.useAreaHierarchy) {
                    this.areaTrees = areaTrees;
                    this.areaTreesParent = areaTrees.filter(f => f.areaParent == null);
                } else {
                    this.areas = areas;
                }

                this.subCategories = subCategories;
                this.edges = edges;
                this.backsplashes = backsplashes;
                this.colors = colors;

                // Enable/disable floor color based on colors availability
                if (colors.length > 0) {
                    this.formSearch.get('floorColorId')?.enable();
                } else {
                    this.formSearch.get('floorColorId')?.disable();
                }

                this._activatedRoute.queryParams.subscribe(params => {

                    this.formSearch.patchValue({
                        areaId: params['ar'] ? +params['ar'] : null,
                        subCategoryId: params['sub'] ? +params['sub'] : null,
                        productId: params['prod'] ? +params['prod'] : null,
                        edgeId: params['ed'] ? +params['ed'] : null,
                        backsplashId: params['bac'] ? +params['bac'] : null,
                        cabinetColorId: params['cab'] ? +params['cab'] : null,
                        floorColorId: params['flo'] ? +params['flo'] : null
                    });

                    if (this._websiteConfiguration.useAreaHierarchy) {

                        this.formSearch.patchValue({
                            areaId: params['ar'] && params['ar'].length > 0 ? +params['ar'][0] : '',
                            subAreaId: params['ar'] && params['ar'].length == 2 ? +params['ar'][1] : '',
                        });

                        if (this.formSearch.getRawValue().areaId > 0) {
                            const ar = this.areaTrees.find(f => f.areaId == this.formSearch.getRawValue().areaId);

                            if (ar) {
                                if (ar.areaParentId) {
                                    this.formSearch.patchValue({
                                        areaId: ar.areaParentId,
                                        subAreaId: ar.areaId,
                                    });
                                } else {
                                    this.formSearch.patchValue({
                                        areaId: ar.areaId,
                                        subAreaId: '',
                                    });
                                }
                            }
                        }
                    }

                });

                this.isPageLoaded = true;
                this._cdr.markForCheck();
            }
        });
    }

    eventChangeSubCategory(subCategory: SubCategory) {
        this.products = [];
        this.formSearch.get('productId')?.disable();

        if (subCategory) {
            this._applicationService.getMaterials(subCategory.subCategoryId).subscribe({
                next: (products) => {
                    this.products = products;

                    // Enable/disable product control based on products availability
                    if (products.length > 0) {
                        this.formSearch.get('productId')?.enable();
                    } else {
                        this.formSearch.get('productId')?.disable();
                    }
                }
            });
        }
    }

    closeFilter() {
        this.filterBoxService.isOpenFilter = false;
    }

    getAreaTreeChild(areaParentId: number | string) {
        this.formSearch.patchValue({
            subAreaId: ''
        });

        this.areaTreesChild = [];

        if (convertToNumber(areaParentId) > 0) {
            this.areaTreesChild = this.areaTrees.filter(f => f.areaParentId == areaParentId);
        }
    }

    eventSearchButton() {

        const form = this.formSearch.getRawValue();

        let areaIds: number[] = [];

        if (form.areaId > 0) {
            areaIds = [convertToNumber(form.areaId)];
        }

        if (this._websiteConfiguration.useAreaHierarchy) {
            if (form.subAreaId > 0) {
                areaIds = [convertToNumber(form.subAreaId)];
            } else {
                areaIds.push(...this.areaTrees.filter(x => x.areaParentId == form.areaId).map(value => value.areaId));
            }
        }

        const filterSelection: AdvanceFilter = {
            areaIds: areaIds.length > 0 ? areaIds : null,
            subCategoryId: form.subCategoryId ? +form.subCategoryId : null,
            productId: form.productId ? +form.productId : null,
            edgeId: form.edgeId ? +form.edgeId : null,
            backsplashId: form.backsplashId ? +form.backsplashId : null,
            cabinetColorId: form.cabinetColorId ? +form.cabinetColorId : null,
            floorColorId: form.floorColorId ? +form.floorColorId : null
        };

        let params: Params = [];
        if (filterSelection.areaIds && filterSelection.areaIds.length > 0) {
            params['ar'] = filterSelection.areaIds;
        }

        if (filterSelection.subCategoryId && filterSelection.subCategoryId > 0) {
            params['sub'] = filterSelection.subCategoryId;
        }

        if (filterSelection.productId && filterSelection.productId > 0) {
            params['prod'] = filterSelection.productId;
        }

        if (filterSelection.edgeId && filterSelection.edgeId > 0) {
            params['ed'] = filterSelection.edgeId;
        }

        if (filterSelection.backsplashId && filterSelection.backsplashId > 0) {
            params['bac'] = filterSelection.backsplashId;
        }

        if (filterSelection.cabinetColorId && filterSelection.cabinetColorId > 0) {
            params['cab'] = filterSelection.cabinetColorId;
        }

        if (filterSelection.floorColorId && filterSelection.floorColorId > 0) {
            params['flo'] = filterSelection.floorColorId;
        }

        this._router.navigate([], {
            relativeTo: this._activatedRoute,
            queryParams: params,
            skipLocationChange: false
        });

        this.searchButton.emit(filterSelection);
    }

}