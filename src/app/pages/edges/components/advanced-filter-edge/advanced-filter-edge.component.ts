import { Component, Input, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, Params } from '@angular/router';
import { debounceTime, Subject } from 'rxjs';

// INTERFACES
import { AdvancedFilterEdge } from '../../../../shared/interface/filter-edge.interface';


// SERVICES
import { FilterBoxService } from '../../../../shared/services/filter-box.service';
import { UnsubscriberService } from '../../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-advanced-filter-edge',
  standalone: false,
  templateUrl: './advanced-filter-edge.component.html',
  styleUrl: './advanced-filter-edge.component.scss'
})
export class AdvancedFilterEdgeComponent extends UnsubscriberService implements OnInit {
  searchSubject: Subject<null> = new Subject();

  // Input que permite cambiar el estilo visual del componente
  @Input() style: string = '';

  // Formulario reactivo para el filtro
  formFilter: FormGroup = new FormGroup({
    searchEdge: new FormControl(''),      // Texto para b�squeda por nombre (Edge)
  });

  // Inyecci�n de dependencias necesarias para navegaci�n, rutas, filtros y servicios de datos
  constructor(
    private _router: Router,
    private _activatedRoute: ActivatedRoute,
    public _filterBoxService: FilterBoxService,
  ) {
    super(); // hereda l�gica para desuscripci�n autom�tica
  }

  ngOnInit(): void {
    this.searchSubject.pipe(debounceTime(500)).subscribe(() => {
      this.onSubmitFilter();
    });

    // Escucha cambios en el input de b�squeda (Edge)
    // Si se borra el campo, aplica el filtro autom�ticamente sin presionar el bot�n
    this.formFilter.get('searchEdge')?.valueChanges.subscribe(value => {
      const trimmed = value?.trim();
      if (trimmed === '') {
        this.onSubmitFilter(); // Reinicia filtro si se borra la b�squeda
      }
    });
  }

  onSearchEdge() {
    this.searchSubject.next(null);
  }

  /**
   * M�todo que se ejecuta al presionar el bot�n de b�squeda.
   * Construye los par�metros del filtro y los propaga mediante el servicio `FilterBoxService`.
   * Tambi�n actualiza los par�metros de la URL.
   */
  onSubmitFilter() {
    // Limpieza del t�rmino de b�squeda y construcci�n del objeto de filtro
    const searchTerm = this.formFilter.value.searchEdge?.trim() || '';
    const filterSelection: AdvancedFilterEdge = {
      searchTerm: searchTerm // nuevo campo agregado para b�squeda por nombre
    };

    // Inicializa los par�metros que se enviar�n a la URL
    let params: Params = [];

    // Si la categor�a es EDGE, prioriza la b�squeda textual por nombre
    if (searchTerm) {
      params['search'] = searchTerm;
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

}
