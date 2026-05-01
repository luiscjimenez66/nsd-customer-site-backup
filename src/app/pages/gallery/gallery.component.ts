import { ChangeDetectorRef, Component, Input, OnInit, ViewEncapsulation } from '@angular/core';
import { Gallery, ImageSize, ThumbnailsPosition, ImageItem, GalleryState } from 'ng-gallery';
import { Lightbox } from 'ng-gallery/lightbox';
import { ActivatedRoute } from '@angular/router';
import { map, Subscription } from 'rxjs';


// INTERFACES
import { AdvanceFilter } from '../../shared/interface/filter.interfaces';
import { RepositoryGallery, RepositoryGalleryForm } from '../../shared/interface/repository-gallery.interface';

// SERVICES
import { ApplicationService } from '../../shared/services/application.service';
import { UnsubscriberService } from '../../shared/services/unsubscriber.service';
import { convertToNumber } from 'src/app/shared/helper/convert';


export class CustomImageItem extends ImageItem {

    public customData: { repositoryGalleryId: string, globalIndex: number, title: string; description: string; src: string };

    constructor(item: { repositoryGalleryId: string, globalIndex: number, src: string; thumb: string; title: string; description: string }) {

        super({ src: item.src, thumb: item.thumb });

        this.customData = { repositoryGalleryId: item.repositoryGalleryId, globalIndex: item.globalIndex, title: item.title, description: item.description, src: item.src };
    }
}

@Component({
    selector: 'app-gallery',
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.scss',
    encapsulation: ViewEncapsulation.None,
})
export class GalleryComponent extends UnsubscriberService implements OnInit {

    pageSize = 25;
    currentPage = 1;
    totalRowCount = 0;
    infiniteScrollDisabled = true;

    routerLink = '';
    title = 'Gallery';
    parent = 'Home';
    child = 'Gallery';
    isPageLoad = false;
    bgImage = 'assets/images/inner-background-Product.jpg';

    filter: AdvanceFilter;
    pictures: RepositoryGalleryForm[];
    lightboxItems: CustomImageItem[] = [];

    @Input() type: string = '';

    constructor(private _gallery: Gallery,
        private _lightbox: Lightbox,
        private _cdr: ChangeDetectorRef,
        private _activatedRoute: ActivatedRoute,
        private _applicationService: ApplicationService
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
        setTimeout(() => {
            this.isPageLoad = true;
        }, 0);
    }

    onVisibilityChange(event: { picture: RepositoryGalleryForm, isVisible: boolean }) {
        const index = this.pictures.findIndex(p => p.globalIndex === event.picture.globalIndex);
        if (index !== -1) {

            this.pictures[index].isImageVisible = event.isVisible;

            // Trigger change detection by creating a new array reference
            this.pictures = [...this.pictures];
        }
    }

    onScroll() {

        this.currentPage++;
        this.infiniteScrollDisabled = true;

        this.anotherSubscription = this.getGallery().subscribe({
            next: (pictures) => {

                const newPictures = pictures.map((picture, i) => ({
                    repositoryGalleryId: picture.repositoryGalleryId,
                    url: picture.url,
                    projectNumber: picture.projectNumber,
                    globalIndex: this.pictures.length + i,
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

                this.pictures.push(...newPictures);
            }
        });

    }


    previousIndex: number = 0;
    maxLightboxItems: number = 50; // Maximum images in lightbox
    lightboxStartIndex: number = 0; // Tracks the start index of lightboxItems in allPictures

    subscription: Subscription;

    openLightbox(index: number) {

        if (this.lightboxItems.length > 0) {
            this.lightboxItems = [];
            this.subscription.unsubscribe();
            this._gallery.ref('lightbox').destroy();
        }

        // Verifica si los items estan cargados
        if (!this.pictures || this.pictures.length === 0) {
            console.error('No items available to display in the lightbox');
            return;
        }

        // Adjust lightboxItems to center around the clicked index
        const startIndex = Math.max(0, index - Math.floor(this.maxLightboxItems / 2));
        this.updateLightboxItems(startIndex);


        const lightboxRef = this._gallery.ref('lightbox');

        // Configura el lightbox
        lightboxRef.setConfig({
            counter: true,
            imageSize: ImageSize.Contain,
            thumbPosition: ThumbnailsPosition.Bottom,
        });


        // Open lightbox at the relative index within lightboxItems
        const relativeIndex = index - this.lightboxStartIndex;
        this.previousIndex = relativeIndex;

        this._lightbox.open(relativeIndex);

        if (relativeIndex == 0) {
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

        const currIndex = <number>galleryState.currIndex; // Index within lightboxItems
        const globalIndex = this.lightboxStartIndex + currIndex; // Corresponding index in allPictures

        const direction = currIndex - this.previousIndex;

        this.previousIndex = currIndex;

        // Navigate forward: approaching the end of lightboxItems
        if (direction > 0 && currIndex >= this.lightboxItems.length - 5 && globalIndex < this.pictures.length - 1) {

            const newStartPoint = Math.min(this.pictures.length, globalIndex + 10);

            this.updateLightboxItems(newStartPoint, direction);

        } else if (direction < 0 && currIndex < 5 && this.lightboxStartIndex > 0 && globalIndex > 0) { // Navigate backward: approaching the start of lightboxItems

            const newStartPoint = Math.max(0, globalIndex - 20);

            this.updateLightboxItems(newStartPoint, direction);

            setTimeout(() => {
                this._gallery.ref('lightbox').set(currIndex + globalIndex - newStartPoint - 4);
            }, 0);
        }

        // Fetch more images if nearing the end of allPictures
        if (this.totalRowCount > this.pictures.length && globalIndex >= this.pictures.length - 10) {
            this.onScroll();
        }

    }

    private updateLightboxItems(startIndex: number, direction: number = 0) {

        this.lightboxStartIndex = Math.max(0, startIndex);
        const endIndex = Math.min(this.pictures.length, this.lightboxStartIndex + this.maxLightboxItems);

        const externalThis = this;

        if (direction == 0 && (endIndex - this.lightboxStartIndex) < this.maxLightboxItems && endIndex > this.maxLightboxItems) {
            this.lightboxStartIndex = endIndex - this.maxLightboxItems;
        }

        const newLightboxItems = this.pictures.slice(this.lightboxStartIndex, endIndex).map(function (picture) {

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


        // Update ng-gallery lightbox
        const lightboxRef = this._gallery.ref('lightbox');

        if (direction == 0) {

            this.lightboxItems = newLightboxItems;
            lightboxRef.load(this.lightboxItems);

        } else if (direction > 0) {

            newLightboxItems.forEach((newItem) => {
                if (this.lightboxItems.findIndex(x => x.customData.globalIndex == newItem.customData.globalIndex) < 0) {
                    this.lightboxItems.push(newItem);
                }
            });

        } else {

            newLightboxItems.reverse().forEach((newItem) => {
                if (this.lightboxItems.findIndex(x => x.customData.globalIndex == newItem.customData.globalIndex) < 0) {
                    this.lightboxItems.unshift(newItem);
                }
            });

        }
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

    private loadGallery() {

        this.currentPage = 1;
        this.pictures = [];
        this.infiniteScrollDisabled = true;

        this.anotherSubscription = this.getGallery().subscribe({
            next: (pictures) => {

                this.pictures = pictures.map((picture, i) => ({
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

            },
            error: (err) => console.error('Error loading gallery:', err),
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

                if (this.totalRowCount > (this.pictures.length + data.results.length)) {
                    this.infiniteScrollDisabled = false;
                }

                return data.results;

            }));
    }
}