import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { WebsiteConfigurationService } from './website-configuration.service';

// Menu
export interface Menu {
  items?: Menu[]
  path?: string;
  title?: string;
  icon?: string;
  type?: string;
  megaMenu?: boolean;
  image?: string;
  active?: boolean;
  badge?: boolean;
  badgeText?: string;
  badgeIcon?: boolean;
  children?: Menu[];
  level?: number;
  section?: Menu[]
  right?: boolean;
}

@Injectable({
  providedIn: 'root',
})

export class NavService {

  public MENUITEMS: Menu[] = [];
  constructor(private _websiteConfigurationService: WebsiteConfigurationService
  ) {
  }

  getVerticalMenu() : Menu[] {
    if (this.MENUITEMS.length == 0) {

      this.MENUITEMS.push({
        title: 'home',
        icon: 'home',
        type: 'link',
        level: 1,
        path: '/home'
      });

      if (this._websiteConfigurationService.showProducts) {
        this.MENUITEMS.push({
          title: 'Products',
          icon: 'package',
          path: '/products',
          type: 'link',
          active: false
        });
      }
       
      if (this._websiteConfigurationService.showCollections) {
        this.MENUITEMS.push({
          title: 'Collections',
          icon: 'layers',
          path: '/collections',
          type: 'link',
          active: false
        });
      }
      
      if (this._websiteConfigurationService.showRemnants) {
        this.MENUITEMS.push({
          title: 'Remnants',
          icon: 'layers',
          path: '/remnants',
          type: 'link',
          active: false
        });
      }

      if (this._websiteConfigurationService.showEdges) {
          this.MENUITEMS.push({
              title: 'Edges',
              icon: 'link',
              path: '/edges',
              type: 'link',
              active: false
          });
      }

      if (this._websiteConfigurationService.showGallery) {
        this.MENUITEMS.push({
          title: 'Gallery',
          icon: 'camera',
          active: false,
          type: 'link',
          path: '/gallery',
          level: 1
        });
      }

    }

    return this.MENUITEMS;    
  }

  items = new BehaviorSubject<Menu[]>(this.MENUITEMS);
}