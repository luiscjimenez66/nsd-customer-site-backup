import { Component, OnDestroy, OnInit } from '@angular/core';
import { map, Observable, Subscription } from 'rxjs';
import { Lightbox } from 'ng-gallery/lightbox';
import { ActivatedRoute, Router } from '@angular/router';
import { Gallery, GalleryItem, ImageItem, ImageSize, ThumbnailsPosition } from 'ng-gallery';


// INTERFACES
import { Edge } from '../../../shared/interface/edge.interface';
import { AdvancedFilterEdge } from 'src/app/shared/interface/filter-edge.interface';
import { RepositoryFile } from 'src/app/shared/interface/repository-file-interface';
import { ProductPicture, Product } from '../../../shared/interface/product.interface';

// SERVICES
import { FilterBoxService } from '../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../shared/services/application.service';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';
import { PropertyBoxGridService } from '../../../shared/services/property-box-grid.service';

@Component({
    selector: 'app-grid-edge-panel',
    templateUrl: './grid-edge-panel.component.html',
    styleUrls: ['./grid-edge-panel.component.scss']
})
export class GridEdgePanelComponent extends UnsubscriberService implements OnInit, OnDestroy {

    pageSize = 15;
    currentPage = 1;
    totalRowCount = 0;
    tagClass: string = 'color-2';
    infiniteScrollDisabled = true;
    edges: Edge[] = [];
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

    filterSubscription: Subscription;
    advancedFilterEdge: AdvancedFilterEdge | null;

    items: GalleryItem[];
    products: Product[] = [];
 

    constructor(public _gallery: Gallery,
                private _router: Router,
                private _lightbox: Lightbox,
                private _activatedRoute: ActivatedRoute,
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

        this._lightbox.open();
        lightboxRef.load(this.items);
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
        this.edges = [];
        this.infiniteScrollDisabled = true;

        this.anotherSubscription = this.loadEdges().subscribe({
            next: enriched => {
                this.allEdges = enriched;
                this.filterEdges(); // filtra con el t�rmino actual si existe
            }
        });
    }
    private filterEdges() {
        const searchTerm = this.advancedFilterEdge?.searchTerm?.toLowerCase() || '';

        if (searchTerm === '') {
            this.edges = [...this.allEdges]; // sin filtro
            return;
        }

        this.edges = this.allEdges.filter(edge =>
            edge.edgeName.toLowerCase().includes(searchTerm)
        );
    }
    onScroll() {
        this.currentPage++;
        this.infiniteScrollDisabled = true;
      
        this.anotherSubscription = this.loadEdges().subscribe({
            next: enriched => {
                this.edges.push(...enriched);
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
