import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { PropertyBoxGridService } from '../../services/property-box-grid.service';
import { FilterBoxService } from '../../services/filter-box.service';
import { MapModalComponent } from '../common/widgets/modal/map-modal/map-modal.component';

@Component({
  selector: 'app-grid-filters',
  templateUrl: './grid-filters.component.html',
  styleUrl: './grid-filters.component.scss'
})
export class GridFiltersComponent {
  
  @Input() filter: boolean;
  @Input() mapType: string;
  @Input() title: string;
  @Input() sidebarType: string;
  @Input() agency: boolean = false;
  @Input() isList: boolean = false;

  @Output() filterValue = new EventEmitter<string>();

  active = 1;
  activeGrid: string;
  getSortParams: string;

  constructor(
    private propertyBoxGridService: PropertyBoxGridService,
    private filterBoxService: FilterBoxService,
    private modal: NgbModal,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParams.subscribe((params) => {
      this.getSortParams = params['sortBy'] ? params['sortBy'] : ''
    })

  }

  ngOnInit() {
    if (this.isList) {
      this.activeGrid = 'list'
    } else {
      this.activeGrid = 'grid'
    }
  }

  gridOpens() {
    this.activeGrid = 'grid';
    if (window.location.pathname.includes('/listing/grid-view/2-grid')) {
      this.propertyBoxGridService.grid2();
    } else if (window.location.pathname.includes('/listing/grid-view/3-grid')) {
      this.propertyBoxGridService.grid3();
    } else if (this.agency) {
      this.propertyBoxGridService.grid3();
    }
    else {
      this.propertyBoxGridService.grid2();
    }
  }

  listOpens() {
    this.activeGrid = 'list';
    if (this.sidebarType == 'no_sidebar') {
      this.propertyBoxGridService.list();
    } else if (this.agency) {
      this.propertyBoxGridService.list();
    }
    else {
      this.propertyBoxGridService.listOpen();
    }
  }

  grid2s() {
    this.propertyBoxGridService.grid2();
  }

  grid3s() {
    this.propertyBoxGridService.grid3();
  }

  grid4s() {
    this.propertyBoxGridService.grid4();
  }

  openModal(value: boolean) {
    if (value == false) {
      const modalRef = this.modal.open(MapModalComponent, { size: 'xl' });
      modalRef.componentInstance.data = this.mapType;
    }
    if ((value = true)) {
      this.filterBoxService.viewMap = !this.filterBoxService.viewMap;
    }
  }

  public openLeftFilter() {
    this.filterBoxService.isOpenLeftFilter = true;
  }

  public sortFilter(value: Params) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sortBy: value['target'].value },
      queryParamsHandling: 'merge', // preserve the existing query params in the route
      skipLocationChange: false, // do trigger navigation
    });
    this.filterValue.emit(value['target'].value);
  }
}