import { Component, OnInit } from '@angular/core';
import { eCategories } from '../../shared/enum/eCategories.enum';

@Component({
  selector: 'app-collections',
  templateUrl: './collections.component.html',
  styleUrl: './collections.component.scss'
})
export class CollectionsComponent implements OnInit {
  
  routerLink = '';
  parent = 'Home';
  isPageLoad = false;
  title = 'Materials';
  child = 'Materials';
  bgImage = 'assets/images/inner-backgroundPP.jpg';

  listView: boolean = false;
  sidebarType: string = 'left';
  gridClass: string = 'property-grid-2';

  get getCategoryStone() { return eCategories.STONE; }

  constructor() {
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.isPageLoad = true;
    }, 0);
  }

  sortFilter(value: string) {}
}