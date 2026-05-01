import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { debounceTime, Subject } from 'rxjs';

// INTERFACES
import { eCategories } from '../../enum/eCategories.enum';
import { Product } from '../../interface/product.interface';
import { AdvanceFilter } from '../../interface/filter.interfaces';
import { SelectOptions } from '../../interface/application.interface';
import { SubCategory } from '../../interface/sub-categories.interface';
import { MaterialLevel } from '../../interface/material-level.interface';

// SERVICES
import { FilterBoxService } from '../../services/filter-box.service';
import { ApplicationService } from '../../services/application.service';
import { UnsubscriberService } from '../../services/unsubscriber.service';
import { WebsiteConfigurationService } from '../../services/website-configuration.service';

@Component({
  selector: 'app-advance-filters',
  templateUrl: './advance-filters.component.html',
  styleUrl: './advance-filters.component.scss'
})
// Componente que representa un filtro avanzado reutilizable seg�n categor�a
export class AdvanceFiltersComponent extends UnsubscriberService implements OnInit {
    searchSubject: Subject<null> = new Subject();

    // Input que permite cambiar el estilo visual del componente
    @Input() style: string;

    // Input que define el ID de categor�a actual (por defecto 0)
    @Input() categoryId = 0;

    // T�tulos din�micos para los labels del formulario
    subCategoryTitle = 'Category';
    productTitle = 'Product';
    materialLevelTitle = 'Level';

    // Arreglos de datos para subcategor�as y productos
    products: Product[] = [];
    subCategories: SubCategory[] = [];
    materialLevels: MaterialLevel[] = [];

    // Listas convertidas a opciones seleccionables
    selectProducts: SelectOptions[] = [];
    selectSubCategories: SelectOptions[] = [];

    // Formulario reactivo para el filtro
    formFilter: FormGroup = new FormGroup({
        subCategoryId: new FormControl(''),  // ID de subcategor�a seleccionada
        productId: new FormControl(''),      // ID de producto seleccionado
        //Length 
        minLengthValue: new FormControl<number | null>(null),
        minLengthUnit: new FormControl<'in' >('in'),
        
        // Width
        minWidthValue: new FormControl<number | null>(null),
        minWidthUnit: new FormControl<'in'>('in'),

        materialLevelId: new FormControl(''),

    });

    // Enum de categor�as expuesto al HTML
    eCategories = eCategories;

    // Inyecci�n de dependencias necesarias para navegaci�n, rutas, filtros y servicios de datos
    constructor(
        private _router: Router,
        private _activatedRoute: ActivatedRoute,
        public _filterBoxService: FilterBoxService,
        private _applicationService: ApplicationService
    ) {
        super(); // hereda l�gica para desuscripci�n autom�tica
    }

    ngOnInit(): void {
        this.searchSubject.pipe(debounceTime(500)).subscribe(() => {
            this.onSubmitFilter();
        });

        // Cargar subcategor�as iniciales seg�n la categor�a actual
        this.loadOptions();

        // Si la categor�a es STONE, se cambian los t�tulos por otros m�s descriptivos
        if (this.categoryId == eCategories.STONE) {
            this.subCategoryTitle = 'Composition';
            this.productTitle = 'Material';
        }

        this.anotherSubscription = this._applicationService.getMaterialLevels().subscribe({
            next: (materialLevels) => {
                this.materialLevels = materialLevels;
            }
        });

        // Escucha cambios en los par�metros de la URL (�til para restaurar estado si hay navegaci�n)
        this._activatedRoute.queryParams.subscribe(params => {
            if (params['subc']) {
                this.onChangeComposition(params['subc']); // Carga productos relacionados

                // Establece valores en el formulario desde los par�metros
                this.formFilter.patchValue({
                    subCategoryId: params['subc'] ? +params['subc'] : '',
                    productId: params['prod'] ? +params['prod'] : '',
                    materialLevelId: params['level'] ? +params['level'] : '',
                });
            }
            
            if (params['level']) {
                this.formFilter.patchValue({
                    materialLevelId: params['level'] ? +params['level'] : '',
                });
            }

        });
    }

    /**
     * Carga las subcategor�as seg�n la categor�a actual.
     * Convierte el resultado en opciones seleccionables.
     */
    private loadOptions() {
        this.anotherSubscription = this._applicationService.getSubCategories(this.categoryId).subscribe({
            next: (subCategories) => {
                this.subCategories = subCategories;
                this.selectSubCategories = subCategories.map(value => {
                    return <SelectOptions>{
                        id: value.subCategoryId,
                        title: value.subCategoryName,
                        value: value.subCategoryName,
                    };
                });
            }
        });
    }

    /**
     * Al cambiar la subcategor�a, limpia los productos actuales y carga los nuevos materiales.
     * Tambi�n reinicia el campo de producto seleccionado en el formulario.
     * @param subCategoryElement ID de la subcategor�a seleccionada (string o n�mero)
     */
    onChangeComposition(subCategoryElement: string) {
        this.products = [];
        this.selectProducts = [];

        // Resetea selecci�n de producto en el formulario
        this.formFilter.patchValue({
            productId: ''
        });

        if (subCategoryElement) {
            const subCategoryId = +subCategoryElement;
            if (subCategoryId > 0) {
                this.anotherSubscription = this._applicationService.getMaterials(subCategoryId).subscribe({
                    next: (products) => {
                        this.products = products;
                        this.selectProducts = products.map(value => {
                            return <SelectOptions>{
                                id: value.productId,
                                title: value.productName,
                                value: value.productName
                            };
                        });
                    }
                });
            }
        }
    }

    /**
     * M�todo que se ejecuta al presionar el bot�n de b�squeda.
     * Construye los par�metros del filtro y los propaga mediante el servicio `FilterBoxService`.
     * Tambi�n actualiza los par�metros de la URL.
     */
    onSubmitFilter() {
        // Limpieza del t�rmino de b�squeda y construcci�n del objeto de filtro
        const filterSelection: AdvanceFilter = {
            subCategoryId: this.formFilter.value.subCategoryId ? +this.formFilter.value.subCategoryId : undefined,
            productId: this.formFilter.value.productId ? +this.formFilter.value.productId : undefined,
            minLengthValue: this.formFilter.value.minLengthValue ? +this.formFilter.value.minLengthValue : undefined,
            minWidthValue: this.formFilter.value.minWidthValue ? +this.formFilter.value.minWidthValue : undefined,
            materialLevelId: this.formFilter.value.materialLevelId ? +this.formFilter.value.materialLevelId : undefined,
        };

        // Inicializa los par�metros que se enviar�n a la URL
        let params: Params = [];

        if (filterSelection.subCategoryId) {
            params['subc'] = filterSelection.subCategoryId;
        }

        if (filterSelection.productId) {
            params['prod'] = filterSelection.productId;
        }

        if (filterSelection.minLengthValue) {
            params['Length'] = filterSelection.minLengthValue;
        }

        if (filterSelection.minWidthValue) {
            params['Width'] = filterSelection.minWidthValue;
        }

        if (filterSelection.materialLevelId) {
            const level = this.materialLevels.find(f => f.materialLevelId == filterSelection.materialLevelId)
            params['level'] = level?.materialLevelId;

            filterSelection.startPrice = level?.from;
            filterSelection.endPrice = level?.to;
        }
    
        // Actualiza la URL con los nuevos par�metros sin recargar la p�gina
        this._router.navigate([], {
            relativeTo: this._activatedRoute,
            queryParams: params,
            skipLocationChange: false
        });

        // Env�a el objeto de filtro al servicio para que otros componentes escuchen el cambio
        this._filterBoxService.setFilterCriteria(filterSelection);
    }

    /**
     * Cierra el panel lateral de filtros.
     */
    closeFilter() {
        this._filterBoxService.isOpenLeftFilter = false;
    }
    clearField(controlName: 'minWidthValue' | 'minLengthValue') {
        this.formFilter.get(controlName)?.reset();
    }

}
