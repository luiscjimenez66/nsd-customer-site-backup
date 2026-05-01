import { Component, Input, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import * as feather from 'feather-icons'

@Component({
  selector: 'app-feather-icons',
  standalone: false,
  templateUrl: './feather-icons.component.html',
  styleUrls: ['./feather-icons.component.scss']
})
export class FeatherIconsComponent {

  @Input() icon: string | undefined;

  private platformId = inject(PLATFORM_ID);

  constructor() { }

  ngOnInit() {
    // Only run feather.replace() in browser environment
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        feather.replace();
      });
    }
  }
}
