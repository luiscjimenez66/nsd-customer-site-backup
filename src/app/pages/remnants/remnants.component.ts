import { Component, OnInit } from '@angular/core';
import { eCategories } from '../../shared/enum/eCategories.enum';

@Component({
  selector: 'app-remnants',
  standalone: false,
  templateUrl: './remnants.component.html',
  styleUrl: './remnants.component.scss'
})
export class RemnantsComponent implements OnInit {

  routerLink = '';
  parent = 'Home';
  isPageLoad = false;
  title = 'Remnants';
  child = 'Remnants';
  bgImage = 'assets/images/inner-backgroundPP.jpg';

  listView: boolean = false;
  sidebarType: string = 'left';
  gridClass: string = 'property-grid-2';

  get getCategoryStone() { return eCategories.STONE; }

  constructor() {
  }

  ngOnInit(): void {
    this.isPageLoad = true;
  }

  sortFilter(value: string) {
  }

}
