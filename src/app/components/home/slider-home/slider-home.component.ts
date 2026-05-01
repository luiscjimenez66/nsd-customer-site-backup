import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

// INTERFACES
import { homeSectionSlider } from '../../../shared/interface/general.interface';
import { OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-slider-home',
  standalone: false,
  templateUrl: './slider-home.component.html',
  styleUrl: './slider-home.component.scss'
})
export class SliderHomeComponent {

  @Input() homeSectionSliderData: homeSectionSlider[] = [];

  options: OwlOptions = {
    items: 1,
    loop: true,
    mouseDrag: false,
    touchDrag: false,
    pullDrag: false,
    dots: true,
    navText: ["<i class='fa fa-arrow-left'></i>", "<i class='fa fa-arrow-right'></i>"],
    responsive: {
      0: { items: 1 },
      400: { items: 1 },
      740: { items: 1 },
      940: { items: 1 }
    },
    nav: true
  };

  constructor(private router: Router) {
  }

  navigateToContactUs(): void {
    this.router.navigate(['/contact-us']);
  }
}