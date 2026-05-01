import { Component, Input, OnInit, ViewEncapsulation, ChangeDetectorRef } from '@angular/core';
import { Gallery, ImageSize, ThumbnailsPosition, ImageItem, GalleryState } from 'ng-gallery';
import { Lightbox } from 'ng-gallery/lightbox';
import { ActivatedRoute } from '@angular/router';
import { BehaviorSubject, map, Observable, Subscription } from 'rxjs';


// INTERFACES
import { convertToNumber } from '../../shared/helper/convert';
import { AdvanceFilter } from '../../shared/interface/filter.interfaces';
import { RepositoryGallery, RepositoryGalleryForm } from '../../shared/interface/repository-gallery.interface';

// SERVICES
import { ApplicationService } from '../../shared/services/application.service';
import { UnsubscriberService } from '../../shared/services/unsubscriber.service';


export class CustomImageItem extends ImageItem {

    public customData: { repositoryGalleryId: string, globalIndex: number, title: string; description: string; src: string };

    constructor(item: { repositoryGalleryId: string, globalIndex: number, src: string; thumb: string; title: string; description: string }) {

        super({ src: item.src, thumb: item.thumb });

        this.customData = { repositoryGalleryId: item.repositoryGalleryId, globalIndex: item.globalIndex, title: item.title, description: item.description, src: item.src };
    }
}

@Component({
    selector: 'app-gallery',
    standalone: false,
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.scss',
    encapsulation: ViewEncapsulation.None,
})
export class GalleryComponent extends UnsubscriberService implements OnInit {

    pageSize = 50;
    currentPage = 1;
    totalRowCount = 0;
    infiniteScrollDisabled = true;
    isLoading = false;

    routerLink = '';
    title = 'Gallery';
    parent = 'Home';
    child = 'Gallery';
    isPageLoad = false;
    bgImage = 'assets/images/inner-background-Product.jpg';

    filter: AdvanceFilter;
    lightboxItems: CustomImageItem[] = [];

    // All loaded pictures from API
    private allPicturesSubject = new BehaviorSubject<RepositoryGalleryForm[]>([]);

    // DOM windowing - only show the last N images to keep DOM manageable
    private maxVisibleItems = 200; // Keep max 200 items in DOM
    private visiblePicturesSubject = new BehaviorSubject<RepositoryGalleryForm[]>([]);
    visiblePictures$: Observable<RepositoryGalleryForm[]> = this.visiblePicturesSubject.asObservable();

    @Input() type: string = '';

    constructor(private _gallery: Gallery,
        private _lightbox: Lightbox,
        private _activatedRoute: ActivatedRoute,
        private _applicationService: ApplicationService,
        private _cdr: ChangeDetectorRef
    ) {
        super();

        this.filter = {
            areaIds: [],
            subCategoryId: null,
            productId: null,
            edgeId: null,
            backsplashId: null,
            cabinetColorId: null,
            floorColorId: null
        };

        this._activatedRoute.queryParams.subscribe((params) => {

            let areaIds: number[] = [];

            if (params['ar']) {
                const rawAreas = Array.isArray(params['ar']) ? params['ar'] : [params['ar']];
                areaIds = rawAreas.map(areaId => convertToNumber(areaId));
            }

            this.filter = {
                areaIds: areaIds,
                subCategoryId: params['sub'] ? +params['sub'] : null,
                productId: params['prod'] ? +params['prod'] : null,
                edgeId: params['ed'] ? +params['ed'] : null,
                backsplashId: params['bac'] ? +params['bac'] : null,
                cabinetColorId: params['cab'] ? +params['cab'] : null,
                floorColorId: params['flo'] ? +params['flo'] : null
            };
        });

        this.loadGallery();
    }

    ngOnInit(): void {
        this.isPageLoad = true;
    }

    private updateVisiblePictures() {
        const allPictures = this.allPicturesSubject.value;

        // Keep only the last N items in the DOM for performance
        const startIndex = Math.max(0, allPictures.length - this.maxVisibleItems);
        const visiblePictures = allPictures.slice(startIndex);

        this.visiblePicturesSubject.next(visiblePictures);
    }

    onScroll() {
        
        if (this.isLoading || this.infiniteScrollDisabled) {
            return;
        }

        this.currentPage++;
        this.isLoading = true;
        this.infiniteScrollDisabled = true;

        this.anotherSubscription = this.getGallery().subscribe({
            next: (pictures) => {
                const currentPictures = this.allPicturesSubject.value;

                const newPictures = pictures.map((picture, i) => ({
                    repositoryGalleryId: picture.repositoryGalleryId,
                    url: picture.url,
                    projectNumber: picture.projectNumber,
                    globalIndex: currentPictures.length + i,
                    isImageVisible: true,
                    area: picture.area,
                    projectAreaProduct: picture.projectAreaProduct,
                    product: picture.product,
                    projectAreaEdge: picture.projectAreaEdge,
                    edge: picture.edge,
                    projectAreaBacksplash: picture.projectAreaBacksplash,
                    backsplash: picture.backsplash,
                    cabinetColor: picture.cabinetColor,
                    floorColor: picture.floorColor,
                }));

                this.allPicturesSubject.next([...currentPictures, ...newPictures]);
                this.updateVisiblePictures();
                this.isLoading = false;
            },
            error: () => {
                this.isLoading = false;
            }
        });
    }


    previousIndex: number = 0;
    isLoadingMoreInLightbox: boolean = false; // Flag to prevent multiple simultaneous loads

    subscription?: Subscription;

    openLightbox(index: number) {

        if (this.lightboxItems.length > 0) {
            this.lightboxItems = [];
            this.subscription?.unsubscribe();
            this._gallery.ref('lightbox').destroy();
        }

        const pictures = this.allPicturesSubject.value;

        // Verifica si los items estan cargados
        if (!pictures || pictures.length === 0) {
            return;
        }

        // Load ALL currently loaded pictures into the lightbox
        this.loadAllPicturesIntoLightbox();

        const lightboxRef = this._gallery.ref('lightbox');

        // Configura el lightbox
        lightboxRef.setConfig({
            counter: true,
            imageSize: ImageSize.Cover,
            thumbPosition: ThumbnailsPosition.Bottom,
        });

        // Load items into the lightbox AFTER config
        lightboxRef.load(this.lightboxItems);

        // Open lightbox at the clicked index
        this.previousIndex = index;

        this._lightbox.open(index);

        if (index == 0) {
            setTimeout(() => {
                this.injectDescription(0);
            }, 0);
        }

        this.subscription = lightboxRef.indexChanged.subscribe((galleryState: GalleryState) => {

            setTimeout(() => {
                this.injectDescription(<number>galleryState.currIndex);
            }, 0);

            this.handleLightboxNavigation(galleryState);
        });
    }

    handleLightboxNavigation(galleryState: GalleryState): void {
        const currIndex = <number>galleryState.currIndex;
        const pictures = this.allPicturesSubject.value;
        const edgeThreshold = 10; // Trigger when within 10 items of end

        // Defer state changes to next tick to avoid ExpressionChangedAfterItHasBeenCheckedError
        setTimeout(() => {
            // Update previousIndex
            this.previousIndex = currIndex;

            // Check if user is approaching the end of currently loaded pictures
            const isNearEnd = currIndex >= pictures.length - edgeThreshold;
            const moreAvailable = this.totalRowCount > pictures.length;
            const notCurrentlyLoading = !this.isLoading && !this.isLoadingMoreInLightbox;

            if (isNearEnd && moreAvailable && notCurrentlyLoading) {
                // Set flag to prevent multiple simultaneous loads
                this.isLoadingMoreInLightbox = true;

                // Fetch more pictures from backend
                this.loadMorePicturesForLightbox();
            }
        }, 0);
    }

    private loadAllPicturesIntoLightbox() {
        const pictures = this.allPicturesSubject.value;
        const externalThis = this;

        // Load ALL currently loaded pictures into the lightbox
        this.lightboxItems = pictures.map(function (picture) {

            const { title, description } = externalThis.setupPictureText(picture);

            const newPicture = new CustomImageItem({
                repositoryGalleryId: picture.repositoryGalleryId,
                globalIndex: picture.globalIndex,
                src: picture.url,
                thumb: picture.url,
                title,
                description,
            })

            return newPicture;
        });
    }

    private loadMorePicturesForLightbox() {
        // Fetch next page of pictures
        this.currentPage++;
        this.isLoading = true;

        this.anotherSubscription = this.getGallery().subscribe({
            next: (newPictures) => {
                const currentPictures = this.allPicturesSubject.value;

                // Map new pictures with proper globalIndex
                const mappedPictures = newPictures.map((picture, i) => ({
                    repositoryGalleryId: picture.repositoryGalleryId,
                    url: picture.url,
                    projectNumber: picture.projectNumber,
                    globalIndex: currentPictures.length + i,
                    isImageVisible: true,
                    area: picture.area,
                    projectAreaProduct: picture.projectAreaProduct,
                    product: picture.product,
                    projectAreaEdge: picture.projectAreaEdge,
                    edge: picture.edge,
                    projectAreaBacksplash: picture.projectAreaBacksplash,
                    backsplash: picture.backsplash,
                    cabinetColor: picture.cabinetColor,
                    floorColor: picture.floorColor,
                }));

                // Add to allPictures
                this.allPicturesSubject.next([...currentPictures, ...mappedPictures]);
                this.updateVisiblePictures();

                // Convert to lightbox items and append to existing lightbox
                const externalThis = this;
                const newLightboxItems = mappedPictures.map(function (picture) {
                    const { title, description } = externalThis.setupPictureText(picture);

                    return new CustomImageItem({
                        repositoryGalleryId: picture.repositoryGalleryId,
                        globalIndex: picture.globalIndex,
                        src: picture.url,
                        thumb: picture.url,
                        title,
                        description,
                    });
                });

                // Append new items to lightbox
                this.lightboxItems = [...this.lightboxItems, ...newLightboxItems];

                // Update the gallery ref with all items
                const lightboxRef = this._gallery.ref('lightbox');
                lightboxRef.load(this.lightboxItems);

                this.isLoading = false;
                this.isLoadingMoreInLightbox = false;

                this._cdr.detectChanges();
            },
            error: (err) => {
                this.isLoading = false;
                this.isLoadingMoreInLightbox = false;
            }
        });
    }

    private setupPictureText(picture: RepositoryGallery): { title: string, description: string } {
        let title = '';

        if (picture.product) {
            title = picture.product.productName
        }

        if (picture.projectAreaProduct) {
            if (picture.projectAreaProduct.finish) {
                title += ` ${picture.projectAreaProduct.finish.finishName}`;
            }
        }

        title += ` (${picture.product?.subCategory?.subCategoryName})`;


        let description = '';

        if (picture.area) {
            description += picture.area.areaName;
        }

        if (picture.backsplash) {

            if (description.length > 0) {
                description += ' | ';
            }

            description += picture.backsplash.backsplashName;
        }

        if (picture.edge) {

            if (description.length > 0) {
                description += ' | ';
            }

            description += picture.edge.edgeName;
        }

        if (picture.projectNumber) {

            if (description.length > 0) {
                description += ' | ';
            }

            description += `#${picture.projectNumber}`;
        }

        return { title, description };
    }

    private injectDescription(index: number) {

        const galleryItems = document.querySelectorAll('gallery-item');

        let item = galleryItems[index];

        const customItem = this.lightboxItems[index] as CustomImageItem;
        const { title, description } = customItem.customData;

        if (!item.querySelector('.lightbox-content')) {
            const contentWrapper = document.createElement('div');
            contentWrapper.classList.add('lightbox-content');

            const titleElement = document.createElement('span');
            titleElement.textContent = title;
            titleElement.classList.add('image-title');

            const descriptionElement = document.createElement('p');
            descriptionElement.textContent = description;
            descriptionElement.classList.add('image-description');

            // Crear boton de zoom
            const zoomButton = document.createElement('button');
            zoomButton.innerHTML = `<i class="fas fa-search-plus"></i> Zoom`; // �cono + Texto
            zoomButton.classList.add('zoom-button', 'btn', 'btn-gradient', 'color-2', 'btn-pill');

            // Zoom Button
            zoomButton.addEventListener('click', () => this.openZoom(index));

            // Agregar los elementos al contenedor
            contentWrapper.appendChild(titleElement);
            contentWrapper.appendChild(descriptionElement);
            item.appendChild(contentWrapper);

            // Anadir el boton al contenedor del item para que esta en la esquina inferior derecha
            item.appendChild(zoomButton);
        }
    }


    openZoom(index: number) {

        const customItem = this.lightboxItems[index] as CustomImageItem;

        // Crear el contenedor de zoom
        const zoomContainer = document.createElement('div');
        zoomContainer.classList.add('zoom-container');

        // Crear la imagen a mostrar
        const zoomImage = document.createElement('img');
        zoomImage.src = customItem.customData.src;
        zoomImage.alt = customItem.customData.title;
        zoomImage.classList.add('zoom-image');

        // Variables para manejar arrastre y escala
        let isDragging = false;
        let startX = 0, startY = 0;
        let translateX = 0, translateY = 0;
        let scale = 1;

        // Evento para comenzar el arrastre
        zoomImage.addEventListener('mousedown', (event) => {
            if (scale === 1) return; // Solo permitir arrastre en Zoom In
            event.preventDefault(); // Prevenir seleccion de imagen al arrastrar
            isDragging = true;
            startX = event.clientX - translateX;
            startY = event.clientY - translateY;
            zoomContainer.classList.add('dragging');
        });

        // Evento para mover la imagen
        zoomImage.addEventListener('mousemove', (event) => {
            if (!isDragging) return;
            translateX = event.clientX - startX;
            translateY = event.clientY - startY;
            zoomImage.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
        });

        // Evento para detener el arrastre
        zoomImage.addEventListener('mouseup', () => {
            isDragging = false;
            zoomContainer.classList.remove('dragging');
        });

        // Evento para detener el arrastre si el mouse sale del area de la imagen
        zoomImage.addEventListener('mouseleave', () => {
            isDragging = false;
            zoomContainer.classList.remove('dragging');
        });

        // Boton de cerrar
        const closeButton = document.createElement('button');
        closeButton.innerHTML = '<i class="fas fa-times"></i>';
        closeButton.classList.add('close-zoom');
        closeButton.addEventListener('click', () => {
            document.body.removeChild(zoomContainer); // Eliminar el contenedor al cerrar
        });

        // Boton para alternar zoom
        const zoomButton = document.createElement('button');
        zoomButton.innerHTML = `<i class="fas fa-search-plus"></i> Zoom In`; // icono + Texto
        zoomButton.classList.add('zoom-button', 'btn', 'btn-gradient', 'color-2', 'btn-pill');

        // Evento para alternar entre Zoom In y Zoom Out
        zoomButton.addEventListener('click', () => {
            const isZoomed = zoomContainer.classList.toggle('zoomed'); // Alternar clase 'zoomed'
            zoomButton.innerHTML = isZoomed ? `<i class="fas fa-search-minus"></i> Zoom Out` : `<i class="fas fa-search-plus"></i> Zoom In`; // Cambiar texto del boton
            if (isZoomed) {
                scale = 2; // Escalar la imagen al hacer Zoom In
                zoomImage.style.cursor = 'grab'; // Mostrar cursor de arrastre
            } else {
                scale = 1; // Restaurar escala al hacer Zoom Out
                translateX = 0;
                translateY = 0;
                zoomImage.style.transform = 'translate(0px, 0px) scale(1)';
                zoomImage.style.cursor = 'default'; // Restaurar cursor normal
            }
            zoomImage.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale})`;
        });

        // Añadir elementos al contenedor
        zoomContainer.appendChild(zoomImage);
        zoomContainer.appendChild(closeButton);
        zoomContainer.appendChild(zoomButton);

        // Añadir el contenedor al body
        document.body.appendChild(zoomContainer);
    }


    filterSearchButton(filter: AdvanceFilter) {
        this.filter = filter;
        this.infiniteScrollDisabled = false;
        this.loadGallery();
    }

    trackByRowIndex(index: number): number {
        return index;
    }

    trackByPictureId(index: number, picture: RepositoryGalleryForm): string {
        return picture.repositoryGalleryId;
    }

    private loadGallery() {

        this.currentPage = 1;
        this.allPicturesSubject.next([]);
        this.visiblePicturesSubject.next([]);
        this.infiniteScrollDisabled = true;
        this.isLoading = true;

        this.anotherSubscription = this.getGallery().subscribe({
            next: (pictures) => {

                const mappedPictures = pictures.map((picture, i) => ({
                    repositoryGalleryId: picture.repositoryGalleryId,
                    url: picture.url,
                    projectNumber: picture.projectNumber,
                    globalIndex: i,
                    isImageVisible: true,
                    area: picture.area,
                    projectAreaProduct: picture.projectAreaProduct,
                    product: picture.product,
                    projectAreaEdge: picture.projectAreaEdge,
                    edge: picture.edge,
                    projectAreaBacksplash: picture.projectAreaBacksplash,
                    backsplash: picture.backsplash,
                    cabinetColor: picture.cabinetColor,
                    floorColor: picture.floorColor,
                }));

                this.allPicturesSubject.next(mappedPictures);
                this.updateVisiblePictures();
                this.isLoading = false;

            },
            error: (err) => {
                this.isLoading = false;
            },
        });

    }

    private getGallery() {

        const params = {
            currentPage: this.currentPage.toString(),
            pageSize: this.pageSize.toString(),
            areaIds: this.filter.areaIds ?? [],
            subCategoryId: this.filter.subCategoryId ?? '',
            productId: this.filter.productId ?? '',
            edgeId: this.filter.edgeId ?? '',
            backsplashId: this.filter.backsplashId ?? '',
            cabinetColorId: this.filter.cabinetColorId ?? '',
            floorColorId: this.filter.floorColorId ?? '',
        }

        return this._applicationService.getGallery(params)
            .pipe(map((data) => {

                this.currentPage = data.currentPage;
                this.pageSize = data.pageSize;
                this.totalRowCount = data.totalRowCount;

                const currentLength = this.allPicturesSubject.value.length;
                const newLength = currentLength + data.results.length;

                if (this.totalRowCount > newLength) {
                    this.infiniteScrollDisabled = false;
                }

                return data.results;

            }));
    }
}