import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

// INTERFACES
import { propertyInCity } from '../../../shared/interface/property';
import { SubCategoryCollection } from '../../../shared/interface/sub-categories.interface';

// SERVICES
import { ApplicationService } from '../../../shared/services/application.service';
import { UnsubscriberService } from '../../../shared/services/unsubscriber.service';

@Component({
    selector: 'app-colecctions-home',
    standalone: false,
    templateUrl: './colecctions-home.component.html',
    styleUrl: './colecctions-home.component.scss'
})
export class ColecctionsHomeComponent extends UnsubscriberService implements OnInit {

    desc = 'Explore our curated collections: a symphony of style and sophistication.';

    propertyInCity: propertyInCity[] = [];
    subCategories: SubCategoryCollection[] = [];

    Options = {
        loop: true,
        nav: false,
        dots: true,
        responsive: {
            0: {
                items: 1
            },
            475: {
                items: 2
            },
            568: {
                items: 3
            },
            1100: {
                items: 4
            },
            1300: {
                items: 5
            }
        }
    };

    constructor(private _router: Router,
                private _applicationService: ApplicationService,
                private _cdr: ChangeDetectorRef
    ) {
        super();
    }

    ngOnInit(): void {
        this.anotherSubscription = this._applicationService.getCompositionCollections().subscribe({
            next: (subCategories) => {
                this.subCategories = subCategories;
                this._cdr.detectChanges();
            }
        });
    }

    openCollectionPage(subCategoryId: number) {
        this._router.navigate(['/collections'], { queryParams: { subc: subCategoryId } });
    }
}