import { Component, Input } from '@angular/core';
import { agents, services } from '../../../../shared/interface/property';
import { PropertyService } from '../../../../shared/services/property.service';

@Component({
  selector: 'app-corporate-agents',
  templateUrl: './corporate-agents.component.html',
  styleUrls: ['./corporate-agents.component.scss']
})
export class CorporateAgentsComponent {

  @Input() tagClass: string;
  @Input() svgClass: boolean;

  public desc = "NSD, where design and quality go hand in hand.";
  public title = 'corporate';
    public servicesData: services[] = [];
  //public agentsData: agents[] = [];

  constructor(private propertyService: PropertyService) { }

  ngOnInit(){
      this.propertyService.servicesData().subscribe(response => {
          this.servicesData = response.agents.filter(item => item.type == this.title)
  });
}
}
