import { Component, OnInit } from '@angular/core';
import { eCategories } from '../../shared/enum/eCategories.enum';

@Component({
  selector: 'app-edges',
  templateUrl: './edges.component.html',
  styleUrl: './edges.component.scss'
})
export class EdgesComponent implements OnInit {

    routerLink = '';
    parent = 'Home';
    title = 'Edges';
    child = 'Edges';
    bgImage = 'assets/images/inner-backgroundPP.jpg';

    listView = false;
    isPageLoad = false;
    sidebarType = 'left';
    gridClass = 'property-grid-2';

    get getCategoryEdges() { return eCategories.EDGE; }

    constructor() {

    }

    ngOnInit(): void {
        setTimeout(() => {
            this.isPageLoad = true;
        }, 0);
    }

    sortFilter(value: string) {
    }
}
