import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddNewCardModalComponent } from '../../../../shared/components/common/modal/add-new-card-modal/add-new-card-modal.component';
import { cardsData } from '../../../../shared/data/user-panel';

@Component({
  selector: 'app-cards-payment',
  templateUrl: './cards-payment.component.html',
  styleUrls: ['./cards-payment.component.scss'],
})
export class CardsPaymentComponent {

  public themeLogo = 'assets/images/logo/2.png';
  public footerLogo = 'assets/images/logo/footer-logo2.png';
  public bgImage = 'assets/images/inner-background.jpg';
  public title = 'Dashboard';
  public parent = 'Home';
  public child = 'Cards & Payment';

  public cardsData = cardsData;

  public theme_default3 = '#ff5c41';
  public theme_default4 = '#ff8c41';

  constructor(private modal:NgbModal){}
  ngOnInit() {
    document.documentElement.style.setProperty('--theme-default', this.theme_default3);
    document.documentElement.style.setProperty('--theme-default3', this.theme_default3);
    document.documentElement.style.setProperty('--theme-default4', this.theme_default4);
  }

  ngOnDestroy(): void {
    document.documentElement.style.removeProperty('--theme-default');
    document.documentElement.style.removeProperty('--theme-default3');
    document.documentElement.style.removeProperty('--theme-default4');
  }

  addCard(){
    this.modal.open(AddNewCardModalComponent, { centered: true })
  }
}
