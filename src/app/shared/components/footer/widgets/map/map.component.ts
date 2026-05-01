import { Component, OnInit } from '@angular/core';
import mapboxgl from 'mapbox-gl';
import { environment } from '../../../../../../environments/environment';
import { ApplicationService } from '../../../../services/application.service';
import { convertAddressToString } from '../../../../helper/convert';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss'],
})
export class MapComponent implements OnInit {
  
  public isMapData: boolean = false;

  longitude = 0;
  latitude = 0;
  address = '';

  map: mapboxgl.Map;

  constructor(private _applicationService: ApplicationService) { }

  ngOnInit(): void {
    
    if (this._applicationService.companyInfo && this._applicationService.companyInfo.mainBranchOffice && this._applicationService.companyInfo.mainBranchOffice.address) {
      this.longitude = this._applicationService.companyInfo.mainBranchOffice.address.longitude;
      this.latitude = this._applicationService.companyInfo.mainBranchOffice.address.latitude;
      this.address = convertAddressToString(this._applicationService.companyInfo.mainBranchOffice.address, true);
    }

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
  }

  openMap() {
    this.isMapData = !this.isMapData;
  }
}