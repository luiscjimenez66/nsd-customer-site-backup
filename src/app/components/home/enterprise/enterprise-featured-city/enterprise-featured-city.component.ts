import { Component, Input } from '@angular/core';
import { propertyInCity } from '../../../../shared/interface/property';
import { PropertyService } from '../../../../shared/services/property.service';

@Component({
  selector: 'app-enterprise-featured-city',
  templateUrl: './enterprise-featured-city.component.html',
  styleUrls: ['./enterprise-featured-city.component.scss'],
})
export class EnterpriseFeaturedCityComponent {

  @Input() title: string;

  public desc = 'Explore our curated collections: a symphony of style and sophistication.';

  public propertyInCity: propertyInCity[] = [];

  constructor(private propertyService: PropertyService) {}

  ngOnInit() {
    this.propertyService.propertyInCityData().subscribe((response) => {
      this.propertyInCity = response.property.filter((item) =>
        item.type.includes(this.title)
      );
    });
  }
}
