import { Component, OnDestroy, OnInit } from '@angular/core';
import { BehaviorSubject, Observable, Subscription } from 'rxjs';
import { Lightbox } from 'ng-gallery/lightbox';
import { Router } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';


// INTERFACES
import { Edge } from '../../../../shared/interface/edge.interface';
import { Product } from '../../../../shared/interface/product.interface';
import { AdvancedFilterEdge } from '../../../../shared/interface/filter-edge.interface';
import { RepositoryFile } from '../../../../shared/interface/repository-file-interface';

// SERVICES
import { FilterBoxService } from '../../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../../shared/services/application.service';
import { UnsubscriberService } from '../../../../shared/services/unsubscriber.service';
import { PropertyBoxGridService } from '../../../../shared/services/property-box-grid.service';

@Component({
    selector: 'app-grid-edge-panel',
    standalone: false,
    templateUrl: './grid-edge-panel.component.html',
    styleUrls: ['./grid-edge-panel.component.scss']
})
export class GridEdgePanelComponent extends UnsubscriberService implements OnInit, OnDestroy {

    pageSize = 15;
    currentPage = 1;
    totalRowCount = 0;
    tagClass: string = 'color-2';
    infiniteScrollDisabled = true;

    // Use BehaviorSubject to manage edges state
    private edgesSubject = new BehaviorSubject<Edge[]>([]);
    edges$: Observable<Edge[]> = this.edgesSubject.asObservable();
    allEdges: Edge[] = [];      // Todos los edges sin filtrar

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
    advancedFilterEdge: AdvancedFilterEdge | null = null;

    items: GalleryItem[] = [];
    products: Product[] = [];
 

    constructor(public _gallery: Gallery,
                private _router: Router,
                private _lightbox: Lightbox,
                public _filterBoxService: FilterBoxService,
                private _applicationService: ApplicationService,
                private _propertyBoxGridService: PropertyBoxGridService
    ) {
        super();
    }

    ngOnInit() {

        this._filterBoxService.filterCriteria$.subscribe(advancedFilterEdge => {
            this.advancedFilterEdge = advancedFilterEdge;
            this.filterEdges(); // Nuevo m�todo para filtrar localmente
        });
        this.loadInitialEdges();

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
    
    openLightboxForAllImages(pictures: RepositoryFile[]) {
        this.items = pictures.map(m => new ImageItem({ src: m.url, thumb: m.url }));

        const lightboxRef = this._gallery.ref('lightbox');

        lightboxRef.setConfig({
            imageSize: ImageSize.Contain,
            thumbPosition: ThumbnailsPosition.Top
        });

        lightboxRef.load(this.items);
        this._lightbox.open();
    }

    onEventClickGallery(edgeId: number){
        const urlTree = this._router.createUrlTree(['/gallery'], {
            queryParams: { ed: edgeId }
        });

        const url = this._router.serializeUrl(urlTree);
        window.open(url, '_blank');
    }
 
    
    private loadInitialEdges() {
        this.currentPage = 1;
        this.edgesSubject.next([]);
        this.infiniteScrollDisabled = true;

        this.anotherSubscription = this.loadEdges().subscribe({
            next: enriched => {
                this.allEdges = enriched;
                this.filterEdges(); // filtra con el término actual si existe
            }
        });
    }

    private filterEdges() {
        const searchTerm = this.advancedFilterEdge?.searchTerm?.toLowerCase() || '';

        if (searchTerm === '') {
            this.edgesSubject.next([...this.allEdges]); // sin filtro
            return;
        }

        const filteredEdges = this.allEdges.filter(edge =>
            edge.edgeName.toLowerCase().includes(searchTerm)
        );
        this.edgesSubject.next(filteredEdges);
    }
    onScroll() {
        this.currentPage++;
        this.infiniteScrollDisabled = true;

        this.anotherSubscription = this.loadEdges().subscribe({
            next: enriched => {
                // Get current edges and append new ones
                const current = this.edgesSubject.value;
                this.edgesSubject.next([...current, ...enriched]);
            }
        });
    }


    private loadEdges(): Observable<Edge[]> {
        return this._applicationService.getEdgesWithPictures().pipe();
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
