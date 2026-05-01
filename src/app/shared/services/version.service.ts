import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AppVersion } from '../interface/version.interface';


@Injectable({
  providedIn: 'root'
})
export class VersionService {

  get urlAppVersion() { return `${ environment.apiUrl }/appversion`; }

  constructor(private _http: HttpClient) { }

  checkVersion(operatingSystem: number) : Observable<AppVersion> {
    return this._http.get<AppVersion>(`${ this.urlAppVersion }/getLastAppVersion/${ operatingSystem }`);
  }
}