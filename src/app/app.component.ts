import { Component } from '@angular/core';
import { ESystems } from './shared/enum/esystems.enum';
import { VersionService } from './shared/services/version.service';
import { environment } from '../environments/environment';
import { GoogleAnalyticsService } from './shared/services/google-analytics.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  
  constructor(private _versionService: VersionService,
              private _googleAnalyticsService: GoogleAnalyticsService
  ) {  
    this._googleAnalyticsService.startTracking();
    
    setTimeout(() => {
      this.checkVersion();
    }, 2000);
  }

  private checkVersion() {
    this._versionService.checkVersion(ESystems.WEBSITE_CUSTOMER).subscribe({
      next: async (lastVersion) => {
        if (lastVersion) {
          
          const splitAppVersion = environment.version.split('.');
          const splitServerVersion = lastVersion.version.split('.');
  
          if (+splitServerVersion[0] > +splitAppVersion[0]) {
            this.refreshPage();            
          } else if (+splitServerVersion[1] > +splitAppVersion[1]) {
            this.refreshPage();
          } else if (+splitServerVersion[2] > +splitAppVersion[2]) {
            this.refreshPage();
          }
          
        }
      }
    });
  }

  refreshPage() {
    window.location.reload();
  }
}