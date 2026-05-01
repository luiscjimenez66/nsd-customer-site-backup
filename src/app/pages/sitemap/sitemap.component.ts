import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-sitemap',
  standalone: false,
  templateUrl: './sitemap.component.html',
  styleUrl: './sitemap.component.scss'
})
export class SitemapComponent {
  sitemapContent: string = '';

  constructor(private _http: HttpClient) {}

  ngOnInit(): void {
    
    const baseDomain = window.location.hostname.replace(/\.[^.]+$/, '').replace(/\./g, '-');
    const sitemapFile = `/sitemap-${baseDomain}.xml`;
    
    this._http.get(sitemapFile, { responseType: 'text' }).subscribe({
      next: (data) => {
        this.sitemapContent = data;
        // Optionally set the content type (though this won't work client-side)
        // document.contentType = 'application/xml';
      },
      error: (error) => {
        console.error('Error fetching sitemap:', error);
        this.sitemapContent = 'Error loading sitemap';
      }
    });
    
  }
}