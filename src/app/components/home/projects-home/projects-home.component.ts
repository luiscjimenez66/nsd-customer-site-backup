import { Component, OnInit } from '@angular/core';

// INTERFACES
import { latestForRent } from '../../../shared/interface/property';

// SERVICES
import { PropertyService } from '../../../shared/services/property.service';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';

@Component({
  selector: 'app-projects-home',
  standalone: false,
  templateUrl: './projects-home.component.html',
  styleUrl: './projects-home.component.scss'
})
export class ProjectsHomeComponent extends UnsubscriberService implements OnInit {
    
    public latestPropertyData: latestForRent[] = [];
    public title = 'classic';
    public openTab: number = 1;
    public lookingForData?: latestForRent[];
    tagClass: string = '';
    propertyListingData?: latestForRent;

    constructor(public propertyService: PropertyService) { 
        super();
    }

    ngOnInit() {

        this.anotherSubscription = this.propertyService.latestForRentData().subscribe((response) => {
            this.latestPropertyData = response.latestForRent.filter((item) =>
                item.type.includes(this.title)
            );
        });

        this.anotherSubscription = this.propertyService.latestForRentData().subscribe((response) => {
            this.lookingForData = response.latestForRent.filter(
                (item) => item.type.includes(this.title) && item.propertyTab === this.openTab
            );
        });

    }
    public tabbed(val: number) {
        this.openTab = val;
        this.lookingForData = this.latestPropertyData.filter((data) => {
            return data.propertyTab === val;
        });
    }
}
