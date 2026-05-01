import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { debounceTime, Subject } from 'rxjs';

// INTERFACES
import { eCategories } from '../../../../shared/enum/eCategories.enum';
import { Product } from '../../../../shared/interface/product.interface';
import { SelectOptions } from '../../../../shared/interface/application.interface';
import { SubCategory } from '../../../../shared/interface/sub-categories.interface';
import { AdvancedFilterRemnant } from '../../../../shared/interface/filter-remnant.interface';

// SERVICES
import { FilterBoxService } from '../../../../shared/services/filter-box.service';
import { ApplicationService } from '../../../../shared/services/application.service';
import { UnsubscriberService } from '../../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-advanced-filter-remnants',
  standalone: false,
  templateUrl: './advanced-filter-remnants.component.html',
  styleUrl: './advanced-filter-remnants.component.scss'
})
export class AdvancedFilterRemnantsComponent extends UnsubscriberService implements OnInit {

  searchSubject: Subject<null> = new Subject();

  // Input que permite cambiar el estilo visual del componente
  @Input() style: string = '';

  // Input que define el ID de categor�a actual (por defecto 0)
  @Input() categoryId = 0;

  subCategoryTitle = 'Category';
  productTitle = 'Product';

  products: Product[] = [];
  subCategories: SubCategory[] = [];

  // Listas convertidas a opciones seleccionables
  selectProducts: SelectOptions[] = [];
  selectSubCategories: SelectOptions[] = [];

  // Formulario reactivo para el filtro
  formFilter: FormGroup = new FormGroup({
    subCategoryId: new FormControl(''),
    productId: new FormControl(''),
    //Length 
    minLengthValue: new FormControl<number | null>(null),
    minLengthUnit: new FormControl<'in'>('in'),

    // Width
    minWidthValue: new FormControl<number | null>(null),
    minWidthUnit: new FormControl<'in'>('in'),
  });

  // Enum de categor�as expuesto al HTML
  eCategories = eCategories;

  // Inyecci�n de dependencias necesarias para navegaci�n, rutas, filtros y servicios de datos
  constructor(private _router: Router,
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

    
    this.loadOptions();

    // Si la categor�a es STONE, se cambian los t�tulos por otros m�s descriptivos
    if (this.categoryId == eCategories.STONE) {
      this.subCategoryTitle = 'Composition';
      this.productTitle = 'Material';
    }

    // Escucha cambios en los par�metros de la URL (�til para restaurar estado si hay navegaci�n)
    this._activatedRoute.queryParams.subscribe(params => {
      if (params['subc']) {
        this.onChangeComposition(params['subc']); // Carga productos relacionados

        // Establece valores en el formulario desde los par�metros
        this.formFilter.patchValue({
          subCategoryId: params['subc'] ? +params['subc'] : '',
          productId: params['prod'] ? +params['prod'] : '',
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
    const filterSelection: AdvancedFilterRemnant = {
      subCategoryId: this.formFilter.value.subCategoryId ? +this.formFilter.value.subCategoryId : undefined,
      productId: this.formFilter.value.productId ? +this.formFilter.value.productId : undefined,
      minLengthValue: this.formFilter.value.minLengthValue ? +this.formFilter.value.minLengthValue : undefined,
      minWidthValue: this.formFilter.value.minWidthValue ? +this.formFilter.value.minWidthValue : undefined,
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
