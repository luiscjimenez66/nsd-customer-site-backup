import { Component, OnInit } from '@angular/core';
import { happyClients } from '../../../shared/interface/property';
import { PropertyService } from '../../../shared/services/property.service';

@Component({
  selector: 'app-testimonial-home',
  templateUrl: './testimonial-home.component.html',
  styleUrl: './testimonial-home.component.scss'
})
export class TestimonialHomeComponent implements OnInit {
    public testimonialData2: happyClients[] = [];//this.testimonialData2
    public testimonialTitle2: string = 'image_content';
    happyClientsData: happyClients[] = [];
    type: string = 'simple';
    tagClass: string = 'color-1';
    public Options = {
        loop: true,
        nav: true,
        dots: false,
        autoplay: true,
        autoplayTimeOut: 500,
        navText: ["<i class='fa fa-chevron-left'></i>", "<i class='fa fa-chevron-right'></i>"],
        responsive: {
            0: {
                items: 1,
            },
        }
    }
    constructor(private propertyService: PropertyService) { }


    ngOnInit() {
        this.propertyService.happyClientsData().subscribe((response) => {
            this.testimonialData2 = response.clients.filter((item) => item.type.includes(this.testimonialTitle2));

        });
    }
}
