import { Component } from '@angular/core';

// INTERFACES
import { brand } from '../../../shared/interface/property';

// SERVICES
import { PropertyService } from '../../../shared/services/property.service';

@Component({
  selector: 'app-brand-home',
 templateUrl: './brand-home.component.html',
  styleUrl: './brand-home.component.scss'
})
export class BrandHomeComponent {
    type = 'classic';
    title = 'classic';
    brandData: brand[] = [];

    Options = {
        loop: true,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeOut: 500,
        navText: [
            "<i class='fa fa-chevron-left'></i>",
            "<i class='fa fa-chevron-right'></i>",
        ],
        responsive: {
            0: {
                items: 1,
            },
            275: {
                items: 2
            },
            668: {
                items: 4,
            },
            1000: {
                items: 5,
            },
        },
    };

    constructor(private propertyService: PropertyService) { }

    ngOnInit() {
        this.propertyService.brandData().subscribe((response) => {
            this.brandData = response.brand.filter((item) => item.type == this.title);
        });
    }
}