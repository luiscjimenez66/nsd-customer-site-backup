import { InjectionToken, PLATFORM_ID, inject, Injector } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export const HOSTNAME = new InjectionToken<string>('HOSTNAME', {
  providedIn: 'root',
  factory: () => {
    const platformId = inject(PLATFORM_ID);

    if (isPlatformBrowser(platformId)) {
      return window.location.hostname.replace(/^www\./, '');
    } else {
      // SSR: Default to localhost
      // The actual hostname will be determined at request time
      return 'localhost';
    }
  }
});

/**
 * Gets the hostname from the current context
 * In browser: uses window.location.hostname
 * In SSR: returns localhost (config should be loaded per-request)
 */
export function getHostname(platformId: Object): string {
  if (isPlatformBrowser(platformId)) {
    return window.location.hostname.replace(/^www\./, '');
  }
  return 'localhost';
}
