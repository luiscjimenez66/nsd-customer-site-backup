import { Component, OnInit, AfterViewInit, ChangeDetectorRef, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../../../../environments/environment';
import { ApplicationService } from '../../../../services/application.service';
import { convertAddressToString } from '../../../../helper/convert';

@Component({
  selector: 'app-map',
  standalone: false,
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
})
export class MapComponent implements OnInit, AfterViewInit {

  public isMapData: boolean = false;

  longitude = 0;
  latitude = 0;
  address = '';

  map?: mapboxgl.Map;

  constructor(
    private _applicationService: ApplicationService,
    private _cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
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
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [this.longitude, this.latitude],
        zoom: 12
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
      console.error('Error initializing Mapbox:', error);
    }
  }

  openMap() {
    this.isMapData = !this.isMapData;
  }
}