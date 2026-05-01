import { Component } from '@angular/core';

@Component({
  selector: 'app-useful-links',
  standalone: false,
  templateUrl: './useful-links.component.html',
  styleUrls: ['./useful-links.component.scss'],
})
export class UsefulLinksComponent {

  public isLinkData: boolean = false;

  usefulLinkFooterData = [
    // {
    //     title : 'About us',
    //     path : '/page/other-pages/about-us-2',
    // },
    // {
    //     title : 'Faq',
    //     path : '/page/other-pages/faq',
    // },
    {
        title : 'Contact',
        path : 'contact-us',
    }
  ]

  openLink() {
    this.isLinkData = !this.isLinkData;
  }
}