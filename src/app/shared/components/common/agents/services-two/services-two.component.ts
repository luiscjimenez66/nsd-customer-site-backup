import { Component, Input } from '@angular/core';
import { agents } from '../../../../../shared/interface/property';

@Component({
  selector: 'app-services-two',
  templateUrl: './services-two.component.html',
  styleUrl: './services-two.component.scss'
})
export class ServicesTwoComponent {

    @Input() agentsData: agents[] = [];
    @Input() tagClass: string;

    public Options = {
        loop: true,
        nav: false,
        dots: false,
        autoplay: true,
        autoplayTimeout: 2000,
        responsive: {
            0: {
                items: 1
            },
            668: {
                items: 2
            },
            924: {
                items: 3
            },
            1240: {
                items: 4
            }
        },
    };

}

