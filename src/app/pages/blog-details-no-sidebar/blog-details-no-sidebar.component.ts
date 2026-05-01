import { Component, OnInit, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ApplicationService } from '../../shared/services/application.service';
import { ActivatedRoute } from '@angular/router';
import { Article } from '../../shared/interface/article.interface';
import { Meta } from '@angular/platform-browser';
import { UnsubscriberService } from '../../shared/services/unsubscriber.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-blog-details-no-sidebar',
  standalone: false,
  templateUrl: './blog-details-no-sidebar.component.html',
  styleUrls: ['./blog-details-no-sidebar.component.scss'],
})
export class BlogDetailsNoSidebarComponent extends UnsubscriberService implements OnInit {

  routerLink = '';
  title = 'Blog';
  parent = 'Home';
  child = 'Blog';
  bgImage = 'https://www.nstonedesign.com/wp-content/uploads/2023/07/sinks-5-scaled.jpg';

  externalWebsiteArticleId = 0;

  article?: Article;

  Options = {
    loop: true,
    nav: true,
    dots: false,
    navText: [
      "<i class='fa fa-chevron-left'></i>",
      "<i class='fa fa-chevron-right'></i>",
    ],
    responsive: {
      0: {
          items: 1,
      },
    },
  };

  get timezoneId() { return this._applicationService.companyInfo?.mainBranchOffice?.timezoneId;  }

  constructor(
    private _meta: Meta,
    private _activateRoute: ActivatedRoute,
    private _applicationService: ApplicationService,
    private _cdr: ChangeDetectorRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    super();
  }

  ngOnInit(): void {
    this.anotherSubscription = this._activateRoute.params.subscribe({
      next: (params) => {
        this.externalWebsiteArticleId = params['id'];

        this.anotherSubscription = this._applicationService.getArticle(this.externalWebsiteArticleId).subscribe({
          next: (article) => {
            this.article = article;

            // Only access window in browser environment
            if (isPlatformBrowser(this.platformId)) {
              this._meta.addTag({
                name: 'canonical',
                href: `https://${window.location.hostname}/blog-detail/${this.article.externalWebsiteArticleId}`
              });
            }

            // Manually trigger change detection
            this._cdr.detectChanges();
          }
        });
      }
    });
  }
}