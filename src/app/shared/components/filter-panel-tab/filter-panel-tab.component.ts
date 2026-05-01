import { Component, EventEmitter, Output } from '@angular/core';
import { gridImage } from '../../../shared/interface/property';
import { FilterBoxService } from '../../services/filter-box.service';

@Component({
  selector: 'app-filter-panel-tab',
  templateUrl: './filter-panel-tab.component.html',
  styleUrl: './filter-panel-tab.component.scss'
})
export class FilterPanelTabComponent {

    @Output() imagesData = new EventEmitter<gridImage[]>();

    public activeTab: string = 'all';

    constructor(private filterBoxService: FilterBoxService
    ) {

    }

    getTab(value: string) {
        this.activeTab = value;
        this.filterBoxService.isOpenFilter = false;
    }

    public openFilter() {
        this.activeTab = "filter";
        this.filterBoxService.isOpenFilter = !this.filterBoxService.isOpenFilter;
    }
}