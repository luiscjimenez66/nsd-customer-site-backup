import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

declare let gtag: Function;

@Injectable({
  providedIn: 'root'
})
export class GoogleAnalyticsService {

  private measurementIds: { [key: string]: string } = {
    'nstonedesign.com': 'G-EXE6XEXJQF',
    'www.nstonedesign.com': 'G-EXE6XEXJQF'
  };

  constructor(@Inject(PLATFORM_ID) private platformId: Object,
              private router: Router ,
              private _googleAnalyticsService: GoogleAnalyticsService
  ) {
    this.startTracking(); // Call on init, but guarded inside
  }

  public startTracking() {

    if (isPlatformBrowser(this.platformId)) {
     
      const measurementId = this.measurementIds[window.location.hostname]; // Fallback to default
      
      if (!measurementId) {
        console.warn('No Measurement ID found for host:', window.location.hostname);
        return;
      }
   
      // Dynamically load gtag.js script
      const script1 = document.createElement('script');
      script1.async = true;
      script1.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
      document.head.appendChild(script1);
  
      const script2 = document.createElement('script');
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${measurementId}');
      `;
      document.head.appendChild(script2);
  
      // Track route changes
      this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
          gtag('config', measurementId, {
            'page_path': event.urlAfterRedirects
          });
        }
      });
      
    }
  }
}