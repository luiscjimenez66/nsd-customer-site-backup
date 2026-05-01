import { Component, OnInit, AfterViewInit, ChangeDetectorRef, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../environments/environment';

import { NgxMaskPipe } from 'ngx-mask';

// INTERFACES
import { Address } from '../../shared/interface/address.interface';
import { ContactDetailData } from '../../shared/interface/contact-detail-data.interface';

// SERVICES
import { ApplicationService } from '../../shared/services/application.service';

import { AddressPipe } from '../../shared/pipe/address.pipe';
import { convertAddressToString } from '../../shared/helper/convert';

@Component({
  selector: 'app-contact-us',
  standalone: false,
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent implements OnInit, AfterViewInit {

  longitude = 0;
  latitude = 0;
  address = '';

  routerLink = '';
  public title = 'Contact Us';
  public parent = 'Home';
  public child = 'Contact Us';
  public bgImage = 'assets/images/inner-background.jpg';

  map?: mapboxgl.Map;

  public contactDetailsData: ContactDetailData[] = [];

  constructor(
    private _addressPipe: AddressPipe,
    private _ngxMaskPipe: NgxMaskPipe,
    private _applicationService: ApplicationService,
    private _cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {

    if (this._applicationService.companyInfo?.mainBranchOffice) {

      const branchOffice = this._applicationService.companyInfo.mainBranchOffice;

      let details = this._addressPipe.transform(<Address>branchOffice.address, true);
      if (branchOffice.phoneNumber) {
        details += `<br> ${ this._ngxMaskPipe.transform(branchOffice.phoneNumber, '(000) 000-0000') }`;
      }

      if (branchOffice.phoneNumber2) {
        details += `<br> ${ this._ngxMaskPipe.transform(branchOffice.phoneNumber2, '(000) 000-0000') }`;
      }

      this.contactDetailsData.push({
        id: 1,
        title: 'Where ?',
        icon: 'map-pin',
        value: 'where',
        details
      });
    }

  }

  ngOnInit() {
    // Initialize coordinates and address data in OnInit
    if (this._applicationService.companyInfo?.mainBranchOffice?.address) {
      this.longitude = this._applicationService.companyInfo.mainBranchOffice.address.longitude;
      this.latitude = this._applicationService.companyInfo.mainBranchOffice.address.latitude;
      this.address = convertAddressToString(this._applicationService.companyInfo.mainBranchOffice.address, true);
    }
  }

  ngAfterViewInit(): void {
    // Only initialize map in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Defer Mapbox initialization to prevent triggering change detection during initialization
    setTimeout(() => {
      this.initializeMap();
    }, 0);
  }

  private initializeMap(): void {
    try {
      mapboxgl.accessToken = environment.apiKeyMapbox;

      this.map = new mapboxgl.Map({
        container: 'map-contact',
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [this.longitude, this.latitude],
        zoom: 13
      });

      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<span>${this.address}</span>
        <br/>
        <a href="https://www.google.com/maps/search/?api=1&query=${this.latitude},${this.longitude}" target="_blank">Open in Google Maps</a>`
      );

      new mapboxgl.Marker()
        .setLngLat([this.longitude, this.latitude])
        .setPopup(popup)
        .addTo(this.map);

      this._cdr.detectChanges();
    } catch (error) {
      console.error('Error initializing Mapbox in ContactUs:', error);
    }
  }
}