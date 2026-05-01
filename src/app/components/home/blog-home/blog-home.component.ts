import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';

// INTERFACES
import { Article } from '../../../shared/interface/article.interface';

// SERVICES
import { ApplicationService } from '../../../shared/services/application.service';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';

@Component({
    selector: 'app-blog-home',
    standalone: false,
    templateUrl: './blog-home.component.html',
    styleUrl: './blog-home.component.scss'
})
export class BlogHomeComponent extends UnsubscriberService implements OnInit {

    title = 'corporate';
    tagClass: string = '';
    svgClass: boolean = true;

    articles: Article[] = [];

    @Input() type: string = '';

    Options = {
        loop: true,
        nav: false,
        dots: false,
        responsive: {
            0: {
                items: 1,
            },
            668: {
                items: 2,
            },
            1240: {
                items: 3
            }
        },
    };

    get timezoneId() { return this._applicationService.companyInfo?.mainBranchOffice?.timezoneId;  }

    constructor(private _applicationService: ApplicationService,
                private _cdr: ChangeDetectorRef
    ) {
        super();
    }

    ngOnInit(): void {
        this.anotherSubscription = this._applicationService.getArticles().subscribe({
            next: (articles) => {
                this.articles = articles;
                this._cdr.detectChanges();
            }
        });
    }

    getImageUrl(article: Article) {
        if (article.pictures && article.pictures.length > 0) {
            return article.pictures[0].url;
        }
        return '';
    }

    getContent(content: string) {
        if (!content) return '';
    
        // Remove HTML tags using a regex
        const plainText = content.replace(/<[^>]*>/g, '');
        
        // Return the truncated content based on the provided limit
        return plainText.length > 200 ? plainText.substring(0, 200) + '...' : plainText;
    }
}