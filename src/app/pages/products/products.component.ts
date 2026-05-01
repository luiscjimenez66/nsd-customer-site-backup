import { Component, OnInit } from '@angular/core';
import { eCategories } from '../../shared/enum/eCategories.enum';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {

  routerLink = '';
  parent = 'Home';
  title = 'Products';
  child = 'Products';
  bgImage = 'assets/images/inner-backgroundPP.jpg';

  listView = false;
  isPageLoad = false;
  sidebarType = 'left';
  gridClass = 'property-grid-2';

  get getCategoryOther() { return eCategories.OTHER; }

  constructor() {

  }

  ngOnInit(): void {
    this.isPageLoad = true;
  }

  sortFilter(value: string) {
  }
}