import { Component, Input } from '@angular/core';
import { ContactDetailData } from '../../../../shared/interface/contact-detail-data.interface';

@Component({
  selector: 'app-contact-details',
  standalone: false,
  templateUrl: './contact-details.component.html',
  styleUrls: ['./contact-details.component.scss'],
})
export class ContactDetailsComponent {

  @Input() contactDetailsData!: ContactDetailData;
  @Input() divClass: string = '';
}